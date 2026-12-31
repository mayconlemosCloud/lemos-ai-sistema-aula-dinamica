import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SERVER_DOWN } from "../client";
import { EDITAL, LESSONS } from "../content";
import { KEYS, localDay, readSyllabus, subjectKey } from "../lib";
import { openApp } from "../testing/openApp";
import { fakeServer, serverOff } from "../testing/fakeServer";
import { resetAdvice } from "../features/home/professorStore";

const [first, second] = LESSONS;
const option = (aula: string, tipo = "nova", more: object = {}) => ({
  aula,
  nome: "Opção " + aula,
  materia: "Matéria",
  erros: [],
  tipo,
  motivo: "Motivo de " + aula,
  botao: "Começar " + aula,
  link: "/aula/" + aula,
  ...more,
});
const plan = (more: object = {}) => ({ opcoes: [], erros: false, treino: 0, feita: null, ...more });
const find = (selector: string) =>
  waitFor(() => {
    const element = document.querySelector<HTMLElement>(selector);
    expect(element).not.toBeNull();
    return element!;
  });
const top = async () => within(await find("#prox"));
const everything = () =>
  Object.fromEntries(EDITAL.flatMap(d => d.itens.map(item => [subjectKey(d, item), 1] as const)));

beforeEach(() => {
  resetAdvice();
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 11, 31, 12) });
  return () => void vi.useRealTimers();
});

describe("Hoje", () => {
  it("mostra a primeira opção do plano, com a data, os dias que faltam e a capa", async () => {
    fakeServer({ "GET /api/plano": plan({ opcoes: [option(first.id, "revisar")] }) });
    openApp("/");
    const card = await top();
    expect(card.getByRole("heading", { level: 1 })).toHaveTextContent("Opção " + first.id);
    expect(card.getByText("Revisão de hoje · Matéria")).toBeInTheDocument();
    expect(card.getByText("faltam 108 dias")).toBeInTheDocument();
    expect(card.getByText("quinta, 31 de dezembro")).toBeInTheDocument();
    expect(card.getByRole("link", { name: "Começar " + first.id })).toHaveAttribute("href", "/aula/" + first.id);
    expect(card.getByRole("link", { name: "Escolher outra aula" })).toHaveAttribute("href", "/aulas");
    expect(document.querySelector("#prox .capa svg.cena")).not.toBeNull();
    expect(document.querySelector<HTMLElement>("#prof")!.hidden).toBe(true);
    expect(document.querySelectorAll("#semana li")).toHaveLength(7);
    expect(document.querySelector("#lado h2")).toHaveTextContent("0 de");
  });

  it("depois da prova não conta dias", async () => {
    vi.setSystemTime(new Date(2027, 3, 18, 9));
    fakeServer({ "GET /api/plano": plan({ opcoes: [option(first.id)] }) });
    openApp("/");
    await screen.findByRole("heading", { level: 1 });
    expect(document.querySelector("#prox .dia span")).toBeNull();
    expect(document.querySelector("#lado .falta")).toBeNull();
  });

  it("fez a aula de hoje: descanso, com a de amanhã à mão", async () => {
    localStorage.setItem(KEYS.lessons, JSON.stringify({ [first.id]: { feito: localDay() } }));
    fakeServer({ "GET /api/plano": plan({ opcoes: [option(second.id)], feita: first.id }) });
    openApp("/");
    const card = await top();
    expect(card.getByRole("heading", { name: "Por hoje está bom" })).toBeInTheDocument();
    expect(card.getByText("✓ Aula de hoje feita")).toBeInTheDocument();
    expect(card.getByRole("link", { name: "Fazer mais uma aula" })).toHaveAttribute("href", "/aula/" + second.id);
    expect(document.querySelectorAll("#semana small")[1]).toHaveTextContent("amanhã");
  });

  it("servidor sem resposta: avisa e não inventa um plano", async () => {
    serverOff();
    openApp("/");
    const card = await top();
    expect(card.getByRole("heading", { name: "Não consegui montar o seu plano" })).toBeInTheDocument();
    expect(card.getByText(SERVER_DOWN)).toBeInTheDocument();
    expect(card.getByRole("link", { name: "Tentar de novo" })).toHaveAttribute("href", "/");
    expect(document.querySelectorAll("#semana li")).toHaveLength(7);
  });

  it("sem opção no plano: o próximo assunto, marcado com um toque", async () => {
    const calls = fakeServer({ "GET /api/plano": plan(), "PUT /api/progresso": { ok: true } });
    openApp("/");
    const [discipline] = EDITAL;
    expect(await screen.findByRole("heading", { name: discipline.itens[0] })).toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Já estudei este" });
    await userEvent.click(button);
    expect(readSyllabus()).toEqual({ [subjectKey(discipline, discipline.itens[0])]: 1 });
    await waitFor(() => expect(calls.filter(c => c.url === "/api/plano")).toHaveLength(2));
    expect(screen.getByRole("button", { name: "Já estudei este" })).toHaveFocus();
    expect(screen.getByRole("heading", { level: 1 })).not.toHaveTextContent(discipline.itens[0]);
  });

  it("edital inteiro estudado", async () => {
    localStorage.setItem(KEYS.syllabus, JSON.stringify(everything()));
    fakeServer({ "GET /api/plano": plan() });
    openApp("/");
    await screen.findByRole("heading", { name: "Você já estudou todos os assuntos do edital." });
    expect(screen.queryByRole("button", { name: "Já estudei este" })).toBeNull();
    expect(document.querySelectorAll("#lado .mats a")).toHaveLength(0);
  });

  it("a lateral abre a disciplina no edital", async () => {
    fakeServer({ "GET /api/plano": plan() });
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    const { router } = openApp("/");
    await userEvent.click(await find("#lado .mats a"));
    await waitFor(() => expect(router.state.location.pathname).toBe("/edital"));
    await waitFor(() => expect(scroll).toHaveBeenCalled());
    expect(document.querySelector("#d0")).toHaveAttribute("open");
    expect(document.querySelector("#d1")).not.toHaveAttribute("open");
  });
});

