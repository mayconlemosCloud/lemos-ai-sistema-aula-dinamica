import { describe, expect, it, vi } from "vitest";
import { fakeServer, serverOff } from "../testing/fakeServer";
import { localDay } from "./date";
import {
  KEYS,
  pendingPush,
  readLessons,
  readSyllabus,
  save,
  saveLesson,
  saveSubjectLevel,
  storageWorks,
  updatedAt,
} from "./store";

describe("localDay", () => {
  it("usa a data local e atravessa mês e ano", () => {
    const eve = new Date(2026, 11, 31, 23, 59);
    expect(localDay(0, eve)).toBe("2026-12-31");
    expect(localDay(1, eve)).toBe("2027-01-01");
    expect(localDay(-31, eve)).toBe("2026-11-30");
    expect(eve.getDate()).toBe(31);
  });
});

describe("progresso no navegador", () => {
  it("lê vazio quando não há nada ou está estragado", () => {
    expect(readLessons()).toEqual({});
    localStorage.setItem(KEYS.lessons, "{quebrado");
    expect(readLessons()).toEqual({});
    localStorage.setItem(KEYS.lessons, "null");
    expect(readLessons()).toEqual({});
  });

  it("grava, carimba uma hora sempre crescente e envia", async () => {
    const calls = fakeServer({ "PUT /api/progresso": { ok: true } });
    localStorage.setItem(KEYS.updatedAt, String(Date.now() + 100_000));
    const before = updatedAt();
    expect(save(KEYS.lessons, { a: { p: 1 } })).toBe(true);
    expect(updatedAt()).toBe(before + 1);
    await expect(pendingPush()).resolves.toBe(true);
    expect(calls[0].body).toEqual({ aulas: { a: { p: 1 } }, edital: {}, quando: before + 1, base: null });
  });

  it("guarda no navegador mesmo com o servidor fora", async () => {
    serverOff();
    expect(save(KEYS.lessons, { a: {} })).toBe(true);
    await expect(pendingPush()).resolves.toBe(false);
    expect(readLessons()).toEqual({ a: {} });
  });

  it("devolve false quando o navegador recusa", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cheio");
    });
    expect(save(KEYS.lessons, {})).toBe(false);
  });

  it("não apaga o que outra aba gravou", () => {
    serverOff();
    localStorage.setItem(KEYS.lessons, JSON.stringify({ outra: { p: 3 } }));
    saveLesson("minha", { p: 1 });
    expect(readLessons()).toEqual({ outra: { p: 3 }, minha: { p: 1 } });
    localStorage.setItem(KEYS.syllabus, JSON.stringify({ "D|outro": 2 }));
    saveSubjectLevel("D|este", 1);
    expect(readSyllabus()).toEqual({ "D|outro": 2, "D|este": 1 });
    saveSubjectLevel("D|este", 0);
    expect(readSyllabus()).toEqual({ "D|outro": 2 });
  });

  it("percebe o navegador que não lê as marcações", () => {
    expect(storageWorks()).toBe(true);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    expect(storageWorks()).toBe(false);
  });
});
