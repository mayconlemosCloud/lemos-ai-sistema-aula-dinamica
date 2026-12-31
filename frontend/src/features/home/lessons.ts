/** Situação de cada aula e a fila "uma por dia". */
import type { Lesson } from "../../content/types";
import type { LessonsProgress, SyllabusMarks } from "../../lib";
import { dayName } from "./exam";

export interface Progress {
  lessons: LessonsProgress;
  marks: SyllabusMarks;
}

/** Ainda não estudou: nem fez a aula, nem marcou no edital tudo o que ela cobre. */
export const notStudied = (lesson: Lesson, { lessons, marks }: Progress) =>
  !lessons[lesson.id]?.feito && !lesson.chaves.every(key => marks[key]);

export const subjectName = (lesson: Lesson) => lesson.chaves[0].split("|")[0];

const DONE = "✓ feita: pode refazer";

export function lessonStatus(lesson: Lesson, all: Lesson[], progress: Progress) {
  const mine = progress.lessons[lesson.id];
  if (mine?.p && !mine.feito) return { text: "parou no meio: continue", done: false };
  if (!notStudied(lesson, progress)) return { text: DONE, done: true };
  const before = all.find(other => other.id === lesson.depois);
  if (before && notStudied(before, progress)) return { text: `melhor depois de “${before.nome}”`, done: false };
  return { text: "comece quando quiser", done: false };
}

const SIZE = 7;

/**
 * Sete aulas da fila, começando na anterior à próxima. `day` é quando cabe cada uma, a partir de hoje
 * (ou de amanhã, se a de hoje já foi); null = já feita.
 */
export function weekQueue(all: Lesson[], progress: Progress, today: string, now = new Date()) {
  const next = all.findIndex(lesson => notStudied(lesson, progress));
  const start = Math.max(0, Math.min(next < 0 ? all.length : next - 1, all.length - SIZE));
  let offset = all.some(lesson => progress.lessons[lesson.id]?.feito === today) ? 1 : 0;
  const days = new Map(
    all.filter(lesson => notStudied(lesson, progress)).map(lesson => [lesson, dayName(offset++, now)]),
  );
  return all.slice(start, start + SIZE).map(lesson => ({ lesson, day: days.get(lesson) ?? null }));
}
