/** Porta de entrada do conteúdo: a lista final de aulas, já na ordem, e o que as telas precisam. */
import { lessons as dados } from "./dados/lessons";
import { stories as dadosStories } from "./dados/stories";
import { lessons as defesa } from "./defesa/lessons";
import { stories as defesaStories } from "./defesa/stories";
import { CAPA } from "./drawings/covers";
import { BASE_SCENES } from "./drawings/scenes";
import { orderLessons } from "./order";
import { lessons as portugues } from "./portugues/lessons";
import { stories as portuguesStories } from "./portugues/stories";
import { TREINO } from "./practice";
import { QUESTIONS } from "./questions.generated";
import { lessons as redes } from "./redes/lessons";
import { stories as redesStories } from "./redes/stories";
import { lessons as seguranca } from "./seguranca/lessons";
import { stories as segurancaStories } from "./seguranca/stories";
import { MATERIAS } from "./subjects";
import { TRIALS } from "./trial";
import type { Lesson, Question, Scene, Story, Subject, SubjectDir } from "./types";

export { ICONS } from "./drawings/icons";
export { PONTA, PONTAS } from "./drawings/board";
export { MODELS } from "./drawings/models";
export { PALAVRAS } from "./glossary";
export { EDITAL } from "./syllabus";
export { MATERIAS, TREINO, TRIALS };
export type * from "./types";

export const LESSONS_BY_SUBJECT: Record<SubjectDir, Lesson[]> = { portugues, dados, seguranca, redes, defesa };

export const LESSONS: Lesson[] = orderLessons(
  MATERIAS.flatMap(m => LESSONS_BY_SUBJECT[m.id]),
  MATERIAS,
);

/** Questões reais mais as frases escritas para o treino. */
export const ITEMS: Record<string, Question> = {
  ...QUESTIONS,
  ...Object.fromEntries(Object.entries(TREINO).map(([k, [i, g]]) => [k, { i, g, treino: true }])),
};

/** Desenhos por aula; a aula com `capa` própria troca a capa. */
export const SCENES: Record<string, Scene> = {
  ...BASE_SCENES,
  ...Object.fromEntries(LESSONS.filter(l => l.capa).map(l => [l.id, { ...BASE_SCENES[l.id], capa: CAPA(l.capa!) }])),
};

export const STORIES: Record<string, Story> = {
  ...portuguesStories,
  ...dadosStories,
  ...segurancaStories,
  ...redesStories,
  ...defesaStories,
};

export const lessonById = (id: string | null | undefined): Lesson | undefined => LESSONS.find(l => l.id === id);

export const subjectOf = (lesson: Lesson): Subject => MATERIAS.find(m => m.nome === lesson.chaves[0].split("|")[0])!;

/** A aula em teste: os passos e a capa de teste sobre a aula de mesmo id. */
export function trialById(id: string) {
  const trial = TRIALS[id],
    lesson = lessonById(id);
  if (!trial || !lesson) return undefined;
  return {
    lesson: { ...lesson, ...trial } as Lesson,
    scene: { ...SCENES[id], capa: CAPA(trial.capa), sei: trial.sei } as Scene,
    story: trial.historia,
  };
}
