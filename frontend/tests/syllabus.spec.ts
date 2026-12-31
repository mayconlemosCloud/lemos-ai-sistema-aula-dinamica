import { expect, test } from "@playwright/test";
import { fakeApi } from "./fakeApi";

test("marcar fica guardado depois de recarregar, e a barra acompanha", async ({ page }) => {
  await fakeApi(page);
  await page.goto("/edital");
  await page.locator("#d0 summary").click();
  const studied = page.locator("#i0-0 .be");
  const known = page.locator("#i0-0 .bs");
  await known.click();
  await expect(known).toHaveAttribute("aria-pressed", "true");
  await expect(studied).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#d0 .q")).toContainText("1 de");
  await expect(page.locator("#geral")).toContainText("Sei: acerto questões (1)");
  await page.reload();
  await expect(page.locator("#i0-0 .bs")).toHaveAttribute("aria-pressed", "true");
});

test("navegador que não guarda avisa e não trava", async ({ page }) => {
  await fakeApi(page);
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error("cheio");
    };
  });
  await page.goto("/edital");
  await page.locator("#d0 summary").click();
  await page.locator("#i0-0 .be").click();
  await expect(page.locator("#i0-0 .be")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".aviso")).toContainText("Este navegador não está guardando as marcações.");
});

test("no celular os botões do assunto ocupam a linha, sem rolagem de lado", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await fakeApi(page);
  await page.goto("/edital");
  await page.locator("#d0 summary").click();
  await expect(page.locator("#i0-0")).toHaveCSS("flex-direction", "column");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
