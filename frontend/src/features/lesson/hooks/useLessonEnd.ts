/** O fim da sessão: avisa o servidor, escolhe a frase e diz qual tela mostrar. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { finishLesson, finishTraining, readLessons } from "../../../lib";
import type { Ending } from "../components/LessonEnd";
import { failedPhrase, nextLesson, PHRASES, TRIAL_PHRASE } from "../logic/finish";
import { score, type Run } from "../logic/run";
import type { Session } from "../logic/types";

export interface TrainingSummary {
  correct: number;
  total: number;
  cover: string;
}

export type SessionEnd = { kind: "end"; ending: Ending } | { kind: "trained"; summary: TrainingSummary };

export function useLessonEnd(session: Session, current: () => Run, onEnd: (end: SessionEnd) => void) {
  const [closing, setClosingState] = useState(false);
  // a referência vale já no segundo toque, antes de a tela redesenhar
  const busy = useRef(false);
  const setClosing = (value: boolean) => {
    busy.current = value;
    setClosingState(value);
  };
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => void (mounted.current = false);
  }, []);

  async function finish() {
    setClosing(true);
    const run = current();
    const { extras, helped } = run;
    const { total, correct, wrong } = score(run);
    const { lesson } = run.steps[Math.min(run.index, run.steps.length - 1)];
    const scene = session.sceneOf(lesson);
    if (session.mode === "treino") {
      void finishTraining();
      setClosing(false);
      return onEnd({ kind: "trained", summary: { correct, total, cover: scene.capa } });
    }
    let phrase: ReactNode = TRIAL_PHRASE;
    let failed = false;
    if (!session.trial) {
      try {
        const result = await finishLesson({ aula: lesson.id, modo: session.mode, erros: wrong });
        phrase = PHRASES[result.situacao](result, wrong || helped);
      } catch (error) {
        failed = true;
        phrase = failedPhrase((error as Error).message);
      }
    }
    if (!mounted.current) return;
    const next = nextLesson(lesson, readLessons());
    setClosing(false);
    onEnd({
      kind: "end",
      ending: { lesson, scene, mode: session.mode, correct, total, wrong, extras, phrase, failed, next },
    });
  }

  return { closing, isBusy: () => busy.current, finish };
}
