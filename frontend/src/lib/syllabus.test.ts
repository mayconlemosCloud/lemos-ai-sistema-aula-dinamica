import { describe, expect, it } from "vitest";
import type { Discipline } from "../content/types";
import { countAll, countDiscipline, currentPhase, nextSubject, toggledLevel } from "./syllabus";

const d = (nome: string, fase: number, itens: string[]): Discipline => ({ nome, fase, grupo: "TI", itens });
const edital = [d("A", 1, ["a1", "a2"]), d("B", 1, ["b1", "b2", "b3"]), d("C", 2, ["c1"])];

describe("contas do edital", () => {
  it("conta os sabidos dentro dos estudados", () => {
    expect(countDiscipline({ "B|b1": 1, "B|b2": 2 }, edital[1])).toEqual({ total: 3, studied: 2, known: 1 });
    expect(countAll({ "A|a1": 2, "C|c1": 1 }, edital)).toEqual({ total: 6, studied: 2, known: 1 });
  });

  it("nada estudado: a primeira disciplina da primeira fase", () => {
    expect(currentPhase({}, edital)).toBe(1);
    expect(nextSubject({}, edital)).toMatchObject({ discipline: { nome: "A" }, subject: "a1" });
  });

  it("dentro da fase vai a mais atrasada, no primeiro assunto que falta", () => {
    expect(nextSubject({ "A|a1": 1 }, edital)).toMatchObject({ discipline: { nome: "B" }, subject: "b1" });
    expect(nextSubject({ "A|a1": 1, "B|b1": 1, "B|b2": 1 }, edital)).toMatchObject({ subject: "a2" });
  });

  it("só passa de fase quando a anterior acabou; tudo estudado não tem próximo", () => {
    const phase1 = { "A|a1": 1, "A|a2": 1, "B|b1": 1, "B|b2": 2, "B|b3": 1 };
    expect(currentPhase(phase1, edital)).toBe(2);
    expect(nextSubject(phase1, edital)).toMatchObject({ subject: "c1" });
    expect(nextSubject({ ...phase1, "C|c1": 1 }, edital)).toBeUndefined();
    expect(currentPhase({ ...phase1, "C|c1": 1 }, edital)).toBe(Infinity);
  });

  it.each([
    [0, 1, 1],
    [1, 1, 0],
    [2, 1, 0],
    [0, 2, 2],
    [1, 2, 2],
    [2, 2, 1],
  ])("com %i, tocar em %i vira %i", (current, pressed, result) => {
    expect(toggledLevel(current, pressed)).toBe(result);
  });
});
