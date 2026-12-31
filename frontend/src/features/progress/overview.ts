/** As frases de Como estou. A conta é do servidor. */
import type { Overview } from "../../client";

export const GROUPS = [
  ["voltar", "Precisa voltar", "Você errou na última vez que viu."],
  ["melhorando", "Melhorando", "Acertou. Falta acertar em outro dia, sem ajuda."],
  ["firmou", "Firmou", "Acertou em dois dias diferentes, sem ajuda."],
] as const;

/** AAAA-MM-DD -> DD/MM */
export const dayMonth = (day: string) => `${day.slice(8)}/${day.slice(5, 7)}`;

export function rhythm({ respostas, dias }: Pick<Overview, "respostas" | "dias">) {
  if (respostas) return `Você estudou em ${dias} ${dias === 1 ? "dia" : "dias"} dos últimos 7.`;
  return (
    "Ainda não tenho respostas suas para mostrar. Elas aparecem aqui assim que você responder perguntas " +
    "nas aulas ou no treino."
  );
}
