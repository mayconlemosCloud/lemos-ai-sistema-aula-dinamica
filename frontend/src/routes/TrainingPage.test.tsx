import { beforeEach, describe, expect, it } from "vitest";
import { lessonById } from "../content";
import { fakeServer } from "../testing/fakeServer";
import { $, $$, advance, answer, click, openAt, stubBrowser, text, tick } from "../testing/lessonTesting";

const lesson = lessonById("dado")!;
const k = lesson.passos().findIndex(s => s.op && s.jeito);
const question = (more = {}) => ({
  aula: "dado",
  alvo: "p" + k,
  conceito: lesson.passos()[k].jeito,
  grau: 2,
  uso: "aula",
  origem: "",
  texto: "",
  certa: "",
  porque: "",
  explicar: false,
  ...more,
});
const server = (questoes: unknown[], address = "/api/treino") =>
  fakeServer({
    [`GET ${address}`]: { questoes },
    "POST /api/eventos": { ok: true },
    "POST /api/terminou": { ok: true },
    "PUT /api/progresso": { ok: true },
  });

beforeEach(stubBrowser);

describe("treino", () => {
  it("explicação antes, degrau no selo, fim e aviso ao servidor, sem gravar lugar", async () => {
    const calls = server([question({ explicar: true })], "/api/treino?c=dado.sensivel");
    await openAt("/treino?c=dado.sensivel");
    await tick();
    expect(document.title).toBe("Treino");
    expect($$("#barra s")).toHaveLength(2);
    expect($("#volta")).not.toBeVisible();
    advance();
    expect(text(".selo")).toBe("Degrau 2 de 4 · " + lesson.nome);
    answer(true);
    advance();
    await tick();
    expect(text("#passo h1")).toBe("Treino feito");
    expect(text()).toContain("Acertou 1 de 1 de primeira.");
    expect(text()).toContain("As próximas ficam um pouco mais difíceis.");
    expect($$(".fim a").map(a => a.getAttribute("href"))).toEqual(["/progresso", "/"]);
    expect(calls.filter(c => c.url === "/api/terminou").map(c => c.body)).toEqual([{}]);
    expect(localStorage.getItem("anpd-aulas")).toBeNull();
    const events = calls.filter(c => c.url === "/api/eventos").flatMap(c => (c.body as { eventos: object[] }).eventos);
    expect(events[0]).toMatchObject({ modo: "treino", aula: "dado", alvo: "p" + k });
  });

  it("frase escrita pelo servidor aparece como texto puro, e o erro volta", async () => {
    server([
      question({
        uso: "treino",
        alvo: "nova",
        texto: "<img src=x> é dado?",
        porque: "<b>Porque</b> sim.",
        certa: "Errado",
        origem: "PF 2021",
      }),
    ]);
    await openAt("/treino");
    await tick();
    expect(text("#passo h1")).toBe("<img src=x> é dado?");
    expect($("#passo img")).toBeNull();
    expect(text(".selo")).toBe("Degrau 2 de 4 · Questão real · PF 2021 ");
    click($$("#passo .op button")[0]);
    expect(text("#pe")).toContain("A resposta é Errado.");
    click("#pe > button.sec");
    expect(text("#pe .resp")).toContain("Gabarito oficial: errado. <b>Porque</b> sim.");
    advance();
    expect(text(".selo")).toBe("De novo, para fixar");
    click($$("#passo .op button")[1]);
    advance();
    await tick();
    expect(text()).toContain("Acertou 0 de 1 de primeira.");
    expect(text()).toContain("O que você errou volta em outro dia, no degrau certo.");
  });

  it("nada para treinar", async () => {
    server([question({ aula: "nada" })]);
    await openAt("/treino");
    await tick();
    expect(text("#passo h1")).toBe("Sem questões agora");
    expect(text()).toContain("Você já acertou hoje tudo o que dá para treinar aqui.");
  });

  it("servidor recusa: mostra o motivo dele", async () => {
    fakeServer({
      "GET /api/treino": () => new Response(JSON.stringify({ detail: "Banco ocupado." }), { status: 503 }),
    });
    await openAt("/treino");
    await tick();
    expect(text("#passo h1")).toBe("Sem questões agora");
    expect(text()).toContain("Banco ocupado.");
  });
});
