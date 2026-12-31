/*
 * Fotografa as aulas e aponta texto que sai da caixa ou se sobrepõe.
 *   npm run lesson-photos -- aula1 aula2                 cada história (meio e fim de cada cena) e a aula inteira
 *   npm run lesson-photos -- --largura=1440 aula1        a mesma coisa em outra largura
 * Saída: photos/<aula>-historia.png e photos/<aula>-aula.png. A aula inteira erra de propósito a 2ª pergunta.
 * Usa o servidor isolado dos testes; a página não fala com ele: o progresso é de mentira e não há IA.
 */
import { chromium, type Browser, type Page } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ITEMS, lessonById, STORIES, type Lesson } from "../src/content";
import { photoName, readArguments } from "./photos/arguments";
import { drawingProblems, screenProblems } from "./photos/checks";
import { lessonDrawings, rightOption } from "./photos/drawings";
import { measureDrawings, measureScreen } from "./photos/page";
import { startServer } from "./photos/server";
import { sheetHtml, sheetLayout, type Photo } from "./photos/sheet";

const OUTPUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../photos");

interface Run {
  browser: Browser;
  url: string;
  lesson: Lesson;
  width: number;
  height: number;
  say: (where: string, problems: string[]) => void;
}

async function openLesson({ browser, url, lesson, width, height, say }: Run, motion: "reduce" | "no-preference") {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  // o tsx marca as funções com __name, que não existe na página
  await context.addInitScript("window.__name = f => f");
  await context.route("**/api/**", route => {
    const finish = route.request().url().endsWith("/api/terminou");
    const state = { situacao: "estudou", dias: null, estado: { feito: "2026-01-01" }, edital: {}, quando: 1 };
    return route.fulfill({ json: finish ? state : { ok: true, aulas: {}, edital: {}, quando: 0 } });
  });
  const page = await context.newPage();
  page.on("pageerror", error => say(lesson.id, ["ERRO NA PÁGINA " + error.message]));
  if (motion === "no-preference") {
    // o relógio é do teste: cada cena é levada até o ponto da foto sem esperar de verdade
    await page.clock.install({ time: 0 });
    await page.clock.pauseAt(1000);
  }
  await page.goto(`${url}/aula/${lesson.id}`);
  await page.locator("#passo h1, .pular").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  return page;
}

const OPEN_OPTIONS = "#passo .op button:not([disabled])";
const NEXT_THING = `.fim, .pular, #pe > button:not(.sec), ${OPEN_OPTIONS}`;

async function plainTexts(page: Page, html: string[]) {
  return page.evaluate(list => {
    const e = document.createElement("div");
    return list.map(h => ((e.innerHTML = h), e.textContent!));
  }, html);
}

/** O texto de cada opção, sem o que está escrito na figura dela. */
const optionLabels = (page: Page) =>
  page.locator("#passo .op button").evaluateAll(buttons =>
    buttons.map(button => {
      const copy = button.cloneNode(true) as Element;
      copy.querySelectorAll("svg").forEach(svg => svg.remove());
      return copy.textContent!;
    }),
  );

/** Responde a pergunta da tela; `wrong` escolhe de propósito a errada. */
async function answer(page: Page, lesson: Lesson, wrong: boolean) {
  const title = (await page.locator("#passo h1").textContent())!;
  let right: number;
  if (await page.locator("#passo h1.item").count()) {
    const items = Object.values(ITEMS);
    const texts = await plainTexts(page, items.map(i => i.i));
    const item = items[texts.indexOf(title)];
    if (!item) throw new Error("questão não achada: " + title);
    right = item.g === "C" ? 0 : 1;
  } else {
    const all = lesson.passos().flatMap(s => (s.op ? [s.t!, ...s.op] : []));
    const texts = await plainTexts(page, all);
    const plain = (html: string) => texts[all.indexOf(html)];
    right = rightOption(lesson, title, await optionLabels(page), plain);
  }
  await page.locator("#passo .op button").nth(wrong ? (right ? 0 : 1) : right).click();
  const onlyRead = page.getByRole("button", { name: "Só ver a explicação" });
  if (await onlyRead.count()) await onlyRead.click();
}

