import { describe, expect, it } from "vitest";
import type { Lesson } from "../../content/types";
import { lessonStatus, notStudied, weekQueue } from "./lessons";

const lesson = (id: string, more: Partial<Lesson> = {}) => ({ id, nome: id, chaves: [`M|${id}`], ...more }) as Lesson;
const all = Array.from({ length: 10 }, (_, i) => lesson("a" + i));
const none = { lessons: {}, marks: {} };
const done = (ids: number[], day = "2026-01-01") => ({
  lessons: Object.fromEntries(ids.map(i => ["a" + i, { feito: day }])),
  marks: {},
});
const summary = (queue: ReturnType<typeof weekQueue>) => queue.map(q => `${q.lesson.id}:${q.day ?? "feita"}`);
const now = new Date(2026, 11, 31, 12); // quinta
const today = "2026-12-31";

describe("situação da aula", () => {
  it("estudada é a feita ou a que tem tudo marcado no edital", () => {
    const two = lesson("x", { chaves: ["M|1", "M|2"] });
    expect(notStudied(two, none)).toBe(true);
    expect(notStudied(two, { lessons: {}, marks: { "M|1": 1 } })).toBe(true);
    expect(notStudied(two, { lessons: {}, marks: { "M|1": 1, "M|2": 2 } })).toBe(false);
    expect(notStudied(two, { lessons: { x: { feito: "d" } }, marks: {} })).toBe(false);
  });

  it.each([
    [{}, {}, "comece quando quiser"],
    [{ b: { p: 2 } }, {}, "parou no meio: continue"],
    [{ b: { p: 2, feito: "d" } }, {}, "✓ feita: pode refazer"],
    [{ b: { p: 0 } }, {}, "comece quando quiser"],
    [{}, { "M|b": 1 }, "✓ feita: pode refazer"],
    [{ a: { feito: "d" } }, {}, "comece quando quiser"],
  ])("%j %j: %s", (lessons, marks, text) => {
    const list = [lesson("a"), lesson("b")];
    expect(lessonStatus(list[1], list, { lessons, marks }).text).toBe(text);
  });

  it("avisa quando convém fazer outra antes", () => {
    const list = [lesson("a"), lesson("b", { depois: "a" })];
    expect(lessonStatus(list[1], list, none)).toEqual({ text: "melhor depois de “a”", done: false });
    expect(lessonStatus(list[1], list, done([])).text).toBe("melhor depois de “a”");
    expect(lessonStatus(list[1], list, { lessons: { a: { feito: "d" } }, marks: {} }).text).toBe(
      "comece quando quiser",
    );
  });
});

describe("fila de uma por dia", () => {
  it("nada estudado: sete, a primeira hoje", () => {
    expect(summary(weekQueue(all, none, today, now))).toEqual([
      "a0:hoje",
      "a1:amanhã",
      "a2:sábado",
      "a3:domingo",
      "a4:segunda",
      "a5:terça",
      "a6:quarta",
    ]);
  });

  it("uma feita hoje: a próxima fica para amanhã e a feita aparece antes", () => {
    const queue = summary(weekQueue(all, done([0], today), today, now));
    expect(queue.slice(0, 3)).toEqual(["a0:feita", "a1:amanhã", "a2:sábado"]);
  });

  it("uma feita outro dia: a próxima é hoje", () => {
    expect(summary(weekQueue(all, done([0]), today, now))[1]).toBe("a1:hoje");
  });

  it("perto do fim e com tudo estudado mostra as sete últimas", () => {
    const late = summary(weekQueue(all, done([0, 1, 2, 3, 4, 5, 6, 7]), today, now));
    expect(late[0]).toBe("a3:feita");
    expect(late.slice(5)).toEqual(["a8:hoje", "a9:amanhã"]);
    const finished = weekQueue(all, done([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), today, now);
    expect(finished.map(q => q.lesson.id)).toEqual(["a3", "a4", "a5", "a6", "a7", "a8", "a9"]);
    expect(finished.every(q => q.day === null)).toBe(true);
  });
});
