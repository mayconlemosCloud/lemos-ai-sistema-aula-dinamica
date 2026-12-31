/** O risco que isto cobre: o servidor não responde na abertura, volta depois, e um salvamento apaga o banco. */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeServer, serverOff, type Call } from "../testing/fakeServer";
import { compare, pendingPush, resetPush } from "./push";
import { finishLesson, loadPlan } from "./session";
import { KEYS, readLessons, readSyllabus, saveLesson, saveSubjectLevel, updatedAt } from "./store";
import { syncOnOpen } from "./sync";

interface Bank {
  aulas: Record<string, object>;
  edital: Record<string, number>;
  quando: number;
}

/** O servidor de verdade em miniatura: só aceita o que for mais novo. */
function bank(start: Bank) {
  const state = { ...start };
  const calls = fakeServer({
    "GET /api/progresso": () => ({ ...state }),
    "PUT /api/progresso": (call: Call) => {
      const { base, ...body } = call.body as Bank & { base: number | null };
      if (base !== null && state.quando > base) return new Response("{}", { status: 409 });
      if (body.quando > state.quando) Object.assign(state, body);
      return { ok: true };
    },
    "POST /api/eventos": { ok: true },
    "GET /api/plano": { opcoes: [], erros: false, treino: 0, feita: null },
    "POST /api/terminou": { situacao: "estudou", dias: 1, estado: { feito: "x" }, edital: {}, quando: 1e14 },
  });
  return { state, calls, puts: () => calls.filter(c => c.method === "PUT") };
}

const browser = (lessons: object, syllabus: object, when: number, agreed?: number) => {
  localStorage.setItem(KEYS.lessons, JSON.stringify(lessons));
  localStorage.setItem(KEYS.syllabus, JSON.stringify(syllabus));
  localStorage.setItem(KEYS.updatedAt, String(when));
  if (agreed) localStorage.setItem(KEYS.agreedAt, String(agreed));
};

const openOffline = async () => {
  serverOff();
  await expect(syncOnOpen()).resolves.toBe("offline");
};

beforeEach(resetPush);

