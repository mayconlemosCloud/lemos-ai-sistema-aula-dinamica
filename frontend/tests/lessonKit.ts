/* Apoio aos testes da aula no navegador: guarda progresso antes de abrir, finge o servidor e responde. */
import { expect, type Page, type Route } from "@playwright/test";
import { ITEMS, lessonById, TRIALS } from "../src/content";

export type Sent = { method: string; path: string; body: Record<string, unknown> };

/** Grava no navegador uma vez, antes da primeira tela. */
export async function seed(page: Page, values: Record<string, unknown>) {
  await page.addInitScript(entries => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.clear();
    for (const [key, value] of entries) localStorage.setItem(key, JSON.stringify(value));
  }, Object.entries(values));
}

/** Nada chega ao servidor; devolve o que as telas pediram. */
export async function fakeApi(page: Page, answers: Record<string, unknown> = {}) {
  const sent: Sent[] = [];
  await page.route("**/api/**", route => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    sent.push({ method: request.method(), path, body: request.postDataJSON() });
    const json = answers[path] ?? { aulas: {}, edital: {}, quando: 0, ok: true };
    return route.fulfill({ json });
  });
  return sent;
}

export const events = (sent: Sent[]) =>
  sent.filter(s => s.path === "/api/eventos").flatMap(s => s.body.eventos as Record<string, unknown>[]);

/** O professor só responde quando o teste manda. */
export async function heldTutor(page: Page) {
  const waiting: Route[] = [];
  let answered = 0;
  await page.route("**/api/conversa", route => void waiting.push(route));
  return {
    async asked(count: number) {
      await expect.poll(() => answered + waiting.length).toBe(count);
    },
    async reply(mensagem: string) {
      await expect.poll(() => waiting.length).toBeGreaterThan(0);
      const conversa = ++answered;
      await waiting.shift()!.fulfill({
        json: { conversa, chamada: conversa, dica: 1, acabou: false, entendeu: false, mensagem },
      });
    },
  };
}

async function plain(page: Page, html: string) {
  return page.evaluate(h => {
    const e = document.createElement("div");
    e.innerHTML = h;
    return e.textContent!;
  }, html);
}

export async function rightOption(page: Page, lessonId: string, trial = false) {
  const title = await page.locator("#passo h1").textContent();
  if (await page.locator("#passo h1.item").count()) {
    for (const item of Object.values(ITEMS)) {
      if ((await plain(page, item.i)) === title) return item.g === "C" ? 0 : 1;
    }
    throw new Error("questão desconhecida: " + title);
  }
  const lesson = trial ? TRIALS[lessonId] : lessonById(lessonId)!;
  for (const step of lesson.passos().filter(s => s.op)) {
    if ((await plain(page, step.t!)) === title) return step.ok!;
  }
  throw new Error("pergunta desconhecida: " + title);
}

export const openOptions = (page: Page) => page.locator("#passo .op button:not([disabled])");

export async function answer(page: Page, lessonId: string, right = true) {
  const ok = await rightOption(page, lessonId);
  await page.locator("#passo .op button").nth(right ? ok : ok ? 0 : 1).click();
}

/** Pula a história ou aperta o botão principal. */
export async function advance(page: Page) {
  await page.locator(".pular, #pe > button:not(.sec)").first().click();
}

export async function untilQuestion(page: Page) {
  await expect(page.locator("#passo h1, .pular").first()).toBeVisible();
  for (let i = 0; i < 40 && !(await openOptions(page).count()); i++) await advance(page);
}

const NEXT_THING = ".fim, .pular, #pe > button:not(.sec), #passo .op button:not([disabled])";

export async function untilEnd(page: Page, lessonId: string, right = true) {
  await expect(page.locator("#passo h1, .pular").first()).toBeVisible();
  for (let i = 0; i < 150; i++) {
    // no fim o rodapé some enquanto o servidor decide
    await page.locator(NEXT_THING).first().waitFor();
    if (await page.locator(".fim").count()) break;
    if (await openOptions(page).count()) {
      await answer(page, lessonId, right);
      const onlyRead = page.getByRole("button", { name: "Só ver a explicação" });
      if (await onlyRead.count()) await onlyRead.click();
    }
    await advance(page);
  }
  await expect(page.locator(".fim")).toBeVisible();
}
