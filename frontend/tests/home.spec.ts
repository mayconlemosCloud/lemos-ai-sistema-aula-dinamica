import { expect, test } from "@playwright/test";
import { fakeApi, option } from "./fakeApi";

const plan = {
  opcoes: [option("acesso", "erros"), option("dado", "revisar")],
  erros: true,
  treino: 3,
  feita: null,
};

test("o professor só é chamado no toque; o texto da IA aparece como texto e sobrevive à troca de tela", async ({
  page,
}) => {
  const asked = await fakeApi(page, {
    "/api/plano": plan,
    "/api/orientacao": {
      opcao: option("dado", "revisar"),
      motivo: "<img src=x>",
      dica: "Pense.",
      causa: "pegadinha",
      chamada: 1,
    },
  });
  await page.goto("/");
  const card = page.locator("#prof");
  await expect(card.getByRole("link", { name: "Opção dado" })).toBeVisible();
  expect(asked.filter(a => a.includes("orientacao"))).toEqual([]);
  await card.getByRole("button", { name: "O que eu estudo agora?" }).click();
  await expect(card).toContainText("Por que esta agora: <img src=x>");
  await expect(card.locator("img")).toHaveCount(0);
  await expect(page.locator("#prox h1")).toHaveText("Opção dado");
  await page.getByRole("link", { name: "Meu edital", exact: true }).click();
  await expect(page).toHaveTitle("Meu edital");
  await page.goBack();
  await expect(card).toContainText("Pense nisto: Pense.");
  expect(asked.filter(a => a.includes("orientacao"))).toHaveLength(1);
});

test("a lateral abre a disciplina e rola até ela; voltar pelo navegador volta a Hoje no alto", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await fakeApi(page);
  await page.goto("/");
  await page.locator("#lado .mats a").last().click();
  await expect(page).toHaveURL(/\/edital$/);
  await expect(page).toHaveTitle("Meu edital");
  const opened = page.locator("#lista details[open]");
  await expect(opened).toHaveCount(1);
  await expect(opened).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  await page.goBack();
  await expect(page).toHaveTitle("Hoje");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("escolher aula: tem título, volta para Hoje e abre a aula", async ({ page }) => {
  await fakeApi(page);
  await page.goto("/checklist.html#aulas");
  await expect(page).toHaveURL(/\/aulas$/);
  await expect(page).toHaveTitle("Escolher aula");
  await expect(page.locator("#todas small").first()).toHaveText("comece quando quiser");
  await page.locator('#todas a[href="/aula/acesso"]').click();
  await expect(page).toHaveURL(/\/aula\/acesso$/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Escolha uma aula" })).toBeVisible();
});

test("o foco do teclado aparece e o Já estudei este continua com ele", async ({ page }) => {
  await fakeApi(page);
  await page.goto("/");
  const button = page.getByRole("button", { name: "Já estudei este" });
  const before = await page.locator("#prox h1").textContent();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#prox h1")).not.toHaveText(before!);
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("outline-style", "solid");
});