/** A história que está tocando: a do rodapé, quando vem junto da resposta, senão a do palco. */
const filmScope = (page: Page) => page.evaluate(() => (document.querySelector("#certo") ? "#certo" : "#passo"));

const progressOf = async (page: Page, frame: number) =>
  page.evaluate(([scope, k]) => {
    const bar = document.querySelectorAll<HTMLElement>(`${scope} .ctrl b`)[k as number];
    return bar ? new DOMMatrix(getComputedStyle(bar).transform).a : 1;
  }, [await filmScope(page), frame] as const);

async function filmShot(page: Page) {
  const clip = await page.evaluate(scope => {
    const film = document.querySelector(`${scope} .filme`)!.getBoundingClientRect();
    const line = document.querySelector(`${scope} .fala`)!.getBoundingClientRect();
    const left = Math.min(film.left, line.left);
    const top = Math.min(film.top, line.top) + window.scrollY;
    const right = Math.max(film.right, line.right);
    const bottom = Math.max(film.bottom, line.bottom) + window.scrollY;
    return { x: left, y: top, width: right - left, height: bottom - top };
  }, await filmScope(page));
  return page.screenshot({ clip, fullPage: true });
}

/** Leva o relógio até a barra da cena chegar a `goal`. Devolve o tempo gasto. */
async function playUntil(page: Page, frame: number, goal: number) {
  let spent = 0;
  for (let at = await progressOf(page, frame); at < goal; at = await progressOf(page, frame)) {
    const step = goal - at > 0.1 ? 100 : 16;
    await page.clock.runFor(step);
    spent += step;
    if (spent > 90_000) throw new Error(`a cena ${frame} não anda`);
  }
  return spent;
}

async function photographStory(run: Run, page: Page, label: string, frames: number, photos: Photo[]) {
  let time = 0;
  // junto da resposta o desenho fica parado (barras cheias) enquanto a pessoa lê
  for (let i = 0; i < 600 && (await progressOf(page, 0)) > 0.5; i++) await page.clock.runFor(100);
  for (let j = 0; j < frames; j++) {
    for (const [moment, goal] of [["meio", 0.6], ["fim", 0.97]] as const) {
      time += await playUntil(page, j, goal);
      photos.push({ label: `${label} · cena ${j} ${moment}`, png: await filmShot(page) });
      if (moment === "fim")
        run.say(`${run.lesson.id} ${label} cena ${j}`, screenProblems(await page.evaluate(measureScreen)));
    }
    // passa para a próxima; na última, o que sobrar só termina a história
    for (let i = 0; i < 100 && (await progressOf(page, j)) < 1; i++) await page.clock.runFor(16);
  }
  await page.clock.runFor(200);
  return time;
}

/** Percorre a aula com as animações ligadas, fotografando cada história onde ela aparece. */
async function stories(run: Run) {
  const story = STORIES[run.lesson.id] ?? {};
  const photos: Photo[] = [];
  const expected = [...Object.values(story.antes ?? {}), ...Object.values(story.depois ?? {})].flat().length;
  if (!expected) return { photos, time: 0 };
  const page = await openLesson(run, "no-preference");
  const before = Object.entries(story.antes ?? {});
  let time = 0;
  let answered = 0;
  for (let screen = 0; screen < 200; screen++) {
    await page.locator(NEXT_THING).first().waitFor();
    if (await page.locator(".fim").count()) break;
    if (await page.locator(".pular").count()) {
      const [k, frames] = before.shift()!;
      time += await photographStory(run, page, `antes ${k}`, frames.length, photos);
    }
    if (await page.locator(OPEN_OPTIONS).count()) {
      const title = (await page.locator("#passo h1").textContent())!;
      const steps = run.lesson.passos();
      const titles = await plainTexts(page, steps.map(s => s.t ?? ""));
      const k = titles.findIndex((t, i) => t === title && steps[i].op);
      await answer(page, run.lesson, false);
      answered++;
      const after = story.depois?.[k];
      if (after) time += await photographStory(run, page, `depois ${k}`, after.length, photos);
    }
    await page.locator("#pe > button:not(.sec)").click();
    await page.clock.runFor(50);
  }
  if (photos.length !== expected * 2)
    run.say(run.lesson.id, [`fotografei ${photos.length / 2} de ${expected} cenas (${answered} perguntas)`]);
  await page.context().close();
  return { photos, time };
}

