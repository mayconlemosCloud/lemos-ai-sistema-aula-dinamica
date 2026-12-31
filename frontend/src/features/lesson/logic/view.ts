/** O que aparece em cada passo: história antes, quadro da frase, último quadro, cabeçalho. */
import type { Frame, Story } from "../../../content";
import type { RunStep } from "./types";

export function storyBefore(story: Story, step: RunStep): Frame[] | undefined {
  return step.k === undefined ? undefined : story.antes?.[step.k];
}

export function storyAfter(story: Story, step: RunStep): Frame[] | undefined {
  return step.real || step.k === undefined ? undefined : story.depois?.[step.k];
}

/** A história roda sozinha uma vez, antes do passo; nunca na repetição. */
export const playsStory = (story: Story, step: RunStep, seen: ReadonlySet<number>) =>
  !!storyBefore(story, step) && !step.repeat && !seen.has(step.k!);

/** Pergunta sobre frase mostra a frase marcada, não o último quadro. */
export function stageKind(story: Story, step: RunStep): "sentence" | "film" | "drawing" {
  if (!storyBefore(story, step) || !step.op) return "drawing";
  return step.d?.[0] === "frases" ? "sentence" : "film";
}

export const degreeLabel = (step: RunStep) => (step.grade ? `Degrau ${step.grade} de 4 · ` : "");

/** O selo acima da pergunta; "" quando não há. */
export function stepLabel(step: RunStep) {
  if (step.repeat) return "De novo, para fixar";
  const item = step.item;
  if (step.real && item) {
    const origin = item.treino ? "Treino · escrita a partir da fonte" : `Questão real · ${item.o} ${item.a}`;
    return degreeLabel(step) + origin;
  }
  return step.grade ? degreeLabel(step) + step.lesson.nome : "";
}
