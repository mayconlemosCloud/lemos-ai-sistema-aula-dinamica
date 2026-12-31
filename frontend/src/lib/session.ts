/** Os pedidos que dependem de o servidor já ter o que está no navegador. */
import { api, SERVER_DOWN, type Finish, type Finished, type Plan } from "../client";
import { comparisonPending } from "./push";
import { flushAnswers } from "./queue";
import { setAgreedAt } from "./local";
import { KEYS, pendingPush, pushProgress, readLessons, readSyllabus } from "./store";

export type PlanResult = Plan & { aviso?: string };

/** Nunca falha: sem servidor, devolve um plano vazio com o `aviso`. */
export async function loadPlan(): Promise<PlanResult> {
  // com a comparação da abertura por fazer, o plano é a primeira chance de refazê-la
  await (comparisonPending() ? pushProgress() : pendingPush());
  await flushAnswers();
  return api
    .plan()
    .catch((error: Error) => ({ opcoes: [], erros: false, treino: 0, feita: null, aviso: error.message }));
}

/** Fim de aula, revisão ou erros: o servidor marca a revisão e o edital. Falha se ele não responder. */
export async function finishLesson(finish: Finish & { aula: string }) {
  if (!(await pushProgress())) throw new Error(SERVER_DOWN);
  await flushAnswers();
  const result = (await api.finish(finish)) as Finished;
  const lessons = { ...readLessons(), [finish.aula]: result.estado };
  localStorage.setItem(KEYS.lessons, JSON.stringify(lessons));
  localStorage.setItem(KEYS.syllabus, JSON.stringify({ ...readSyllabus(), ...result.edital }));
  localStorage.setItem(KEYS.updatedAt, String(result.quando));
  setAgreedAt(result.quando);
  return result;
}

/** Fim de um treino: só avisa. */
export async function finishTraining() {
  await flushAnswers();
  await api.finish({}).catch(() => {});
}
