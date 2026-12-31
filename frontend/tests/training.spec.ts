import { expect, test } from "@playwright/test";
import { lessonById } from "../src/content";
import { advance, answer, events, fakeApi, seed, untilEnd } from "./lessonKit";

const lesson = lessonById("dado")!;
const k = lesson.passos().findIndex(s => s.op && s.jeito);
const question = {
  aula: "dado",
  alvo: "p" + k,
  conceito: lesson.passos()[k].jeito,
  grau: 2,
  uso: "aula",
  origem: "",
  texto: "",
  certa: "",
  porque: "",
  explicar: true,
};

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, {});
});

test("treino: explicação antes, degrau, fim e nada gravado da aula", async ({ page }) => {
  const sent = await fakeApi(page, { "/api/treino": { questoes: [question] } });
  await page.goto("/aula.html?treino&c=" + question.conceito);
  await expect(page).toHaveTitle("Treino");
  await advance(page);
  await expect(page.locator(".selo")).toHaveText("Degrau 2 de 4 · " + lesson.nome);
  await answer(page, "dado");
  await untilEnd(page, "dado");
  await expect(page.locator("#passo h1")).toHaveText("Treino feito");
  await expect.poll(() => sent.filter(s => s.path === "/api/terminou").map(s => s.body)).toEqual([{}]);
  expect(events(sent)[0]).toMatchObject({ modo: "treino", alvo: "p" + k });
  expect(await page.evaluate(() => localStorage.getItem("anpd-aulas") ?? "")).not.toContain("dado");
});

test("treino sem questões explica e volta para Hoje", async ({ page }) => {
  await fakeApi(page, { "/api/treino": { questoes: [] } });
  await page.goto("/treino");
  await expect(page.locator("#passo h1")).toHaveText("Sem questões agora");
  await page.getByRole("button", { name: "Voltar para Hoje" }).click();
  await expect(page).toHaveURL(/\/$/);
});
