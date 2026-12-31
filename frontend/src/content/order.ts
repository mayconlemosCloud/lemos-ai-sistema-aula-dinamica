import type { Lesson, Subject } from "./types";

/* A fila do dia mistura as matérias: as 16 primeiras ficam na ordem combinada;
   as outras se revezam, sem mudar a ordem dentro da matéria. */
export const FIRST_LESSONS =
  "acesso palavras dado rede pecas oauth oracoes principios injecao viagem umlogin camadas fator2 conectivos bases verbos".split(
    " ",
  );

export function orderLessons(lessons: Lesson[], subjects: Subject[], first = FIRST_LESSONS): Lesson[] {
  const subjectOf = (lesson: Lesson) => lesson.chaves[0].split("|")[0];
  const names = subjects.map(s => s.nome);
  const rest = lessons.filter(l => !first.includes(l.id));
  const total: Record<string, number> = {};
  const seen: Record<string, number> = {};
  for (const lesson of rest) total[subjectOf(lesson)] = (total[subjectOf(lesson)] || 0) + 1;
  const weight = new Map(
    rest.map(lesson => {
      const subject = subjectOf(lesson);
      seen[subject] = (seen[subject] || 0) + 1;
      return [lesson, (seen[subject] - 0.5) / total[subject]];
    }),
  );
  const head = first.map(id => lessons.find(l => l.id === id)).filter(l => l !== undefined);
  const tail = [...rest].sort(
    (x, y) => weight.get(x)! - weight.get(y)! || names.indexOf(subjectOf(x)) - names.indexOf(subjectOf(y)),
  );
  return [...head, ...tail];
}
