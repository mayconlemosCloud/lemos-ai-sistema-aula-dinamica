/** Guarda as conversas da aula e fala com o servidor. A tela só lê o estado. */
import { api, type TutorMessage, type TutorReply } from "../../client";
import { flushAnswers } from "../../lib";
import { canSend, createConversation, failed, opened, rated, received, sending } from "./conversation";
import type { Conversation } from "./conversation";

export interface TalkStyle {
  about: string;
  opening?: string;
  ask?: string;
  quick: string[];
  leave: string;
}

export interface Talk {
  readonly hint: number;
}

export interface Active {
  talk: ConversationTalk;
  style: TalkStyle;
  onLeave: () => void;
  /** o professor encerrou: resta sair */
  done: boolean;
  /** onde pôr o foco depois de uma resposta */
  focus?: { on: "leave" | "input"; turn: number };
}

export interface TutorState {
  active: Active | null;
  version: number;
}

export class ConversationTalk implements Talk {
  data: Conversation;
  constructor(data: Conversation) {
    this.data = data;
  }
  get hint() {
    return this.data.hint;
  }
}

export interface TutorServer {
  talk: (message: TutorMessage) => Promise<TutorReply>;
  rate: (rating: { chamada: number; ajudou: boolean }) => Promise<unknown>;
  /** as respostas vão antes, para o professor saber do erro */
  flush: () => Promise<unknown>;
}

const SERVER: TutorServer = { talk: api.talk, rate: api.rate, flush: flushAnswers };

export function createTutorController(server: TutorServer = SERVER) {
  let state: TutorState = { active: null, version: 0 };
  let turn = 0;
  const listeners = new Set<() => void>();
  const publish = (active = state.active) => {
    state = { active, version: state.version + 1 };
    listeners.forEach(listener => listener());
  };

  async function send(talk: ConversationTalk, text: string) {
    if (!canSend(talk.data, text)) return;
    talk.data = sending(talk.data, text);
    publish();
    const here = () => state.active?.talk === talk;
    let reply: TutorReply;
    try {
      await server.flush();
      const { question, moment, number, answerId } = talk.data;
      reply = await server.talk({
        pergunta: question,
        momento: moment,
        texto: text,
        conversa: number,
        resposta: answerId,
      });
    } catch (error) {
      talk.data = failed(talk.data, text, (error as Error).message);
      return publish();
    }
    talk.data = received(talk.data, reply, here());
    if (!here()) return publish();
    const on = reply.acabou ? "leave" : "input";
    publish({ ...state.active!, done: reply.acabou, focus: { on, turn: ++turn } });
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    snapshot: () => state,
    createTalk: (info: Parameters<typeof createConversation>[0]) => new ConversationTalk(createConversation(info)),
    open(talk: Talk, style: TalkStyle, onLeave: () => void) {
      if (!(talk instanceof ConversationTalk)) throw new Error("conversa criada por outro professor");
      const conversation = talk;
      const first = !conversation.data.started;
      conversation.data = opened(conversation.data, style.opening);
      publish({ talk: conversation, style, onLeave, done: false });
      if (first && style.ask) void send(conversation, style.ask);
    },
    close() {
      if (state.active) publish(null);
    },
    /** `closeBox` fecha a janela antes: enquanto ela está aberta, o resto da tela não aceita foco */
    leave(closeBox?: () => void) {
      const active = state.active;
      closeBox?.();
      publish(null);
      active?.onLeave();
    },
    send(text: string) {
      if (state.active) void send(state.active.talk, text);
    },
    rate(call: number, helped: boolean) {
      const talk = state.active?.talk;
      if (!talk) return;
      void server.rate({ chamada: call, ajudou: helped }).catch(() => {});
      talk.data = rated(talk.data, call);
      publish();
    },
  };
}

export type TutorController = ReturnType<typeof createTutorController>;