/** A aula de verdade, do começo ao fim, com as animações desligadas. */
async function wholeLesson(run: Run) {
  const page = await openLesson(run, "reduce");
  const drawings = await page.evaluate(measureDrawings, lessonDrawings(run.lesson));
  run.say(run.lesson.id, drawings.flatMap(drawingProblems));
  const photos: Photo[] = [];
  let questions = 0;
  let screen = 0;
  for (; screen < 60; screen++) {
    await page.locator(NEXT_THING).first().waitFor();
    if (await page.locator(".pular").count()) await page.locator(".pular").click();
    await page.locator(NEXT_THING).first().waitFor();
    if (await page.locator(".fim").count()) break;
    if (await page.locator(OPEN_OPTIONS).count()) await answer(page, run.lesson, questions++ === 1);
    await page.waitForTimeout(100);
    run.say(`${run.lesson.id} tela ${screen}`, screenProblems(await page.evaluate(measureScreen)));
    const full = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: run.width, height: Math.max(run.height, full) });
    photos.push({ label: "tela " + screen, png: await page.screenshot({ animations: "disabled" }) });
    await page.setViewportSize({ width: run.width, height: run.height });
    await page.locator("#pe > button:not(.sec)").last().click();
  }
  if (screen >= 60) run.say(run.lesson.id, ["a aula não chega ao fim"]);
  await page.context().close();
  return { photos, screens: screen, questions };
}

async function saveSheet(browser: Browser, photos: Photo[], kind: "historia" | "aula", run: Run) {
  const layout = sheetLayout(kind, run.width);
  const page = await browser.newPage({ viewport: { width: layout.columns * (layout.thumb + 6), height: 400 } });
  await page.setContent(sheetHtml(photos, layout));
  const file = path.join(OUTPUT, photoName(run.lesson.id, kind, run.width));
  writeFileSync(file, await page.screenshot({ fullPage: true }));
  await page.close();
}

async function photographLesson(run: Run) {
  const start = Date.now();
  const film = await stories(run);
  const whole = await wholeLesson(run);
  if (film.photos.length) await saveSheet(run.browser, film.photos, "historia", run);
  await saveSheet(run.browser, whole.photos, "aula", run);
  console.log(
    `${run.lesson.id}: ${film.photos.length / 2} cenas, ${Math.round(film.time / 1000)} s de animação no total, ` +
      `${whole.screens} telas, ${whole.questions} perguntas [${Date.now() - start} ms]`,
  );
}

async function main() {
  const { ids, width, height } = readArguments(process.argv.slice(2));
  mkdirSync(OUTPUT, { recursive: true });
  let total = 0;
  const say = (where: string, problems: string[]) =>
    problems.forEach(problem => {
      total++;
      console.log("✗", where, "·", problem);
    });
  const server = await startServer();
  let browser: Browser | undefined;
  try {
    browser = await chromium.launch({ channel: "chrome", args: ["--hide-scrollbars"] });
    for (const id of ids) {
      const lesson = lessonById(id);
      if (!lesson) {
        say(id, ["não existe"]);
        continue;
      }
      // uma aula que trava não impede de conferir as outras
      try {
        await photographLesson({ browser, url: server.url, lesson, width, height, say });
      } catch (error) {
        say(id, [(error as Error).message.split("\n")[0]]);
      }
    }
  } finally {
    await browser?.close();
    server.stop();
  }
  console.log(total ? `${total} para olhar` : "✓ nada fora do lugar");
  return total ? 1 : 0;
}

main().then(
  code => process.exit(code),
  (error: Error) => {
    console.log("✗", error.message);
    process.exit(1);
  },
);
