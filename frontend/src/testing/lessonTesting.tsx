/** Apoio aos testes das telas de aula e treino: abre pelo endereço e responde como uma pessoa. */
import { act, fireEvent, render } from "@testing-library/react";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { vi } from "vitest";
import { ITEMS, LESSONS, TRIALS } from "../content";
import { routes } from "../routes";

/** O jsdom não tem janela de diálogo nem rolagem. */
export function stubBrowser() {
  vi.stubGlobal("scrollTo", () => {});
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
}

export const $ = (selector: string) => document.querySelector<HTMLElement>(selector);
export const $$ = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
export const text = (selector = "#passo") => $(selector)?.textContent ?? "";
export const tick = () => act(async () => void (await new Promise(r => setTimeout(r))));
export const click = (target: string | Element | null) => {
  const element = typeof target === "string" ? $(target) : target;
  if (!element) throw new Error("não achei " + String(target));
  fireEvent.click(element);
};

// a tela é baixada só quando aberta: com o computador ocupado, a primeira vez passa de 1 s
const SLOW_START = { timeout: 10_000 };

export async function openAt(address: string) {
  const router = createMemoryRouter(routes, { initialEntries: [address] });
  render(<RouterProvider router={router} />);
  await vi.waitFor(() => {
    if (!$("#passo")) throw new Error("ainda abrindo");
  }, SLOW_START);
  await tick();
  return router;
}

const normal = (html: string) => {
  const e = document.createElement("div");
  e.innerHTML = html;
  return e.textContent!;
};

const allSteps = () =>
  [...LESSONS.flatMap(l => l.passos()), ...Object.values(TRIALS).flatMap(t => t.passos())].filter(s => s.op);

/** A opção certa da pergunta que está na tela, pelo conteúdo. */
export function rightOption() {
  const title = text("#passo h1");
  if ($("#passo h1.item")) {
    const item = Object.values(ITEMS).find(x => normal(x.i) === title)!;
    return item.g === "C" ? 0 : 1;
  }
  const body = text("#passo .folha p.txt");
  return allSteps().find(s => normal(s.t!) === title && normal(s.txt!) === body)!.ok!;
}

export const options = () => $$("#passo .op button") as HTMLButtonElement[];
export const canAnswer = () => options().some(b => !b.disabled);

export function answer(right = true) {
  const ok = rightOption();
  click(options()[right ? ok : ok ? 0 : 1]);
}

/** Um passo adiante: pula a história ou aperta o botão principal. */
export const advance = () => click($(".pular") ?? $("#pe > button:not(.sec)"));

/** Vai ao próximo passo, pulando a história dele. */
export function go() {
  advance();
  if ($(".pular")) advance();
}

export async function untilQuestion() {
  for (let i = 0; i < 40 && !canAnswer(); i++) {
    advance();
    await tick();
  }
}

/** Responde tudo até a tela do fim. Devolve quantas telas passou. */
export async function untilEnd(right = true, onScreen?: () => void) {
  let screens = 0;
  for (; screens < 200 && !$(".fim"); screens++) {
    onScreen?.();
    if (canAnswer()) {
      answer(right);
      if (text("#pe").includes("Pensar com o professor")) click("#pe > button.sec");
    }
    advance();
    if (!$(".pular") && !$("#pe > button") && !canAnswer()) await tick();
  }
  return screens;
}
