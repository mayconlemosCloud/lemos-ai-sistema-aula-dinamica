import { describe, expect, it } from "vitest";
import type { TrainingQuestion } from "../../../client";
import { lessonById } from "../../../content";
import { numberedSteps } from "./queries";
import { trainingSession, trainingSteps } from "./training";

const dado = lessonById("dado")!;
const question = numberedSteps(dado).find(s => s.op && s.jeito)!;
const ask = (more: Partial<TrainingQuestion>): TrainingQuestion => ({
  aula: "dado",
  alvo: "p" + question.k,
  conceito: question.jeito!,
  grau: 2,
  uso: "aula",
  origem: "",
  texto: "",
  certa: "Certo",
  porque: "",
  explicar: false,
  ...more,
});

describe("passos do treino", () => {
  it("pergunta da aula vem com o degrau e, se pedido, a explicação antes", () => {
    const [only] = trainingSteps([ask({})]);
    expect(only).toMatchObject({ k: question.k, grade: 2 });
    const steps = trainingSteps([ask({ explicar: true })]);
    expect(steps).toHaveLength(2);
    expect(steps[0].jeito).toBe(question.jeito);
    expect(steps[0].op).toBeUndefined();
    expect(steps[0].grade).toBeUndefined();
  });

  it("frase escrita para o treino vem inteira do servidor, como texto puro", () => {
    const [step] = trainingSteps([
      ask({
        uso: "treino",
        alvo: "novo",
        texto: "<img src=x>",
        porque: "<b>porque</b>",
        certa: "Errado",
        origem: "UF",
      }),
    ]);
    expect(step).toMatchObject({
      real: "novo",
      plain: true,
      por: "<b>porque</b>",
      item: { i: "<img src=x>", g: "E", o: "UF", a: "" },
      ref: { jeito: question.jeito },
    });
  });

  it("descarta aula ou alvo que não existe", () => {
    expect(trainingSteps([ask({ aula: "nada" }), ask({ alvo: "p999", explicar: true })])).toEqual([]);
  });

  it("a sessão de treino não grava lugar nem tem história", () => {
    const session = trainingSession(trainingSteps([ask({})]));
    expect(session).toMatchObject({ mode: "treino", trial: false, saved: {}, story: {} });
    expect(session.sceneOf(dado).cor).toBe("dad");
  });
});
