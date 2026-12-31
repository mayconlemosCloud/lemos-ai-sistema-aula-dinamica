import { describe, expect, it } from "vitest";
import { decideMove, mergeProgress } from "./merge";

const merge = (local: object, server: object, localIsNewer = false) =>
  mergeProgress({ lessons: local as never, syllabus: {} }, { lessons: server as never, syllabus: {} }, localIsNewer)
    .lessons;

describe("juntar os dois lados", () => {
  it.each([
    ["feito ganha de qualquer passo", { feito: "2026-12-30" }, { p: 9 }],
    ["com o resto igual, o passo mais adiante", { p: 4 }, { p: 3 }],
  ])("%s, venha de onde vier", (_, further, behind) => {
    expect(merge({ a: further }, { a: behind })).toEqual({ a: further });
    expect(merge({ a: behind }, { a: further }, true)).toEqual({ a: further });
  });

  it("no empate fica o gravado por último: as respostas do meio da aula não se perdem", () => {
    const [here, bank] = [{ a: { p: 3, r: { 1: true } } }, { a: { p: 3, r: {} } }];
    expect(merge(here, bank, true)).toEqual(here);
    expect(merge(here, bank, false)).toEqual(bank);
  });

  it.each([true, false])("revisão que o servidor já concluiu não volta atrás (daqui mais novo = %s)", newer => {
    const failed = { feito: "x", n: 0, rev: "amanhã" };
    expect(merge({ a: { feito: "x", n: 2, rev: "hoje" } }, { a: failed }, newer)).toEqual({ a: failed });
  });

  it("nenhuma aula se perde", () => {
    expect(merge({ a: { p: 1, de: "aqui" }, b: { p: 1 } }, { a: { p: 1, de: "banco" }, c: {} })).toEqual({
      a: { p: 1, de: "banco" },
      b: { p: 1 },
      c: {},
    });
  });

  it("no edital fica o nível maior", () => {
    const { syllabus } = mergeProgress(
      { lessons: {}, syllabus: { a: 2, b: 1, c: 1 } },
      { lessons: {}, syllabus: { a: 1, b: 2, d: 1 } },
      true,
    );
    expect(syllabus).toEqual({ a: 2, b: 2, c: 1, d: 1 });
  });
});

describe("o que a comparação faz", () => {
  it.each([
    [5, 5, 3, "same"],
    [9, 5, undefined, "receive"],
    [0, 5, undefined, "send"],
    [3, 5, undefined, "merge"],
    [3, 5, 3, "send"],
    [9, 5, 5, "receive"],
    [9, 7, 5, "merge"],
    [3, 9, 5, "send"],
    [5, 3, 5, "receive"],
  ])("servidor %i, aqui %i, acordo %s: %s", (server, local, agreed, move) => {
    expect(decideMove(server, local, agreed)).toBe(move);
  });
});
