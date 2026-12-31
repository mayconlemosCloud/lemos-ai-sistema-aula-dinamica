import { act, fireEvent, render } from "@testing-library/react";
import { gsap } from "gsap";
import { StrictMode } from "react";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { STORIES } from "../content";
import { fakeServer } from "../testing/fakeServer";
import { routes } from "./index";
import { $, $$, advance, answer, click, openAt, stubBrowser, text, tick, untilQuestion } from "../testing/lessonTesting";

const media = (...matching: string[]) =>
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: matching.includes(query) }));

beforeEach(() => {
  stubBrowser();
  fakeServer({ "PUT /api/progresso": { ok: true }, "POST /api/eventos": { ok: true } });
});

describe("história antes do passo", () => {
  it("toca sozinha, pausa com o botão e com Espaço, e dá para pular", async () => {
    await openAt("/aula/dado");
    advance();
    expect(document.body.className).toBe("novo temcena vendo");
    expect($(".filme")).toHaveAttribute("aria-label", "História animada");
    expect($(".fala")!.textContent).not.toBe("");
    expect($("#pe button")).toBeNull();
    expect(text(".pular")).toBe("Pular a história");
    const pause = () => text('[data-c="pausa"]');
    expect(pause()).toBe("❚❚ Pausar");
    fireEvent.keyDown(window, { code: "Space" });
    expect(pause()).toBe("▶ Continuar");
    click('[data-c="pausa"]');
    expect(pause()).toBe("❚❚ Pausar");
    fireEvent.keyDown($(".pular")!, { code: "Space" });
    expect(pause()).toBe("❚❚ Pausar");
    click('[data-c="inicio"]');
    expect(pause()).toBe("❚❚ Pausar");
    expect($('[data-c="voz"]')).not.toBeVisible();
    click(".pular");
    expect(text("#passo h1")).toBe("Primeiro o direito, depois as regras");
    expect(gsap.globalTimeline.paused()).toBe(false);
  });

  it("não toca de novo ao voltar", async () => {
    await openAt("/aula/dado");
    advance();
    advance();
    advance();
    if ($(".pular")) advance();
    click("#volta");
    expect($(".pular")).toBeNull();
  });

  it("movimento reduzido começa pausada", async () => {
    media("(prefers-reduced-motion:reduce)");
    await openAt("/aula/dado");
    advance();
    expect(text('[data-c="pausa"]')).toBe("▶ Continuar");
  });

  it("na pergunta fica o último quadro, e Ver de novo toca a história outra vez", async () => {
    await openAt("/aula/dado");
    await untilQuestion();
    if ($(".comfilme .filme")) {
      click('[data-c="inicio"]');
      expect(text(".pular")).toBe("Pular para a pergunta");
      click(".pular");
    } else {
      click("#denovo");
      click(".pular");
    }
    expect($$("#passo .op button").length).toBeGreaterThan(1);
  });

  it("sair no meio não deixa animação rodando, mesmo em modo estrito", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/aula/dado"] });
    const view = render(
      <StrictMode>
        <RouterProvider router={router} />
      </StrictMode>,
    );
    await vi.waitFor(() => expect($("#passo h1")).toBeTruthy());
    advance();
    await tick();
    expect(gsap.globalTimeline.getChildren().length).toBeGreaterThan(0);
    act(() => view.unmount());
    expect(gsap.globalTimeline.getChildren()).toHaveLength(0);
    expect(document.body.className).toBe("");
  });
});

describe("história junto da resposta", () => {
  const acts = STORIES.bases.depois![4].length;

  async function answerUntilStory(wide: boolean) {
    media(...(wide ? ["(min-width:900px)"] : []));
    await openAt("/aula/bases");
    for (let i = 0; i < 40; i++) {
      if ($$("#passo .op button:not([disabled])").length) {
        answer(true);
        // parou na primeira resposta que traz história
        if ($("#certo") || (wide && $$("#passo .ato").length === acts)) return;
      }
      advance();
    }
  }

  it("na tela estreita fica no rodapé, depois da resposta", async () => {
    await answerUntilStory(false);
    expect($("#pe .resp + #certo .filme")).toBeTruthy();
    expect($$("#certo .ato")).toHaveLength(acts);
  });

  it("na tela larga ocupa o palco", async () => {
    await answerUntilStory(true);
    expect($("#certo")).toBeNull();
    expect($$("#passo .palco #filme .ato")).toHaveLength(acts);
    expect($("#pe.sim .resp")).toBeTruthy();
    expect(document.body.classList.contains("comfilme")).toBe(true);
  });
});
