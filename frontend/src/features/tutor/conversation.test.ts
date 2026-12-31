import { describe, expect, it } from "vitest";
import {
  canSend,
  createConversation,
  failed,
  FOLLOW_UP,
  opened,
  quickReplies,
  rated,
  received,
  sending,
} from "./conversation";

const start = () => createConversation({ question: "dado:p3", moment: "antes" });
const reply = { conversa: 7, chamada: 1, dica: 2, acabou: false, mensagem: "Olhe.", entendeu: false };

describe("conversa", () => {
  it("não envia vazio nem enquanto pensa", () => {
    expect(canSend(start(), "  ")).toBe(false);
    expect(canSend(start(), "oi")).toBe(true);
    expect(canSend(sending(start(), "oi"), "outra")).toBe(false);
  });

  it("pista vista conta; pista que chegou fechada só conta depois de aberta", () => {
    const seen = received(sending(start(), "a"), reply, true);
    expect(seen).toMatchObject({ hint: 2, arrived: 2, number: 7, thinking: false });
    expect(seen.lines.at(-1)).toMatchObject({ from: "dele", label: "Pista 2 de 5", call: 1 });
    const unseen = received(sending(start(), "a"), reply, false);
    expect(unseen.hint).toBe(0);
    expect(opened(unseen).hint).toBe(2);
  });

  it("entendeu muda o rótulo", () => {
    expect(received(start(), { ...reply, entendeu: true }, true).lines.at(-1)!.label).toBe("Você entendeu");
  });

  it("falha tira a fala, guarda para tentar de novo e some na próxima", () => {
    const first = received(sending(start(), "primeira"), reply, true);
    const broken = failed(sending(first, "segunda"), "segunda", "Sem servidor.");
    expect(broken.lines.map(l => l.text)).toEqual(["primeira", "Olhe.", "Sem servidor."]);
    expect(broken).toMatchObject({ draft: "segunda", thinking: false });
    const again = sending(broken, "segunda");
    expect(again.lines.map(l => l.from)).toEqual(["meu", "dele", "meu"]);
    expect(again.draft).toBe("");
    expect(new Set(again.lines.map(l => l.id)).size).toBe(3);
  });

  it("a fala de abertura entra uma vez só", () => {
    const first = opened(start(), "Olá");
    expect(opened(first, "Olá").lines).toHaveLength(1);
    expect(opened(start()).lines).toHaveLength(0);
  });

  it("avaliar e respostas rápidas", () => {
    const answered = received(start(), reply, true);
    expect(rated(answered, 1).lines[0].rated).toBe(true);
    expect(rated(answered, 9).lines[0].rated).toBeUndefined();
    expect(quickReplies(start(), ["x"])).toEqual(["x"]);
    expect(quickReplies(answered, ["x"])).toBe(FOLLOW_UP);
  });
});
