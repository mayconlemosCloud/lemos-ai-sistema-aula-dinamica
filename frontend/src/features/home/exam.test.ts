import { describe, expect, it } from "vitest";
import { dayName, daysToExam, longDate } from "./exam";

describe("datas de Hoje", () => {
  it("conta os dias pela data, não pela hora", () => {
    expect(daysToExam(new Date(2027, 3, 17, 0, 0))).toBe(1);
    expect(daysToExam(new Date(2027, 3, 17, 23, 59))).toBe(1);
    expect(daysToExam(new Date(2027, 3, 18, 8))).toBe(0);
    expect(daysToExam(new Date(2027, 3, 20))).toBe(-2);
    expect(daysToExam(new Date(2026, 11, 31, 23, 59))).toBe(108);
  });

  it("dá nome ao dia sem o -feira, atravessando o ano", () => {
    const eve = new Date(2026, 11, 31, 12);
    expect(dayName(0, eve)).toBe("hoje");
    expect(dayName(1, eve)).toBe("amanhã");
    expect(dayName(2, eve)).toBe("sábado");
    expect(dayName(4, eve)).toBe("segunda");
    expect(longDate(eve)).toBe("quinta, 31 de dezembro");
  });
});
