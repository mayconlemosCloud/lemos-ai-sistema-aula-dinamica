import { describe, expect, it } from "vitest";
import { lessonById, STORIES, TRIALS } from "../../../content";
import { findTarget, numberedSteps } from "./queries";
import { lessonSession, mistakeSteps, modeOf, reviewSteps } from "./session";

const dado = lessonById("dado")!;
const reals = numberedSteps(dado).filter(s => s.real);

describe("montagem da sessão", () => {
  it("aula normal: todos os passos, com a história", () => {
    const session = lessonSession({ id: "dado" }, { p: 2 })!;
    expect(session.mode).toBe("aula");
    expect(session.steps).toHaveLength(dado.passos().length);
    expect(session.story).toBe(STORIES.dado);
    expect(session.saved).toEqual({ p: 2 });
    expect(session.sceneOf(dado).capa).toBeTruthy();
  });

  it("aula inexistente ou teste sem versão de teste", () => {
    expect(lessonSession({ id: "nada" })).toBeUndefined();
    expect(lessonSession({ id: "dado", trial: true })).toBeUndefined();
  });

  it("aula em teste usa os passos e a história de teste e ignora o guardado", () => {
    const session = lessonSession({ id: "cadeado", trial: true }, { p: 4, feito: "x" })!;
    expect(session.trial).toBe(true);
    expect(session.saved).toEqual({});
    expect(session.steps.map(s => s.t)).toEqual(TRIALS.cadeado.passos().map(s => s.t));
    expect(session.sceneOf(session.steps[0].lesson).sei).toEqual(TRIALS.cadeado.sei);
  });

  it("modo: erros ganha de revisão", () => {
    expect(modeOf({})).toBe("aula");
    expect(modeOf({ review: true })).toBe("revisao");
    expect(modeOf({ review: true, mistakes: ["p2"] })).toBe("erros");
    expect(modeOf({ mistakes: [] })).toBe("aula");
  });

  it("revisão e erros não têm história", () => {
    expect(lessonSession({ id: "dado", review: true })!.story).toEqual({});
    expect(lessonSession({ id: "dado", mistakes: ["p3"] })!.story).toEqual({});
  });

  it("primeira revisão: só as questões ainda não vistas, na ordem", () => {
    expect(reviewSteps(dado, 0).map(s => s.real)).toEqual(dado.revisao);
    expect(reviewSteps(dado, undefined).map(s => s.real)).toEqual(dado.revisao);
  });

  it("revisões seguintes: sorteia 3 entre as da revisão e as da aula", () => {
    const all = new Set([...dado.revisao, ...reals.map(s => s.real)]);
    let i = 0;
    const picked = reviewSteps(dado, 1, () => 1 - i++ / 100).map(s => s.real);
    expect(picked).toHaveLength(3);
    picked.forEach(real => expect(all.has(real!)).toBe(true));
    // o sorteio invertido pega as últimas
    expect(picked).toEqual([...all].reverse().slice(0, 3));
  });

  it("erros: cada um com a explicação antes, sem repetir a mesma, pulando o que não existe", () => {
    const question = numberedSteps(dado).filter(s => s.op && s.jeito === "pessoal");
    expect(question.length).toBeGreaterThan(0);
    const target = "p" + question[0].k;
    const steps = mistakeSteps(dado, [target, "nada", target]);
    expect(steps.map(s => !!(s.op || s.real))).toEqual([false, true, true]);
    expect(steps[0].jeito).toBe("pessoal");
    expect(steps[0].k).toBeLessThan(steps[1].k!);
    expect(mistakeSteps(dado, ["nada"])).toEqual([]);
  });

  it("erros numa questão real usa o conceito dela", () => {
    const real = reals.find(s => s.ref?.jeito)!;
    const steps = mistakeSteps(dado, [real.real!]);
    expect(steps.at(-1)!.real).toBe(findTarget(dado, real.real!)!.real);
    expect(steps[0].jeito).toBe(real.ref!.jeito);
  });
});
