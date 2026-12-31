/**
 * O conselho do professor fica fora da tela: trocar de tela não perde o que ele disse (nem o pedido no ar).
 * Qualquer mudança no progresso o torna velho.
 */
import { useSyncExternalStore } from "react";
import { api, type Orientation } from "../../client";
import { updatedAt } from "../../lib";

export interface Advice {
  status: "idle" | "thinking" | "failed";
  orientation?: Orientation;
  message?: string;
  /** hora do progresso a que o conselho responde */
  stamp?: number;
}

const IDLE: Advice = { status: "idle" };
let advice = IDLE;
const listeners = new Set<() => void>();

function set(next: Advice) {
  advice = next;
  listeners.forEach(listener => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const useAdvice = () => useSyncExternalStore(subscribe, () => advice);

/** Só quando o aluno toca no botão: é a única chamada de IA desta tela. */
export async function askProfessor() {
  set({ status: "thinking" });
  try {
    const orientation = await api.orientation();
    set({ status: "idle", orientation, stamp: updatedAt() });
  } catch (error) {
    set({ status: "failed", message: (error as Error).message });
  }
}

export function forgetOldAdvice() {
  if (advice.status === "failed" || (advice.orientation && advice.stamp !== updatedAt())) set(IDLE);
}
export const resetAdvice = () => set(IDLE);
