import { describe, expect, it, vi } from "vitest";
import type { TutorReply } from "../../client";
import { createTutorController } from "./controller";

/** servidor de mentira: cada pedido fica preso até o teste responder */
function held() {
  const pending: { resolve: (reply: TutorReply) => void; reject: (error: Error) => void; message: unknown }[] = [];
  const server = {
    talk: vi.fn(
      message => new Promise<TutorReply>((resolve, reject) => pending.push({ resolve, reject, message })),
    ),
    rate: vi.fn(async () => ({})),
    flush: vi.fn(async () => {}),
  };
  return { pending, server, tutor: createTutorController(server) };
}
const reply = (mensagem: string, more: Partial<TutorReply> = {}): TutorReply => ({
  conversa: 1,
  chamada: 10,
  dica: 1,
  acabou: false,
  entendeu: false,
  mensagem,
  ...more,
});
const tick = () => new Promise(r => setTimeout(r));
const style = { about: "q", quick: ["a"], leave: "Sair" };
const texts = (talk: unknown) => (talk as { data: { lines: { text: string }[] } }).data.lines.map(l => l.text);

describe("controle das conversas", () => {
  it("o pedido automático vai uma vez, com as respostas antes", async () => {
    const { tutor, server, pending } = held();
    const talk = tutor.createTalk({ question: "dado:p3", moment: "antes" });
    tutor.open(talk, { ...style, ask: "Quero uma pista." }, () => {});
    await tick();
    tutor.close();
    tutor.open(talk, { ...style, ask: "Quero uma pista." }, () => {});
    await tick();
    expect(server.talk).toHaveBeenCalledTimes(1);
    expect(server.flush).toHaveBeenCalled();
    expect(pending[0].message).toEqual({
      pergunta: "dado:p3",
      momento: "antes",
      texto: "Quero uma pista.",
      conversa: undefined,
      resposta: undefined,
    });
  });

  it("resposta atrasada cai na pergunta certa e não conta como ajuda se não vista", async () => {
    const { tutor, pending } = held();
    const one = tutor.createTalk({ question: "a", moment: "antes" });
    const two = tutor.createTalk({ question: "b", moment: "antes" });
    tutor.open(one, { ...style, ask: "pista" }, () => {});
    await tick();
    tutor.close();
    tutor.open(two, { ...style, ask: "pista" }, () => {});
    await tick();
    pending[0].resolve(reply("DA UM"));
    await tick();
    expect(texts(one)).toContain("DA UM");
    expect(texts(two)).not.toContain("DA UM");
    expect(one.hint).toBe(0);
    expect(tutor.snapshot().active!.talk.data.thinking).toBe(true);
    pending[1].resolve(reply("DA DOIS", { dica: 3, acabou: true }));
    await tick();
    expect(two.hint).toBe(3);
    expect(tutor.snapshot().active).toMatchObject({ done: true, focus: { on: "leave" } });
    tutor.open(one, style, () => {});
    expect(one.hint).toBe(1);
    expect(tutor.snapshot().active!.done).toBe(false);
  });

  it("falha devolve o texto e a mensagem do erro; dá para repetir", async () => {
    const { tutor, pending } = held();
    const talk = tutor.createTalk({ question: "a", moment: "depois", answerId: "r1" });
    tutor.open(talk, style, () => {});
    tutor.send("chutei");
    await tick();
    pending[0].reject(new Error("Sem servidor."));
    await tick();
    expect(texts(talk)).toEqual(["Sem servidor."]);
    expect(tutor.snapshot().active!.talk.data.draft).toBe("chutei");
    tutor.send("chutei");
    await tick();
    expect(pending[1].message).toMatchObject({ momento: "depois", resposta: "r1" });
  });

  it("sair chama o que fazer depois; fechar não; avaliar vai ao servidor", async () => {
    const { tutor, server, pending } = held();
    const onLeave = vi.fn();
    const talk = tutor.createTalk({ question: "a", moment: "antes" });
    tutor.open(talk, style, onLeave);
    tutor.close();
    expect(onLeave).not.toHaveBeenCalled();
    tutor.send("fechada não envia");
    expect(server.talk).not.toHaveBeenCalled();
    tutor.open(talk, style, onLeave);
    tutor.send("oi");
    await tick();
    pending[0].resolve(reply("olá"));
    await tick();
    tutor.rate(10, false);
    expect(server.rate).toHaveBeenCalledWith({ chamada: 10, ajudou: false });
    tutor.leave();
    expect(onLeave).toHaveBeenCalledTimes(1);
    expect(tutor.snapshot().active).toBeNull();
  });

  it("avisa quem está olhando", () => {
    const { tutor } = held();
    const listener = vi.fn();
    const stop = tutor.subscribe(listener);
    tutor.open(tutor.createTalk({ question: "a", moment: "antes" }), style, () => {});
    stop();
    tutor.close();
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
