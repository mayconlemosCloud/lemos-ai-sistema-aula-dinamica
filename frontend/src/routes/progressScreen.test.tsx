import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SERVER_DOWN, type Concept, type Overview } from "../client";
import { QUEUE_KEY } from "../lib/queue";
import { openApp } from "../testing/openApp";
import { fakeServer, serverOff } from "../testing/fakeServer";

const concept = (id: string, estado: Concept["estado"], more: Partial<Concept> = {}): Concept => ({
  id,
  estado,
  nome: "Conceito " + id,
  aula: "Aula " + id,
  materia: "M",
  grau: 2,
  maximo: 4,
  respostas: 5,
  certas: 3,
  ultima: "2026-12-05",
  esqueceu: false,
  volta: false,
  seguidos: 0,
  tendencia: null,
  treina: true,
  anotacao: null,
  venceu: null,
  ...more,
});
const note = {
  id: 7,
  texto: "<i>nota</i>",
  desde: "2026-12-01",
  provas: [{ dia: "2026-12-02", pergunta: "<img src=x>", marcou: "Certo", certa: "Errado" }],
};
const overview = (more: Partial<Overview> = {}): Overview => ({
  voltar: [],
  melhorando: [],
  firmou: [],
  dias: 0,
  respostas: 0,
  ...more,
});

describe("Como estou", () => {
  it("manda a fila, separa nos grupos que têm algo e mostra a ficha como texto", async () => {
    localStorage.setItem(QUEUE_KEY, JSON.stringify([{ id: "1" }]));
    const calls = fakeServer({
      "POST /api/eventos": { ok: true },
      "GET /api/como-estou": overview({
        respostas: 5,
        dias: 2,
        voltar: [
          concept("a", "voltar", {
            esqueceu: true,
            tendencia: { antes: 1, agora: 4, de: 5 },
            anotacao: note,
            venceu: { texto: "trocava os dois", ate: "2026-11-20" },
          }),
        ],
        firmou: [concept("b", "firmou")],
      }),
    });
    openApp("/progresso");
    await screen.findByRole("heading", { name: "Precisa voltar · 1" });
    expect(calls.map(c => c.url)).toEqual(["/api/eventos", "/api/como-estou"]);
    expect(screen.getByRole("heading", { name: "Firmou · 1" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /^Melhorando/ })).toBeNull();
    const [first, second] = document.querySelectorAll<HTMLElement>(".conc");
    expect(first).toHaveTextContent("degrau 2 de 4");
    expect(first.querySelectorAll(".deg i.on")).toHaveLength(2);
    expect(first).toHaveTextContent("Acertou 3 de 5. Última vez em 05/12.");
    expect(first).toHaveTextContent("Você já sabia e esqueceu. Uma revisão resolve.");
    expect(first).toHaveTextContent("No começo, 1 de 5. Agora, 4 de 5.");
    expect(first).toHaveTextContent("Anotado por IA em 01/12. Pode errar.");
    expect(first).toHaveTextContent("02/12: “<img src=x>”Você marcou Certo. Era Errado.");
    expect(first).toHaveTextContent("✓ Superado em 20/11: trocava os dois");
    expect(first.querySelector("img, i:not(.deg i)")).toBeNull();
    expect(first.querySelector("a")).toHaveAttribute("href", "/treino?c=a");
    expect(second.querySelector("a")).toBeNull(); // firmou não precisa treinar
  });

  it("'Não é isso' apaga a anotação e recarrega", async () => {
    let erased = false;
    const calls = fakeServer({
      "GET /api/como-estou": () =>
        overview({ respostas: 1, voltar: [concept("a", "voltar", { anotacao: erased ? null : note })] }),
      "POST /api/anotacao/7/discordo": () => {
        erased = true;
        return { ok: true };
      },
    });
    openApp("/progresso");
    await userEvent.click(await screen.findByRole("button", { name: "Não é isso, pode apagar" }));
    await waitFor(() => expect(screen.queryByText("<i>nota</i>")).toBeNull());
    expect(calls.map(c => c.url)).toContain("/api/anotacao/7/discordo");
  });

  it("se apagar falhar, a anotação fica e o botão volta a valer", async () => {
    fakeServer({ "GET /api/como-estou": overview({ voltar: [concept("a", "voltar", { anotacao: note })] }) });
    openApp("/progresso");
    const button = await screen.findByRole("button", { name: "Não é isso, pode apagar" });
    await userEvent.click(button);
    await waitFor(() => expect(button).toBeEnabled());
  });

  it("sem servidor mostra a frase", async () => {
    serverOff();
    openApp("/progresso");
    expect(await screen.findByText(SERVER_DOWN)).toBeInTheDocument();
    expect(document.querySelector(".conc")).toBeNull();
  });
});
