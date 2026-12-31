/** O andamento e o que ele grava: cada resposta na fila e, na aula normal, o lugar onde parou. */
import { useRef, useState } from "react";
import { readLessons, recordAnswer, saveLesson, type LessonProgress, type NewAnswer } from "../../../lib";
import { targetOf } from "../logic/queries";
import { answerStep, isFirstTry, nextStep, previousStep, startRun, type Run } from "../logic/run";
import type { RunStep, Session } from "../logic/types";

export function useLessonRun(session: Session) {
  const saves = session.mode === "aula" && !session.trial;
  const [run, setRun] = useState(() => startRun(session.steps, session.mode === "aula" ? session.saved : {}));
  const latest = useRef(run);
  const saved = useRef<LessonProgress>({ ...session.saved });

  const update = (next: Run) => {
    latest.current = next;
    setRun(next);
    return next;
  };

  /** Outra aba pode ter andado: antes de salvar, relê e não desfaz o que ela marcou. */
  function persist(current: Run) {
    if (!saves) return;
    const id = session.steps[0].lesson.id;
    const stored = readLessons()[id];
    if (stored?.feito) Object.assign(saved.current, { feito: stored.feito, rev: stored.rev, n: stored.n });
    saved.current = { ...saved.current, r: current.notes };
    saveLesson(id, saved.current);
  }

  function record(step: RunStep, tipo: NewAnswer["tipo"], more: Partial<NewAnswer>) {
    if (session.trial) return undefined;
    return recordAnswer({ aula: step.lesson.id, tipo, alvo: targetOf(step), modo: session.mode, ...more });
  }

  return {
    run,
    current: () => latest.current,
    record,
    /** Devolve o id da resposta gravada. */
    answer(correct: boolean, chosen: string | null, hint: number) {
      const before = latest.current;
      const step = before.steps[before.index];
      const id = record(step, "resposta", {
        certo: correct,
        dica: hint,
        repete: !isFirstTry(before),
        escolhida: chosen,
      });
      const after = answerStep(before, correct, hint > 0);
      if (after !== before) persist(update(after));
      return id;
    },
    next() {
      const after = update(nextStep(latest.current));
      if (after.index < after.base) {
        saved.current.p = after.index;
        persist(after);
      }
      return after;
    },
    back: () => update(previousStep(latest.current)),
  };
}
