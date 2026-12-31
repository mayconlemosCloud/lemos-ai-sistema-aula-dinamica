/** Que passos entram em cada jeito de abrir uma aula. */
import { lessonById, SCENES, STORIES, trialById, type Lesson } from "../../../content";
import type { LessonProgress } from "../../../lib";
import { findExplanation, findTarget, numberedSteps, withItem } from "./queries";
import type { Mode, RunStep, Session } from "./types";

export interface LessonRequest {
  id: string;
  review?: boolean;
  mistakes?: string[];
  trial?: boolean;
}

/** Só o que ele errou, cada um com a explicação antes (sem repetir a mesma). */
export function mistakeSteps(lesson: Lesson, targets: string[]): RunStep[] {
  const shown = new Set<number>();
  return targets.flatMap(target => {
    const step = findTarget(lesson, target);
    if (!step) return [];
    const before = findExplanation(lesson, step.ref?.jeito || step.jeito, step.k);
    if (!before || shown.has(before.k!)) return [step];
    shown.add(before.k!);
    return [before, step];
  });
}

/** Primeira revisão: só questões que ele ainda não viu; depois, sorteia 3 entre todas. */
export function reviewSteps(lesson: Lesson, timesReviewed: number | undefined, random = Math.random): RunStep[] {
  const fresh = lesson.revisao.map(real => withItem({ real, por: lesson.porques?.[real], lesson }));
  if (!timesReviewed) return fresh;
  const seen = new Map(numberedSteps(lesson).filter(s => s.real).map(s => [s.real, s]));
  return [...fresh, ...seen.values()]
    .map(step => [random(), step] as const)
    .sort((a, b) => a[0] - b[0])
    .slice(0, 3)
    .map(([, step]) => step);
}

export function modeOf({ review, mistakes }: Pick<LessonRequest, "review" | "mistakes">): Mode {
  if (mistakes?.length) return "erros";
  return review ? "revisao" : "aula";
}

/** undefined: a aula não existe. */
export function lessonSession(request: LessonRequest, progress: LessonProgress = {}, random = Math.random) {
  const trial = request.trial ? trialById(request.id) : undefined;
  const lesson = request.trial ? trial?.lesson : lessonById(request.id);
  if (!lesson) return undefined;
  const mode = modeOf(request);
  const saved = trial ? {} : progress;
  const steps =
    mode === "erros"
      ? mistakeSteps(lesson, request.mistakes!)
      : mode === "revisao"
        ? reviewSteps(lesson, saved.n, random)
        : numberedSteps(lesson);
  const session: Session = {
    mode,
    trial: !!trial,
    steps,
    saved,
    story: trial ? trial.story() : mode === "aula" ? (STORIES[lesson.id] ?? {}) : {},
    sceneOf: l => (trial ? trial.scene : SCENES[l.id]),
  };
  return session;
}
