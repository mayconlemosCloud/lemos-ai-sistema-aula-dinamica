/** Uma função por endereço do servidor. Só transporte: quem guarda no navegador é src/lib. */
import { request } from "./http";
import type * as T from "./types";

const post = <R>(url: string, body: unknown, keepalive?: boolean) =>
  request<R>(url, { method: "POST", body, keepalive });

export const api = {
  progress: () => request<T.Progress>("/api/progresso"),
  saveProgress: (progress: T.ProgressUpdate) =>
    request<T.Ok>("/api/progresso", { method: "PUT", body: progress, keepalive: true }),
  sendEvents: (eventos: T.AnswerEvent[]) => post<T.Ok>("/api/eventos", { eventos }, true),
  /** sem `aula`, é o fim de um treino e o servidor responde só {ok} */
  finish: (finish: T.Finish) => post<T.Finished | T.Ok>("/api/terminou", finish, true),
  plan: () => request<T.Plan>("/api/plano"),
  orientation: () => post<T.Orientation>("/api/orientacao", {}),
  talk: (message: T.TutorMessage) => post<T.TutorReply>("/api/conversa", message),
  rate: (rating: T.Rating) => post<T.Ok>("/api/avaliar", rating),
  training: (concept?: string | null) =>
    request<T.Training>("/api/treino" + (concept ? "?c=" + encodeURIComponent(concept) : "")),
  overview: () => request<T.Overview>("/api/como-estou"),
  disagree: (noteId: number) => post<T.Ok>(`/api/anotacao/${noteId}/discordo`, {}),
};
