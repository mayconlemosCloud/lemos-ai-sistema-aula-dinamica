import { expect, test } from "@playwright/test";
import { advance, answer, events, fakeApi, heldTutor, seed, untilQuestion } from "./lessonKit";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, { "anpd-aulas": {} });
});

const hint = { name: "Quero uma pista" };
const close = { name: "Fechar a conversa" };

test("pista e seta de voltar: a conversa fica e a resposta conta como ajudada", async ({ page }) => {
  const sent = await fakeApi(page);
  const tutor = await heldTutor(page);
  await page.goto("/aula/dado");
  await untilQuestion(page);
  await page.getByRole("button", hint).click();
  await tutor.reply("Olhe a palavra.");
  await expect(page.locator("#falas")).toContainText("Olhe a palavra");
  await page.getByRole("button", { name: "Responder agora" }).click();
  await expect(page.locator("#passo .op button").first()).toBeFocused();
  await page.getByRole("button", { name: "Voltar um passo" }).click();
  await untilQuestion(page);
  await page.getByRole("button", hint).click();
  await expect(page.locator("#falas")).toContainText("Olhe a palavra");
  await page.getByRole("button", close).click();
  await answer(page, "dado");
  await expect.poll(() => events(sent)).toHaveLength(1);
  expect(events(sent)[0]).toMatchObject({ certo: true, dica: 1 });
});

test("resposta atrasada: pensando, travado, e cai na pergunta certa", async ({ page }) => {
  await fakeApi(page);
  const tutor = await heldTutor(page);
  await page.goto("/aula/dado");
  await untilQuestion(page);
  await page.getByRole("button", hint).click();
  await tutor.asked(1);
  await page.getByRole("button", close).click();
  await page.getByRole("button", hint).click();
  await expect(page.locator("#falas")).toContainText("Pensando");
  await expect(page.getByLabel("Sua mensagem")).toBeDisabled();
  await page.getByRole("button", close).click();
  await tutor.reply("RESPOSTA UM");
  await page.getByRole("button", hint).click();
  await expect(page.locator("#falas")).toContainText("RESPOSTA UM");
  await expect(page.locator("#falas")).not.toContainText("Pensando");
});

test("pista que ele não viu não conta como ajuda nem cai na conversa de outra pergunta", async ({ page }) => {
  const sent = await fakeApi(page);
  const tutor = await heldTutor(page);
  await page.goto("/aula/dado");
  await untilQuestion(page);
  await page.getByRole("button", hint).click();
  await tutor.asked(1);
  await page.getByRole("button", { name: "Responder agora" }).click();
  await answer(page, "dado");
  await expect.poll(() => events(sent)).toHaveLength(1);
  expect(events(sent)[0].dica).toBe(0);
  await advance(page);
  await untilQuestion(page);
  await page.getByRole("button", hint).click();
  await tutor.asked(2);
  await tutor.reply("DA PERGUNTA UM");
  await expect(page.locator("#falas")).not.toContainText("PERGUNTA UM");
  await expect(page.locator("#falas")).toContainText("Pensando");
  await expect(page.getByLabel("Sua mensagem")).toBeDisabled();
  await tutor.reply("DA PERGUNTA DOIS");
  await expect(page.locator("#falas")).toContainText("PERGUNTA DOIS");
  await expect(page.getByLabel("Sua mensagem")).toBeEnabled();
});

test("depois do erro: conversa, falha com repetir e avaliação", async ({ page }) => {
  await fakeApi(page);
  let off = true;
  await page.route("**/api/conversa", route =>
    off
      ? route.fulfill({ status: 503, json: { detail: "A IA não respondeu." } })
      : route.fulfill({
          json: { conversa: 1, chamada: 4, dica: 2, acabou: true, entendeu: true, mensagem: "<b>texto puro</b>" },
        }),
  );
  await page.goto("/aula/dado");
  await untilQuestion(page);
  await answer(page, "dado", false);
  await page.getByRole("button", { name: "Pensar com o professor" }).click();
  await page.getByRole("button", { name: "Chutei" }).click();
  await expect(page.locator("#falas")).toContainText("A IA não respondeu.");
  await expect(page.getByLabel("Sua mensagem")).toHaveValue("Chutei");
  off = false;
  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.locator("#falas")).toContainText("<b>texto puro</b>");
  await expect(page.locator("#conversa")).toHaveClass("pronta");
  await page.getByRole("button", { name: "Ajudou", exact: true }).click();
  await expect(page.locator("#falas")).toContainText("Anotado, obrigado.");
  await page.getByRole("button", { name: "Ver a explicação", exact: true }).click();
  await expect(page.locator("#pe .resp")).toContainText("✗ Ainda não");
});
