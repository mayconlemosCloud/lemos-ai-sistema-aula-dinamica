import { describe, expect, it, vi } from "vitest";
import { fakeServer, serverOff } from "../testing/fakeServer";
import { flushAnswers, QUEUE_KEY, queuedAnswers, recordAnswer } from "./queue";

const fill = (n: number) =>
  localStorage.setItem(QUEUE_KEY, JSON.stringify(Array.from({ length: n }, (_, i) => ({ id: "v" + i }))));

describe("fila de respostas", () => {
  it("não perde nada com o servidor fora", async () => {
    serverOff();
    const id = recordAnswer({ aula: "a", tipo: "resposta", certo: true });
    await flushAnswers();
    expect(queuedAnswers()).toMatchObject([{ id, aula: "a", tipo: "resposta", certo: true }]);
    expect(queuedAnswers()[0].dia).toMatch(/^\d{4}-\d\d-\d\d$/);
  });

  it("não perde nada quando o servidor recusa", async () => {
    fakeServer({ "POST /api/eventos": new Response("{}", { status: 500 }) });
    fill(2);
    await flushAnswers();
    expect(queuedAnswers()).toHaveLength(2);
  });

  it("manda no máximo 100 por vez e tira só o que foi", async () => {
    const calls = fakeServer({ "POST /api/eventos": { ok: true } });
    fill(150);
    await flushAnswers();
    expect((calls[0].body as { eventos: unknown[] }).eventos).toHaveLength(100);
    expect(queuedAnswers()).toHaveLength(50);
    expect(queuedAnswers()[0].id).toBe("v100");
  });

  it("mantém a resposta que entrou enquanto o envio estava no ar", async () => {
    fill(1);
    fakeServer({
      "POST /api/eventos": () => {
        localStorage.setItem(QUEUE_KEY, JSON.stringify([{ id: "v0" }, { id: "outra-aba" }]));
        return { ok: true };
      },
    });
    await flushAnswers();
    expect(queuedAnswers()).toEqual([{ id: "outra-aba" }]);
  });

  it("não pede nada com a fila vazia ou estragada", async () => {
    const calls = fakeServer();
    await flushAnswers();
    localStorage.setItem(QUEUE_KEY, "{");
    await flushAnswers();
    expect(calls).toEqual([]);
  });

  it("avisa quando o navegador não guarda", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cheio");
    });
    expect(recordAnswer({ aula: "a", tipo: "resposta" })).toBeUndefined();
  });
});
