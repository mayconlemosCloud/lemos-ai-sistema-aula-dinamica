import { beforeEach, describe, expect, it } from "vitest";
import { fakeServer, serverOff } from "../testing/fakeServer";
import { resetPush } from "./push";
import { QUEUE_KEY } from "./queue";
import { KEYS, readLessons, readSyllabus, updatedAt } from "./store";
import { syncOnOpen } from "./sync";

const local = (lessons: object, when: number) => {
  localStorage.setItem(KEYS.lessons, JSON.stringify(lessons));
  localStorage.setItem(KEYS.updatedAt, String(when));
};
const server = (aulas: object, quando: number) => ({
  "GET /api/progresso": { aulas, edital: { "D|a": 2 }, quando },
  "PUT /api/progresso": { ok: true },
  "POST /api/eventos": { ok: true },
});

describe("sincronização na abertura", () => {
  beforeEach(resetPush);

  it("troca o daqui quando o do servidor é mais novo, sem reenviar", async () => {
    local({ velho: {} }, 10);
    const calls = fakeServer(server({ novo: {} }, 20));
    await expect(syncOnOpen()).resolves.toBe("received");
    expect(readLessons()).toEqual({ novo: {} });
    expect(readSyllabus()).toEqual({ "D|a": 2 });
    expect(updatedAt()).toBe(20);
    expect(calls.map(c => c.method)).toEqual(["GET"]);
  });

  it("envia o daqui quando só ele mudou desde o último acordo", async () => {
    local({ meu: {} }, 30);
    localStorage.setItem(KEYS.agreedAt, "20");
    const calls = fakeServer(server({ antigo: {} }, 20));
    await expect(syncOnOpen()).resolves.toBe("sent");
    expect(readLessons()).toEqual({ meu: {} });
    expect(calls[1]).toMatchObject({ method: "PUT", body: { aulas: { meu: {} }, quando: 30 } });
  });

  it("não mexe quando são iguais", async () => {
    local({ meu: {} }, 20);
    const calls = fakeServer(server({ meu: {} }, 20));
    await expect(syncOnOpen()).resolves.toBe("same");
    expect(calls).toHaveLength(1);
  });

  it("com o servidor fora não muda nada, nem migra", async () => {
    local({ rede: { p: 3 } }, 20);
    serverOff();
    await expect(syncOnOpen()).resolves.toBe("offline");
    expect(readLessons()).toEqual({ rede: { p: 3 } });
    expect(updatedAt()).toBe(20);
  });

  it("manda as respostas que ficaram na fila", async () => {
    localStorage.setItem(QUEUE_KEY, JSON.stringify([{ id: "1" }]));
    const calls = fakeServer(server({}, 0));
    await syncOnOpen();
    expect(calls.some(c => c.url === "/api/eventos")).toBe(true);
  });

  it.each([
    [{ p: 3, r: { 1: true, 3: false } }, { p: 4, r: { 1: true, 4: false }, v: 2 }],
    [{ p: 9, r: { 7: true } }, { p: 6, r: {}, v: 2 }],
    [{ p: 2 }, { p: 2, r: {}, v: 2 }],
    [{ p: 0 }, { p: 0, v: 2 }],
    [{ p: 3, v: 2 }, { p: 3, v: 2 }],
  ])("migra a aula rede que foi dividida: %j", async (before, after) => {
    fakeServer(server({ rede: before }, 5));
    await syncOnOpen();
    expect(readLessons().rede).toEqual(after);
  });
});
