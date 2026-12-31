import { expect, test, type Page } from "@playwright/test";

/** O servidor é de mentira: só o que a abertura pede. */
async function fakeServer(page: Page) {
  const empty = { aulas: {}, edital: {}, quando: 0, opcoes: [], erros: false, treino: 0, feita: null };
  await page.route("**/api/**", route => route.fulfill({ json: empty }));
}

test("abre Hoje, navega pelo menu e volta", async ({ page }) => {
  await fakeServer(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Suas aulas, uma por dia" })).toBeVisible();
  await page.getByRole("link", { name: "Meu edital", exact: true }).click();
  await expect(page).toHaveURL(/\/edital$/);
  await expect(page).toHaveTitle("Meu edital");
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Suas aulas, uma por dia" })).toBeVisible();
  await expect(page).toHaveTitle("Hoje");
});

test("endereço antigo chega à tela nova", async ({ page }) => {
  await fakeServer(page);
  await page.goto("/aula.html?a=rede&rever");
  await expect(page).toHaveURL(/\/aula\/rede\?modo=revisao$/);
  await expect(page.locator("body")).toHaveAttribute("data-screen", "lesson");
});

test("os estilos e as fontes locais valem em cada tela, sem pedir nada para fora", async ({ page }) => {
  await fakeServer(page);
  const outside: string[] = [];
  page.on("request", r => {
    if (new URL(r.url()).hostname !== "127.0.0.1") outside.push(r.url());
  });
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS("font-family", "Texto, sans-serif");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("font-family", "Titulo, sans-serif");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check("800 20px Titulo"))).toBe(true);
  await page.goto("/treino");
  await expect(page.locator("body")).toHaveCSS("padding-top", "0px");
  expect(outside).toEqual([]);
});
