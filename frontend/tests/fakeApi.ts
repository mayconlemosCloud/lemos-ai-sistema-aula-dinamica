import type { Page } from "@playwright/test";

type Body = Record<string, unknown>;

/** Servidor de mentira: responde por caminho; o que não for dado responde vazio. Devolve os pedidos feitos. */
export async function fakeApi(page: Page, answers: Record<string, Body | (() => Body)> = {}) {
  const asked: string[] = [];
  const empty = { aulas: {}, edital: {}, quando: 0, opcoes: [], erros: false, treino: 0, feita: null, ok: true };
  await page.route("**/api/**", route => {
    const path = new URL(route.request().url()).pathname;
    asked.push(`${route.request().method()} ${path}`);
    const answer = answers[path] ?? empty;
    return route.fulfill({ json: typeof answer === "function" ? answer() : answer });
  });
  return asked;
}

export const option = (aula: string, tipo: string, more: Body = {}) => ({
  aula,
  nome: "Opção " + aula,
  materia: "Português",
  erros: [],
  tipo,
  motivo: "Motivo " + aula,
  botao: "Começar",
  link: "/aula/" + aula,
  ...more,
});
