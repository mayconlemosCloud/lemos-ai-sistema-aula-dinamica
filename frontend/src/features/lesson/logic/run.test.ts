import { describe, expect, it } from "vitest";
import { lessonById } from "../../../content";
import { answerStep, isFirstTry, isOver, nextStep, previousStep, resumeIndex, score, startRun } from "./run";
import type { RunStep } from "./types";

const lesson = lessonById("dado")!;
// e = explicação, q = pergunta, r = questão real
const make = (shape: string): RunStep[] =>
  [...shape].map((c, k) => ({
    k,
    lesson,
    op: c === "q" ? ["a", "b"] : undefined,
    real: c === "r" ? "x" + k : undefined,
  }));

describe("onde retomar", () => {
  it.each([
    ["eeqqe", undefined, 0],
    ["eeqqe", 0, 0],
    ["eeqqe", 1, 1],
    ["eeqqe", 2, 1],
    ["eeqqe", 3, 3],
    ["eeeqqq", 5, 5],
    ["eeqeq", 4, 3],
    ["eeqqe", 5, 0],
    ["eeqqe", 99, 0],
    ["eeqqe", -1, 0],
  ])("%s parado em %s retoma em %i", (shape, stopped, expected) => {
    expect(resumeIndex(make(shape), stopped)).toBe(expected);
  });

  it("parou numa pergunta: volta pelas explicações dela, até o passo 1 ou até outra pergunta", () => {
    expect(resumeIndex(make("eeeq"), 3)).toBe(1);
    expect(resumeIndex(make("eqeeq"), 4)).toBe(2);
    expect(resumeIndex(make("ereeq"), 4)).toBe(2);
    expect(resumeIndex(make("eeee"), 3)).toBe(3);
  });
});

describe("andamento", () => {
  it("errada volta uma vez no fim e só a primeira resposta conta", () => {
    let run = startRun(make("eqe"));
    run = nextStep(run);
    expect(isFirstTry(run)).toBe(true);
    run = answerStep(run, false, false);
    expect(run.steps).toHaveLength(4);
    expect(run.steps[3]).toMatchObject({ k: 1, repeat: true });
    expect(run.steps[3]).not.toBe(run.steps[1]);
    expect(run).toMatchObject({ extras: 1, notes: { 1: false }, base: 3 });
    expect(answerStep(run, true, false)).toBe(run);
    run = { ...run, index: 3 };
    expect(isFirstTry(run)).toBe(false);
    expect(answerStep(run, false, false)).toBe(run);
    expect(score(run)).toEqual({ total: 1, correct: 0, wrong: 1 });
  });

  it("certa com ajuda é contada à parte; errada com ajuda não", () => {
    const start = startRun(make("qq"));
    expect(answerStep(start, true, true).helped).toBe(1);
    expect(answerStep(start, true, false).helped).toBe(0);
    expect(answerStep(start, false, true).helped).toBe(0);
    expect(answerStep(start, true, true).steps).toHaveLength(2);
  });

  it("retoma com as respostas guardadas e repõe as erradas no fim", () => {
    const run = startRun(make("eqeq"), { p: 2, r: { 1: false, 3: true, 9: false } });
    expect(run.index).toBe(2);
    expect(run.extras).toBe(1);
    expect(run.steps.at(-1)).toMatchObject({ k: 1, repeat: true });
    expect(score(run)).toEqual({ total: 3, correct: 1, wrong: 2 });
  });

  it("anda, volta e termina", () => {
    let run = startRun(make("ee"));
    expect(previousStep(run).index).toBe(0);
    run = nextStep(nextStep(run));
    expect(isOver(run)).toBe(true);
    expect(isOver(previousStep(run))).toBe(false);
  });
});
