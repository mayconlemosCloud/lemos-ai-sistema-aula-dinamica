/** Fila de respostas: nada se perde se o servidor estiver fora; sai da fila só o que ele confirmou. */
import { api, type AnswerEvent } from "../client";
import { localDay } from "./date";

export const QUEUE_KEY = "anpd-fila";
const BATCH = 100;

export type NewAnswer = Pick<AnswerEvent, "aula" | "tipo"> &
  Partial<Omit<AnswerEvent, "id" | "dia" | "quando" | "aula" | "tipo">>;

export function queuedAnswers(): AnswerEvent[] {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY)!) || [];
  } catch {
    return [];
  }
}

export async function flushAnswers() {
  const batch = queuedAnswers().slice(0, BATCH);
  if (!batch.length) return;
  try {
    await api.sendEvents(batch);
  } catch {
    return;
  }
  const sent = new Set(batch.map(e => e.id));
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queuedAnswers().filter(e => !sent.has(e.id))));
}

/** Põe a resposta na fila e tenta enviar. Devolve o id, ou undefined se o navegador não guardou. */
export function recordAnswer(answer: NewAnswer) {
  const id = Date.now() + "-" + Math.random().toString(36).slice(2, 10);
  const event = { id, dia: localDay(), quando: Date.now(), ...answer } as AnswerEvent;
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify([...queuedAnswers(), event]));
  } catch {
    return;
  }
  void flushAnswers();
  return id;
}
