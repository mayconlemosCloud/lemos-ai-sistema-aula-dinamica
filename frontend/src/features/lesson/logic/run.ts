/** O andamento da sessão: onde está, o que acertou de primeira e o que volta no fim. Funções puras. */
import type { RunStep } from "./types";

export interface Run {
  steps: RunStep[];
  /** quantos passos havia antes das repetições */
  base: number;
  index: number;
  /** passo (posição) -> acertou de primeira? */
  notes: Record<number, boolean>;
  extras: number;
  /** certas com ajuda */
  helped: number;
}

/** Parou numa pergunta: volta para a explicação dela, que já pode ter esquecido. */
export function resumeIndex(steps: RunStep[], stopped: number | undefined) {
  if (!stopped || stopped <= 0 || stopped >= steps.length) return 0;
  let index = stopped;
  if (steps[index].op) while (index > 1 && !steps[index - 1].op && !steps[index - 1].real) index--;
  return index;
}

const repeatOf = (step: RunStep): RunStep => ({ ...step, repeat: true });

export function startRun(steps: RunStep[], saved: { p?: number; r?: Record<string, boolean> } = {}): Run {
  const notes: Record<number, boolean> = { ...saved.r };
  const again = Object.keys(notes)
    .map(Number)
    .filter(k => !notes[k] && steps[k])
    .map(k => repeatOf(steps[k]));
  return {
    steps: [...steps, ...again],
    base: steps.length,
    index: resumeIndex(steps, saved.p),
    notes,
    extras: again.length,
    helped: 0,
  };
}

export const isFirstTry = (run: Run) => !run.steps[run.index].repeat && !(run.index in run.notes);

/** Só a primeira resposta conta; a errada volta uma vez no fim. */
export function answerStep(run: Run, correct: boolean, helped: boolean): Run {
  if (!isFirstTry(run)) return run;
  return {
    ...run,
    notes: { ...run.notes, [run.index]: correct },
    steps: correct ? run.steps : [...run.steps, repeatOf(run.steps[run.index])],
    extras: run.extras + (correct ? 0 : 1),
    helped: run.helped + (correct && helped ? 1 : 0),
  };
}

export const nextStep = (run: Run): Run => ({ ...run, index: run.index + 1 });
export const previousStep = (run: Run): Run => ({ ...run, index: Math.max(0, run.index - 1) });
export const isOver = (run: Run) => run.index >= run.steps.length;

export function score(run: Run) {
  const all = Object.values(run.notes);
  const correct = all.filter(Boolean).length;
  return { total: all.length, correct, wrong: all.length - correct };
}
