import { describe, expect, it } from "vitest";
import { fakeServer, serverOff } from "../testing/fakeServer";
import { api } from "./api";
import { request, SERVER_DOWN } from "./http";

describe("request", () => {
  it("usa a frase do servidor quando há detail", async () => {
    fakeServer({ "GET /x": new Response(JSON.stringify({ detail: "A IA não respondeu." }), { status: 503 }) });
    await expect(request("/x")).rejects.toThrow("A IA não respondeu.");
  });

  it.each([
    ["erro sem detail", new Response("{}", { status: 500 })],
    ["detail que não é texto", new Response(JSON.stringify({ detail: [{ msg: "x" }] }), { status: 422 })],
    ["página de erro que não é JSON", new Response("<html>", { status: 502 })],
  ])("usa a frase padrão: %s", async (_, response) => {
    fakeServer({ "GET /x": response });
    await expect(request("/x")).rejects.toThrow(SERVER_DOWN);
  });

  it("usa a frase padrão com o servidor desligado", async () => {
    serverOff();
    await expect(request("/x")).rejects.toThrow("O servidor não respondeu. Abra de novo pelo Estudo.cmd.");
  });
});

describe("endereços", () => {
  it.each<[string, () => Promise<unknown>, string, unknown?]>([
    ["progresso", () => api.progress(), "GET /api/progresso"],
    ["salvar", () => api.saveProgress({ aulas: {}, edital: {}, quando: 1 }), "PUT /api/progresso",
      { aulas: {}, edital: {}, quando: 1 }],
    ["eventos", () => api.sendEvents([]), "POST /api/eventos", { eventos: [] }],
    ["terminou", () => api.finish({ aula: "a" }), "POST /api/terminou", { aula: "a" }],
    ["plano", () => api.plan(), "GET /api/plano"],
    ["orientação", () => api.orientation(), "POST /api/orientacao", {}],
    ["conversa", () => api.talk({ pergunta: "p", momento: "antes", texto: "t" }), "POST /api/conversa",
      { pergunta: "p", momento: "antes", texto: "t" }],
    ["avaliar", () => api.rate({ chamada: 1, ajudou: true }), "POST /api/avaliar", { chamada: 1, ajudou: true }],
    ["treino", () => api.training(), "GET /api/treino"],
    ["treino de um conceito", () => api.training("dado.a b"), "GET /api/treino?c=dado.a%20b"],
    ["como estou", () => api.overview(), "GET /api/como-estou"],
    ["discordar", () => api.disagree(7), "POST /api/anotacao/7/discordo", {}],
  ])("%s", async (_, call, expected, body) => {
    const calls = fakeServer({ [expected]: { ok: true } });
    await expect(call()).resolves.toEqual({ ok: true });
    expect(`${calls[0].method} ${calls[0].url}`).toBe(expected);
    expect(calls[0].body).toEqual(body);
  });
});
