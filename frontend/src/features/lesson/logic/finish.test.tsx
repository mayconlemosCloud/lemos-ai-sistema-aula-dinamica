import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Finished } from "../../../client";
import { ITEMS, lessonById, LESSONS } from "../../../content";
import { localDay } from "../../../lib";
import { endTitle, failedPhrase, nextLesson, PHRASES, scoreLine, sourcesNote } from "./finish";

const result = (more: Partial<Finished> = {}): Finished => ({
  situacao: "estudou",
  dias: 7,
  estado: { rev: localDay(1) },
  edital: {},
  quando: 1,
  ...more,
});
const say = (situation: Finished["situacao"], pending = 0, more: Partial<Finished> = {}) =>
  render(<p>{PHRASES[situation](result(more), pending)}</p>).container.textContent;

describe("a frase do fim", () => {
  it("cada situação tem a sua", () => {
    expect(say("estudou")).toContain("Marquei Estudei no seu edital. Amanhã tem 3 questões novas");
    expect(say("estudou", 0, { estado: { rev: localDay() } })).toContain("Hoje tem 3 questões");
    expect(say("refez")).toBe("Você refez a aula. As suas revisões continuam no mesmo dia.");
    expect(say("erros", 1)).toContain("continua na sua lista");
    expect(say("erros", 0)).toContain("saiu da sua lista de erros");
    expect(say("cedo")).toContain("antes do dia da revisão");
    expect(say("firmou")).toContain("Marquei Sei no seu edital. Volto a perguntar em 7 dias.");
    expect(say("nao_firmou")).toContain("Ainda não firmou");
    expect(failedPhrase("Fora do ar.")).toBe("Não consegui marcar esta aula. Fora do ar.");
  });

  it("título e placar", () => {
    expect([endTitle("aula"), endTitle("revisao"), endTitle("erros")]).toEqual([
      "Aula concluída",
      "Revisão feita",
      "Erros revistos",
    ]);
    expect(scoreLine(2, 3, 0)).toBe("Acertou 2 de 3 de primeira.");
    expect(scoreLine(2, 3, 1)).toBe("Acertou 2 de 3 de primeira. Reviu 1 no fim.");
  });

  it("próxima aula: a que vem depois desta, senão a primeira não feita", () => {
    const lessons = [{ id: "a" }, { id: "b" }, { id: "c", depois: "b" }] as never[];
    const b = { id: "b" } as never;
    expect(nextLesson(b, {}, lessons)).toMatchObject({ id: "c" });
    expect(nextLesson(b, { c: { feito: "x" } }, lessons)).toMatchObject({ id: "a" });
    expect(nextLesson(b, { a: { feito: 1 }, b: { feito: 1 }, c: { feito: 1 } }, lessons)).toBeUndefined();
  });

  it("as fontes avisam quando há frase escrita para o treino", () => {
    const written = (id: string) => {
      const l = lessonById(id)!;
      return [...l.passos().map(s => s.real), ...l.revisao].some(k => k && ITEMS[k]?.treino);
    };
    const withTraining = LESSONS.find(l => written(l.id))!;
    const without = LESSONS.find(l => !written(l.id))!;
    expect(sourcesNote(withTraining)).toContain("As frases marcadas Treino");
    expect(sourcesNote(without)).toContain("Questões e gabaritos: provas do Cebraspe.");
    expect(sourcesNote(without)).not.toContain("Treino");
  });
});
