/** As regras do que Hoje mostra, a partir do plano do servidor. Quem decide a ordem é ele. */
import type { Orientation, PlanOption } from "../../client";
import type { Lesson } from "../../content/types";
import type { PlanResult } from "../../lib";

export const ABOUT: Record<PlanOption["tipo"], string> = {
  revisar: "Revisão de hoje",
  erros: "Rever seus erros",
  continuar: "Continue de onde parou",
  nova: "Sua próxima aula",
};

export type Top =
  | { kind: "option"; option: PlanOption }
  | { kind: "error"; message: string }
  | { kind: "rest"; done: Lesson; next: PlanOption }
  /** o plano veio vazio: a tela mostra o próximo assunto do edital */
  | { kind: "none" };

/** No topo aparece uma coisa só: o conselho do professor ou a primeira do plano. */
export function topOfToday(plan: PlanResult, lessons: Lesson[], orientation?: Orientation): Top {
  if (orientation) return { kind: "option", option: orientation.opcao };
  if (plan.aviso) return { kind: "error", message: plan.aviso };
  const [option] = plan.opcoes;
  if (!option) return { kind: "none" };
  const done = lessons.find(lesson => lesson.id === plan.feita);
  if (option.tipo !== "nova" || !done) return { kind: "option", option };
  return { kind: "rest", done, next: option };
}

export const CAUSES: Partial<Record<Orientation["causa"], string>> = {
  nao_sabia: "Faltou conhecer o assunto.",
  confundiu: "Parece que duas ideias se misturaram.",
  pegadinha: "Parece ter sido o jeito da banca perguntar.",
};

export const canAsk = (plan: PlanResult) => plan.erros && plan.opcoes.length > 0;
export const showsProfessor = (plan: PlanResult) => canAsk(plan) || plan.treino > 0;

/** "Depois:": até duas opções além da que está no topo, sem as aulas novas. */
export const laterOptions = (plan: PlanResult, orientation?: Orientation) =>
  plan.opcoes
    .filter(o => o !== plan.opcoes[0] && o.tipo !== "nova" && o.aula !== orientation?.opcao.aula)
    .slice(0, 2);
