/** A tela do fim: a frase certa por situação, a próxima aula e as fontes. */
import type { ReactNode } from "react";
import type { Finished } from "../../../client";
import { ITEMS, LESSONS, type Lesson } from "../../../content";
import { localDay, type LessonsProgress } from "../../../lib";
import type { Mode } from "./types";

/** A decisão é do servidor; aqui fica só o jeito de contar. */
export const PHRASES: Record<Finished["situacao"], (result: Finished, pending: number) => ReactNode> = {
  estudou: r => (
    <>
      Marquei <b>Estudei</b> no seu edital. {String(r.estado.rev) > localDay() ? "Amanhã" : "Hoje"} tem 3 questões
      novas sobre isso. Se acertar todas, vira <b>Sei</b>.
    </>
  ),
  refez: () => "Você refez a aula. As suas revisões continuam no mesmo dia.",
  erros: (_, pending) =>
    pending
      ? "O que você errou, ou acertou com ajuda, continua na sua lista para outro dia."
      : "O que você acertou agora saiu da sua lista de erros. As revisões continuam no mesmo dia.",
  cedo: () => "Este treino foi antes do dia da revisão, então não muda as marcas do edital.",
  firmou: r => (
    <>
      Você acertou tudo em outro dia. Marquei <b>Sei</b> no seu edital. Volto a perguntar em {r.dias} dias.
    </>
  ),
  nao_firmou: () => (
    <>
      Ainda não firmou, e isso é normal. Fica como <b>Estudei</b>, e amanhã a gente tenta de novo.
    </>
  ),
};

export const TRIAL_PHRASE = "Esta é uma aula de teste: nada foi marcado no seu edital.";
export const failedPhrase = (message: string) => `Não consegui marcar esta aula. ${message}`;

export const endTitle = (mode: Mode) =>
  mode === "erros" ? "Erros revistos" : mode === "revisao" ? "Revisão feita" : "Aula concluída";

export const scoreLine = (correct: number, total: number, extras: number) =>
  `Acertou ${correct} de ${total} de primeira.` + (extras ? ` Reviu ${extras} no fim.` : "");

export const nextLesson = (current: Lesson, progress: LessonsProgress, lessons = LESSONS) =>
  lessons.find(l => l.depois === current.id && !progress[l.id]?.feito) ||
  lessons.find(l => !progress[l.id]?.feito);

export function sourcesNote(lesson: Lesson) {
  const written = [...lesson.passos().map(s => s.real), ...lesson.revisao].some(k => k && ITEMS[k]?.treino);
  const origin = written
    ? "As frases marcadas Treino foram escritas para esta aula, a partir das fontes acima: não achei questão " +
      "da banca sobre isso. As demais questões e gabaritos"
    : "Questões e gabaritos";
  return `${lesson.nota || ""} ${origin}: provas do Cebraspe. As explicações são deste treino, não da banca.`;
}
