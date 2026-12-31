import { describe, expect, it } from "vitest";
import { dayMonth, rhythm } from "./overview";

describe("frases de Como estou", () => {
  it("data e ritmo", () => {
    expect(dayMonth("2026-03-09")).toBe("09/03");
    expect(rhythm({ respostas: 4, dias: 1 })).toBe("Você estudou em 1 dia dos últimos 7.");
    expect(rhythm({ respostas: 4, dias: 3 })).toBe("Você estudou em 3 dias dos últimos 7.");
    expect(rhythm({ respostas: 0, dias: 0 })).toMatch(/^Ainda não tenho respostas/);
  });
});
