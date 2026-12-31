/** Pede ao servidor as questões do treino, já com as respostas de hoje entregues. */
import { useEffect, useState } from "react";
import { api, type TrainingQuestion } from "../../client";
import { flushAnswers } from "../../lib";

export const NOTHING_LEFT =
  "Você já acertou hoje tudo o que dá para treinar aqui. Volte amanhã, ou faça uma aula nova.";

export type TrainingLoad =
  | { status: "loading" }
  | { status: "ready"; questions: TrainingQuestion[] }
  | { status: "failed"; message: string };

export function useTrainingQuestions(concept: string | null) {
  const [load, setLoad] = useState<TrainingLoad>({ status: "loading" });
  useEffect(() => {
    let current = true;
    void (async () => {
      let result: TrainingLoad;
      try {
        await flushAnswers();
        result = { status: "ready", questions: (await api.training(concept)).questoes };
      } catch (error) {
        result = { status: "failed", message: (error as Error).message };
      }
      if (current) setLoad(result);
    })();
    return () => void (current = false);
  }, [concept]);
  return load;
}
