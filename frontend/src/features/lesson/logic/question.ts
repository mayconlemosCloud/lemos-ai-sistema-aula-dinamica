/** A pergunta de um passo: opções, a certa e o que se diz dela. */
import { findExplanation, stripTags, targetOf } from "./queries";
import type { RunStep } from "./types";

export const optionsOf = (step: RunStep) =>
  step.item
    ? { options: ["Certo", "Errado"], right: step.item.g === "C" ? 0 : 1 }
    : { options: step.op!, right: step.ok! };

/** choice -1 é o "Não sei ainda" */
export const chosenText = (step: RunStep, choice: number) =>
  choice < 0 ? null : stripTags(optionsOf(step).options[choice]);

export const conceptOf = (step: RunStep) => (step.real ? step.ref?.jeito : step.jeito);

/** como o servidor e a conversa chamam esta pergunta */
export const questionKey = (step: RunStep) => `${step.lesson.id}:${targetOf(step)}`;

export function questionText(step: RunStep) {
  if (!step.item) return stripTags(`${step.t} ${step.txt}`);
  return step.plain ? step.item.i : stripTags(step.item.i);
}

/** A explicação que dá para rever na pergunta: a do mesmo assunto ou, na aula, a última antes dela. */
export function explanationBehind(step: RunStep) {
  const concept = conceptOf(step);
  if (!concept) return undefined;
  const before = step.real ? 99 : step.k!;
  return (
    findExplanation(step.lesson, concept, before) ||
    (step.real ? undefined : findExplanation(step.lesson, undefined, before))
  );
}

export function talkOpening(chosen: string | null) {
  return {
    opening: chosen
      ? `Você marcou “${chosen}”. O que fez você pensar assim?`
      : "O que ficou confuso para você?",
    quick: chosen
      ? ["Chutei", "Não entendi a frase", "Achei que era a mesma coisa"]
      : ["Não entendi a frase", "Nunca vi isso", "Esqueci"],
    leave: "Ver a explicação",
  };
}

export const HINT_REQUEST = {
  ask: "Quero uma pista.",
  quick: ["Outra pista", "Não entendi"],
  leave: "Responder agora",
};
