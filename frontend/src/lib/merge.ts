/** Junta o progresso do navegador com o do servidor. Parecido com merge_into, no back. */
import type { LessonProgress, LessonsProgress, SyllabusMarks } from "./local";

export interface Snapshot {
  lessons: LessonsProgress;
  syllabus: SyllabusMarks;
}

const ahead = (lesson: LessonProgress) => [lesson.feito ? 1 : 0, lesson.n || 0, lesson.p || 0];

function isAhead(one: LessonProgress, other: LessonProgress) {
  const a = ahead(one);
  const b = ahead(other);
  const first = a.findIndex((value, i) => value !== b[i]);
  return first >= 0 && a[first] > b[first];
}

/**
 * Fica o mais adiantado; no empate, o lado gravado por último. Se os dois já terminaram a aula, a revisão
 * (feito, rev, n) é a do servidor: só ele a conclui, e a daqui é cópia que pode ser de antes de um erro.
 */
function mergeLesson(local: LessonProgress, server: LessonProgress, localIsNewer: boolean): LessonProgress {
  const newer = localIsNewer ? local : server;
  if (local.feito && server.feito) return { ...newer, feito: server.feito, rev: server.rev, n: server.n };
  if (isAhead(local, server)) return local;
  return isAhead(server, local) ? server : newer;
}

/** Nenhuma aula se perde; no edital fica o nível maior. */
export function mergeProgress(local: Snapshot, server: Snapshot, localIsNewer: boolean): Snapshot {
  const lessons = { ...server.lessons };
  for (const [id, lesson] of Object.entries(local.lessons))
    lessons[id] = id in lessons ? mergeLesson(lesson, lessons[id], localIsNewer) : lesson;
  const syllabus = { ...server.syllabus };
  for (const [subject, level] of Object.entries(local.syllabus))
    syllabus[subject] = Math.max(level, syllabus[subject] || 0);
  return { lessons, syllabus };
}

export type Move = "same" | "receive" | "send" | "merge";

/** O que fazer na comparação, pelas três horas: a do servidor, a daqui e a do último acordo. */
export function decideMove(server: number, local: number, agreed: number | undefined): Move {
  if (server === local) return "same";
  if (agreed === undefined) {
    if (server > local) return "receive";
    return server ? "merge" : "send";
  }
  const serverChanged = server > agreed;
  if (serverChanged && local > agreed) return "merge";
  if (serverChanged) return "receive";
  return local > server ? "send" : "receive";
}
