import { expect, test } from "@playwright/test";
import { fakeApi } from "./fakeApi";

const concept = {
  id: "acesso.x",
  nome: "Conceito",
  aula: "Aula",
  materia: "M",
  estado: "voltar",
  grau: 1,
  maximo: 4,
  respostas: 2,
  certas: 1,
  ultima: "2026-12-20",
  esqueceu: false,
  volta: false,
  seguidos: 0,
  tendencia: null,
  treina: true,
  venceu: null,
  anotacao: {
    id: 3,
    texto: "<b>nota</b>",
    desde: "2026-12-19",
    provas: [{ dia: "2026-12-18", pergunta: "P?", marcou: "A", certa: "B" }],
  },
};

test("mostra a ficha, abre a prova, apaga a anotação e leva ao treino", async ({ page }) => {
  let erased = false;
  await fakeApi(page, {
    "/api/como-estou": () => ({
      voltar: [{ ...concept, anotacao: erased ? null : concept.anotacao }],
      melhorando: [],
      firmou: [],
      dias: 2,
      respostas: 2,
    }),
    "/api/anotacao/3/discordo": () => {
      erased = true;
      return { ok: true };
    },
  });
  await page.goto("/progresso");
  await expect(page).toHaveTitle("Como estou");
  await expect(page.locator("#ritmo")).toHaveText("Você estudou em 2 dias dos últimos 7.");
  await expect(page.locator(".an p")).toHaveText("<b>nota</b>");
  await page.getByText("De onde ele tirou isso?").click();
  await expect(page.locator(".an li")).toContainText("Você marcou A. Era B.");
  await page.getByRole("button", { name: "Não é isso, pode apagar" }).click();
  await expect(page.locator(".an")).toHaveCount(0);
  await page.getByRole("link", { name: "Treinar só isto" }).click();
  await expect(page).toHaveURL(/\/treino\?c=acesso\.x$/);
});