describe("cartão do professor", () => {
  const withErrors = plan({
    erros: true,
    treino: 1,
    opcoes: [option(first.id, "erros"), option(second.id, "revisar")],
  });
  const advice = {
    opcao: option(second.id, "revisar"),
    motivo: "<img src=x onerror=alert(1)>",
    dica: "<b>dica</b>",
    causa: "confundiu",
    chamada: 1,
  };

  it("pede a orientação só no toque e mostra o texto da IA como texto puro", async () => {
    let answer: (value: unknown) => void = () => {};
    const calls = fakeServer({
      "GET /api/plano": withErrors,
      "POST /api/orientacao": () => new Promise(resolve => (answer = resolve)),
    });
    const { router } = openApp("/");
    const button = await screen.findByRole("button", { name: "O que eu estudo agora?" });
    expect(screen.getByRole("link", { name: "Opção " + second.id })).toBeInTheDocument();
    expect(screen.getByText("Treino no seu nível.").parentElement).toHaveTextContent("1 questão do que");
    expect(screen.getByRole("link", { name: "Treinar agora" })).toHaveAttribute("href", "/treino");
    expect(calls.some(c => c.url === "/api/orientacao")).toBe(false);

    await userEvent.click(button);
    expect(button).toBeDisabled();
    expect(screen.getByText("Lendo as suas respostas… pode levar um minuto.")).toBeInTheDocument();
    await router.navigate("/edital"); // o pedido segue mesmo trocando de tela
    answer(advice);
    await router.navigate("/");

    expect(await screen.findByText("Escrito por IA a partir das suas respostas. Pode errar.")).toBeInTheDocument();
    const card = document.querySelector<HTMLElement>("#prof")!;
    expect(card).toHaveTextContent("Por que esta agora: <img src=x onerror=alert(1)>");
    expect(card).toHaveTextContent("O que atrapalhou: Parece que duas ideias se misturaram.");
    expect(card).toHaveTextContent("Pense nisto: <b>dica</b>");
    expect(card.querySelector("img")).toBeNull();
    expect(card.querySelector(".dep")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Opção " + second.id);
  });

  it("na falha mostra a frase do servidor e deixa tentar de novo", async () => {
    fakeServer({
      "GET /api/plano": withErrors,
      "POST /api/orientacao": new Response(JSON.stringify({ detail: "O professor está fora." }), { status: 503 }),
    });
    openApp("/");
    await userEvent.click(await screen.findByRole("button", { name: "O que eu estudo agora?" }));
    expect(await screen.findByText("O professor está fora.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tentar de novo" })).toBeEnabled();
  });
});
