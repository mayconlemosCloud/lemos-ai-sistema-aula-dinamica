/*
 * Uma conversa com o professor, como dados. A resposta que chega tarde entra na conversa certa, aberta ou não.
 * Pista só conta como ajuda depois de vista.
 */
import type { TutorReply } from "../../client";

export const THINKING = "Pensando… leva uns 10 segundos.";
export const FOLLOW_UP = ["Outra pista", "Não entendi"];

export interface Line {
  id: number;
  from: "meu" | "dele" | "falha";
  text: string;
  label?: string;
  /** chamada da IA, para "Ajudou / Não ajudou" */
  call?: number;
  rated?: boolean;
}

export interface Conversation {
  question: string;
  moment: "antes" | "depois";
  answerId?: string;
  /** número no servidor */
  number?: number;
  /** maior pista vista */
  hint: number;
  /** pista que chegou, vista ou não */
  arrived: number;
  thinking: boolean;
  /** o que não foi enviado, para tentar de novo */
  draft: string;
  lines: Line[];
  started: boolean;
}

export const createConversation = (info: Pick<Conversation, "question" | "moment" | "answerId">): Conversation => ({
  ...info,
  hint: 0,
  arrived: 0,
  thinking: false,
  draft: "",
  lines: [],
  started: false,
});

const lineId = (c: Conversation) => (c.lines.at(-1)?.id ?? 0) + 1;
const addLine = (c: Conversation, line: Omit<Line, "id">): Conversation => ({
  ...c,
  lines: [...c.lines, { id: lineId(c), ...line }],
});

export const canSend = (c: Conversation, text: string) => !!text.trim() && !c.thinking;

export const sending = (c: Conversation, text: string): Conversation => ({
  ...addLine({ ...c, lines: c.lines.filter(l => l.from !== "falha") }, { from: "meu", text }),
  thinking: true,
  draft: "",
});

/** Falhou: a fala sai e volta para o campo, com o motivo. */
export function failed(c: Conversation, text: string, message: string): Conversation {
  const mine = c.lines.findLastIndex(l => l.from === "meu");
  return addLine(
    { ...c, lines: c.lines.filter((_, i) => i !== mine), thinking: false, draft: text },
    { from: "falha", text: message },
  );
}

/** `visible`: o aluno está olhando esta conversa. */
export function received(c: Conversation, reply: TutorReply, visible: boolean): Conversation {
  const label = reply.entendeu ? "Você entendeu" : `Pista ${reply.dica} de 5`;
  return addLine(
    {
      ...c,
      thinking: false,
      number: reply.conversa,
      arrived: reply.dica,
      hint: visible ? reply.dica : c.hint,
    },
    { from: "dele", text: reply.mensagem, label, call: reply.chamada },
  );
}

/** Ao abrir: o que chegou passa a ter sido visto. Na primeira vez, entra a fala de abertura. */
export function opened(c: Conversation, opening?: string): Conversation {
  const seen = { ...c, hint: c.arrived || c.hint, started: true };
  return !c.started && opening ? addLine(seen, { from: "dele", text: opening }) : seen;
}

export const rated = (c: Conversation, call: number): Conversation => ({
  ...c,
  lines: c.lines.map(l => (l.call === call ? { ...l, rated: true } : l)),
});

export const quickReplies = (c: Conversation, initial: string[]) => (c.number ? FOLLOW_UP : initial);