describe("servidor mudo na abertura", () => {
  const server: Bank = { aulas: { a: { feito: "ontem", n: 2 }, b: { p: 2 } }, edital: { "D|a": 2 }, quando: 50 };

  it("junta antes do primeiro envio: nada do banco é apagado e nada daqui se perde", async () => {
    browser({ a: { p: 1 } }, {}, 10, 10);
    await openOffline();
    saveLesson("c", { p: 3 });
    saveSubjectLevel("D|a", 1);
    await expect(pendingPush()).resolves.toBe(false);
    const { state, calls, puts } = bank(server);
    saveLesson("b", { p: 4 });
    await expect(pendingPush()).resolves.toBe(true);
    expect(calls[0]).toMatchObject({ method: "GET", url: "/api/progresso" });
    expect(puts().length).toBeGreaterThan(0);
    expect(state.aulas).toEqual({ a: { feito: "ontem", n: 2 }, b: { p: 4 }, c: { p: 3 } });
    expect(state.edital).toEqual({ "D|a": 2 });
    expect(readLessons()).toEqual(state.aulas);
    expect(readSyllabus()).toEqual(state.edital);
    expect(updatedAt()).toBe(state.quando);
  });

  it("servidor ainda fora: nenhum PUT sai", async () => {
    await openOffline();
    const calls = fakeServer({ "GET /api/progresso": new Response("{}", { status: 500 }) });
    saveLesson("c", { p: 3 });
    await expect(pendingPush()).resolves.toBe(false);
    expect(calls.map(c => c.method)).toEqual(["GET"]);
  });

  it("se o banco não andou, o que foi desmarcado aqui continua desmarcado", async () => {
    browser({}, { "D|a": 2 }, 50, 50);
    await openOffline();
    saveSubjectLevel("D|a", 0);
    await pendingPush(); // o envio sem servidor falha antes de ele voltar
    const { state } = bank({ aulas: {}, edital: { "D|a": 2 }, quando: 50 });
    saveLesson("c", { p: 1 });
    await pendingPush();
    expect(state.edital).toEqual({});
  });

  it("navegador que nunca concordou com o servidor junta, e vale também depois de recarregar", async () => {
    await openOffline();
    saveLesson("c", { p: 3 });
    await pendingPush();
    resetPush(); // fechou e abriu de novo, com o servidor de volta
    const { state } = bank(server);
    await expect(syncOnOpen()).resolves.toBe("merged");
    expect(Object.keys(state.aulas).sort()).toEqual(["a", "b", "c"]);
  });

  it.each([
    [60, true],
    [40, false],
  ])("mesma aula no mesmo passo, gravada aqui às %i e no banco às 50: valem as respostas daqui = %s", async (when, here) => {
    browser({ a: { p: 3, r: { 1: true } } }, {}, when, 30);
    const { state } = bank({ aulas: { a: { p: 3, r: { 1: false } } }, edital: {}, quando: 50 });
    await expect(syncOnOpen()).resolves.toBe("merged");
    expect(state.aulas).toEqual({ a: { p: 3, r: { 1: here } } });
  });

  it("os dois mudaram entre uma abertura e outra: junta", async () => {
    browser({ c: { p: 1 } }, {}, 40, 30);
    const { state } = bank(server);
    await expect(syncOnOpen()).resolves.toBe("merged");
    expect(Object.keys(state.aulas).sort()).toEqual(["a", "b", "c"]);
  });

  it("o envio do que foi juntado falhou: continua travado e não se perde", async () => {
    browser({ c: { p: 1 } }, {}, 40, 30);
    fakeServer({ "GET /api/progresso": server, "PUT /api/progresso": new Response("{}", { status: 500 }) });
    await expect(syncOnOpen()).resolves.toBe("offline");
    expect(Object.keys(readLessons()).sort()).toEqual(["a", "b", "c"]);
    const { state } = bank(server);
    saveLesson("c", { p: 2 });
    await pendingPush();
    expect(state.aulas).toEqual({ ...server.aulas, c: { p: 2 } });
  });

  it("o que o aluno grava enquanto a consulta está no ar entra na conta", async () => {
    await openOffline();
    let answer: (bank: Bank) => void = () => {};
    const state = { puts: [] as Bank[] };
    const calls = fakeServer({
      "GET /api/progresso": () => new Promise<Bank>(resolve => (answer = resolve)),
      "PUT /api/progresso": (call: Call) => {
        state.puts.push(call.body as Bank);
        return { ok: true };
      },
    });
    saveLesson("c", { p: 1 });
    saveLesson("d", { p: 1 });
    await vi.waitFor(() => expect(calls).toHaveLength(1));
    answer(server);
    await pendingPush();
    expect(calls.filter(c => c.method === "GET")).toHaveLength(1);
    expect(Object.keys(state.puts.at(-1)!.aulas).sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("duas abas: a que ficou sem comparar não desfaz o que a outra já mandou", async () => {
    browser({}, {}, 10, 10);
    await openOffline();
    // a outra aba (mesmo navegador) sincronizou e marcou um assunto
    browser({ outra: { feito: "x" } }, { "D|a": 1 }, 80, 80);
    const { state } = bank({ aulas: { outra: { feito: "x" } }, edital: { "D|a": 1 }, quando: 80 });
    saveLesson("minha", { p: 2 });
    await pendingPush();
    expect(state.aulas).toEqual({ outra: { feito: "x" }, minha: { p: 2 } });
    expect(state.edital).toEqual({ "D|a": 1 });
  });

  it("um envio por vez: dois salvamentos seguidos não parecem dois navegadores", async () => {
    browser({}, {}, 10, 10);
    const { state, calls } = bank({ aulas: {}, edital: {}, quando: 10 });
    saveLesson("a", { p: 1 });
    saveLesson("a", { p: 2 });
    await pendingPush();
    expect(calls.map(c => c.method)).toEqual(["PUT", "PUT"]);
    expect(state.aulas).toEqual({ a: { p: 2 } });
    expect(Number(localStorage.getItem(KEYS.agreedAt))).toBe(updatedAt());
  });

  it("a resposta do envio se perdeu: desmarcar depois continua valendo", async () => {
    browser({}, {}, 10, 10);
    const { state } = bank({ aulas: {}, edital: {}, quando: 10 });
    const reach = fetch;
    vi.stubGlobal("fetch", async (...sent: Parameters<typeof fetch>) => {
      await reach(...sent); // chegou e foi gravado, mas a resposta não voltou
      throw new TypeError("Failed to fetch");
    });
    saveSubjectLevel("D|a", 1);
    await expect(pendingPush()).resolves.toBe(false);
    expect(state.edital).toEqual({ "D|a": 1 });
    vi.stubGlobal("fetch", reach);
    saveSubjectLevel("D|a", 0);
    await expect(pendingPush()).resolves.toBe(true);
    expect(state.edital).toEqual({});
  });

  it("aba velha: outro navegador andou, então ela junta em vez de gravar por cima", async () => {
    browser({ a: { p: 1 } }, {}, 10, 10);
    const { state, calls } = bank(server);
    saveLesson("c", { p: 3 });
    await expect(pendingPush()).resolves.toBe(true);
    expect(calls.map(c => c.method)).toEqual(["PUT", "GET", "PUT"]);
    expect(state.aulas).toEqual({ ...server.aulas, c: { p: 3 } });
    expect(state.edital).toEqual(server.edital);
    expect(readLessons()).toEqual(state.aulas);
  });

  it("o plano e o fim de aula refazem a comparação antes de qualquer envio", async () => {
    await openOffline();
    let server1 = bank(server);
    await loadPlan();
    expect(server1.calls.map(c => c.url)).toEqual(["/api/progresso", "/api/plano"]);
    expect(readLessons()).toEqual(server.aulas);
    resetPush();
    localStorage.clear();
    await openOffline();
    server1 = bank(server);
    await finishLesson({ aula: "b" });
    expect(server1.calls[0]).toMatchObject({ method: "GET", url: "/api/progresso" });
    expect(readLessons()).toMatchObject({ a: { n: 2 }, b: { feito: "x" } });
  });

  it("migra a aula rede só depois de a comparação dar certo", async () => {
    browser({ rede: { p: 3 } }, {}, 20, 20);
    await openOffline();
    expect(readLessons().rede).toEqual({ p: 3 });
    bank({ aulas: { rede: { p: 3 } }, edital: {}, quando: 20 });
    await compare();
    expect(readLessons().rede).toMatchObject({ p: 4, v: 2 });
  });
});
