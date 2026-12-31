/** Perguntas sobre o conteúdo de uma aula: achar passos, explicações e palavras. */
import { ITEMS, type Lesson } from "../../../content";
import type { RunStep } from "./types";

export const numberedSteps = (lesson: Lesson): RunStep[] =>
  lesson.passos().map((step, k) => withItem({ ...step, k, lesson }));

export function withItem(step: RunStep): RunStep {
  if (!step.real) return step;
  return { ...step, item: step.item ?? ITEMS[step.real], ref: step.ref ?? step.lesson.reais?.[step.real] ?? step };
}

/** "p3" é o passo 3; outra chave é uma questão real, da aula ou só da revisão. */
export function findTarget(lesson: Lesson, target: string): RunStep | undefined {
  const step = numberedSteps(lesson).find(s => (s.real ? s.real === target : s.op && "p" + s.k === target));
  if (step) return step;
  if (!lesson.revisao.includes(target)) return undefined;
  return withItem({ real: target, por: lesson.porques?.[target], lesson });
}

/** A última explicação (antes do passo `before`) com aquele conceito; sem conceito, a última de qualquer um. */
export function findExplanation(lesson: Lesson, concept?: string, before = 99) {
  return numberedSteps(lesson)
    .filter(s => s.jeito && !s.op && s.k! < before && (!concept || s.jeito === concept))
    .pop();
}

export const targetOf = (step: RunStep) => step.real || "p" + step.k;

export const stripTags = (html: string) => html.replace(/<[^>]*>/g, "");

/** Palavra pontilhada: a primeira vez que aparece no texto. O texto da prova não muda. */
export const markWords = (html: string, words?: string[]) =>
  (words || []).reduce(
    (text, word) =>
      text.includes(word)
        ? text.replace(word, `<button class="dica" data-d="${word}" aria-haspopup="dialog">${word}</button>`)
        : text,
    html,
  );
