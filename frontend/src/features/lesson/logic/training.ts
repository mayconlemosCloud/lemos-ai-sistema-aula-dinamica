/** Transforma as questões que o servidor escolheu em passos, com a explicação antes quando pedida. */
import type { TrainingQuestion } from "../../../client";
import { lessonById, SCENES } from "../../../content";
import { findExplanation, findTarget, withItem } from "./queries";
import type { RunStep, Session } from "./types";

export function trainingSteps(questions: TrainingQuestion[]): RunStep[] {
  return questions.flatMap(q => {
    const lesson = lessonById(q.aula);
    if (!lesson) return [];
    // frase escrita para o treino vem inteira do servidor: é texto puro, nunca marcação
    const step: RunStep | undefined =
      q.uso === "treino"
        ? withItem({
            real: q.alvo,
            por: q.porque,
            lesson,
            plain: true,
            item: { o: q.origem, a: "", i: q.texto, g: q.certa === "Certo" ? "C" : "E" },
            ref: { jeito: q.conceito },
          })
        : findTarget(lesson, q.alvo);
    if (!step) return [];
    const before = q.explicar ? findExplanation(lesson, q.conceito) : undefined;
    const graded = { ...step, grade: q.grau };
    return before ? [before, graded] : [graded];
  });
}

export const trainingSession = (steps: RunStep[]): Session => ({
  mode: "treino",
  trial: false,
  steps,
  saved: {},
  story: {},
  sceneOf: lesson => SCENES[lesson.id],
});
