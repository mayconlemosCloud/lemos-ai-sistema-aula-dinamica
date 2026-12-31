/** O envio do progresso. Enquanto a comparação da abertura não der certo, nada é enviado sem refazê-la. */
import { api, ServerError } from "../client";
import { agreedAt, readLessons, readSyllabus, sentAt, setAgreedAt, setSentAt, updatedAt, writeSnapshot } from "./local";
import { decideMove, mergeProgress } from "./merge";

export type SyncResult = "same" | "received" | "sent" | "merged" | "offline";

let required = false;
let whenAgreed: (() => void) | undefined;
let comparing: Promise<SyncResult> | undefined;
let lastPush = Promise.resolve(false);

async function put() {
  const quando = updatedAt();
  const before = sentAt();
  setSentAt(quando);
  try {
    await api.saveProgress({ aulas: readLessons(), edital: readSyllabus(), quando, base: agreedAt() ?? null });
  } catch (error) {
    // outro navegador andou desde a última conversa: só envia de novo depois de juntar os dois lados
    if (error instanceof ServerError && error.status === 409) {
      required = true;
      setSentAt(before ?? 0); // recusado não foi gravado: o que pode estar no banco é o envio de antes
    }
    return false;
  }
  // respostas fora de ordem não podem voltar o acordo no tempo
  setAgreedAt(Math.max(agreedAt() ?? 0, quando));
  return true;
}

function agree() {
  if (!required) return;
  required = false;
  whenAgreed?.();
}

async function compareOnce(): Promise<SyncResult> {
  let server;
  try {
    server = await api.progress();
    if (typeof server?.quando !== "number") return "offline";
  } catch {
    return "offline";
  }
  // daqui para o envio nada espera: o que o aluno gravou durante a consulta entra na conta
  const local = updatedAt();
  // o banco está exatamente como este navegador enviou: a resposta se perdeu, mas é o nosso envio
  const agreed = server.quando && server.quando === sentAt() ? server.quando : agreedAt();
  const move = decideMove(server.quando, local, agreed);
  if (move === "receive") {
    try {
      writeSnapshot(server.aulas, server.edital, server.quando);
    } catch {
      return "received"; // navegador que não guarda: a tela avisa, e o envio continua travado
    }
  }
  if (move === "merge") {
    const merged = mergeProgress(
      { lessons: readLessons(), syllabus: readSyllabus() },
      { lessons: server.aulas, syllabus: server.edital },
      local > server.quando,
    );
    try {
      writeSnapshot(merged.lessons, merged.syllabus, Math.max(Date.now(), server.quando + 1, local + 1));
    } catch {
      return "offline";
    }
  }
  setAgreedAt(server.quando);
  if ((move === "send" || move === "merge") && !(await put())) return "offline";
  agree();
  return ({ same: "same", receive: "received", send: "sent", merge: "merged" } as const)[move];
}

/** Uma comparação por vez: quem chegar no meio espera a mesma. */
export function compare() {
  comparing ??= compareOnce().finally(() => {
    comparing = undefined;
  });
  return comparing;
}

/** Trava os envios até uma comparação dar certo; `then` roda uma vez, quando der. */
export function requireComparison(then: () => void) {
  required = true;
  whenAgreed = then;
}
export const comparisonPending = () => required;

async function compareAndPush() {
  await compare();
  if (required) return false;
  return updatedAt() > (agreedAt() ?? 0) ? put() : true;
}

async function push() {
  if (!required && (await put())) return true;
  return required ? compareAndPush() : false;
}

/** Um envio por vez: assim o servidor não confunde o nosso envio anterior com o de outro navegador. */
export function pushProgress() {
  lastPush = lastPush.then(push);
  return lastPush;
}
/** O envio em andamento (ou o último), para quem precisa dele antes de perguntar algo ao servidor. */
export const pendingPush = () => lastPush;

/** Só para os testes: volta ao estado de página recém-aberta. */
export function resetPush() {
  required = false;
  whenAgreed = undefined;
  comparing = undefined;
  lastPush = Promise.resolve(false);
}
