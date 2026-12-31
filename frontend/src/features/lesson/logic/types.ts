import type { Lesson, Question, RealRef, Scene, Step, Story } from "../../../content";
import type { LessonProgress } from "../../../lib";

export type Mode = "aula" | "revisao" | "erros" | "treino";

/** Um passo na fila desta sessão. */
export interface RunStep extends Step {
  /** número do passo na aula, para achar o desenho; não há em questão que vem só da revisão ou do treino */
  k?: number;
  lesson: Lesson;
  /** a questão real */
  item?: Question;
  /** enunciado e explicação vieram do servidor: mostrar como texto puro */
  plain?: boolean;
  /** conceito e palavras pontilhadas da questão */
  ref?: RealRef;
  /** degrau do treino */
  grade?: number;
  /** errada que volta no fim */
  repeat?: boolean;
}

export interface Session {
  mode: Mode;
  /** aula em teste: nada é gravado nem enviado */
  trial: boolean;
  steps: RunStep[];
  /** o que estava guardado desta aula ao abrir */
  saved: LessonProgress;
  story: Story;
  sceneOf: (lesson: Lesson) => Scene;
}
