import { describe, expect, it } from "vitest";
import { SERVER_DOWN } from "../client";
import { fakeServer, serverOff } from "../testing/fakeServer";
import { QUEUE_KEY } from "./queue";
import { finishLesson, finishTraining, loadPlan } from "./session";
import { KEYS, readLessons, readSyllabus, updatedAt } from "./store";

const queue = () => localStorage.setItem(QUEUE_KEY, JSON.stringify([{ id: "1" }]));
const plan = { opcoes: [], erros: true, treino: 4, feita: null };

describe("loadPlan", () => {
  it("manda a fila antes de pedir o plano", async () => {
    queue();
    const calls = fakeServer({ "POST /api/eventos": { ok: true }, "GET /api/plano": plan });
    await expect(loadPlan()).resolves.toEqual(plan);
    expect(calls.map(c => c.url)).toEqual(["/api/eventos", "/api/plano"]);
  });

  it("sem servidor devolve plano vazio com aviso", async () => {
    serverOff();
    await expect(loadPlan()).resolves.toMatchObject({ opcoes: [], treino: 0, aviso: SERVER_DOWN });
  });
});

describe("fim de aula", () => {
  const finished = { situacao: "estudou", dias: 1, estado: { p: 9, feito: 1 }, edital: { "D|b": 1 }, quando: 99 };

  it("guarda o que o servidor marcou, sem apagar o resto", async () => {
    localStorage.setItem(KEYS.lessons, JSON.stringify({ outra: { p: 1 } }));
    localStorage.setItem(KEYS.syllabus, JSON.stringify({ "D|a": 2 }));
    queue();
    const calls = fakeServer({
      "PUT /api/progresso": { ok: true },
      "POST /api/eventos": { ok: true },
      "POST /api/terminou": finished,
    });
    await expect(finishLesson({ aula: "x", modo: "aula", erros: 0 })).resolves.toEqual(finished);
    expect(calls.map(c => c.url)).toEqual(["/api/progresso", "/api/eventos", "/api/terminou"]);
    expect(readLessons()).toEqual({ outra: { p: 1 }, x: finished.estado });
    expect(readSyllabus()).toEqual({ "D|a": 2, "D|b": 1 });
    expect(updatedAt()).toBe(99);
  });

  it("falha sem marcar nada quando o progresso não chega ao servidor", async () => {
    serverOff();
    queue();
    await expect(finishLesson({ aula: "x" })).rejects.toThrow(SERVER_DOWN);
    expect(readLessons()).toEqual({});
    expect(localStorage.getItem(QUEUE_KEY)).toContain('"1"');
  });

  it("repassa a recusa do servidor", async () => {
    fakeServer({
      "PUT /api/progresso": { ok: true },
      "POST /api/terminou": new Response(JSON.stringify({ detail: "Aula desconhecida." }), { status: 409 }),
    });
    await expect(finishLesson({ aula: "x" })).rejects.toThrow("Aula desconhecida.");
    expect(readLessons()).toEqual({});
  });

  it("o fim do treino só avisa e não falha", async () => {
    const calls = fakeServer({ "POST /api/terminou": { ok: true } });
    await finishTraining();
    expect(calls[0].body).toEqual({});
    serverOff();
    await expect(finishTraining()).resolves.toBeUndefined();
  });
});
