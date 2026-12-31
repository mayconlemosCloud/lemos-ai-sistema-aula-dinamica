import { describe, expect, it } from "vitest";
import type { Orientation, PlanOption } from "../../client";
import type { Lesson } from "../../content/types";
import type { PlanResult } from "../../lib";
import { canAsk, laterOptions, showsProfessor, topOfToday } from "./plan";

const option = (aula: string, tipo: PlanOption["tipo"] = "nova") => ({ aula, tipo, link: "/" + aula }) as PlanOption;
const plan = (more: Partial<PlanResult> = {}): PlanResult => ({
  opcoes: [],
  erros: false,
  treino: 0,
  feita: null,
  ...more,
});
const lessons = [{ id: "a" }, { id: "b" }] as Lesson[];

describe("o que aparece no topo", () => {
  it("o conselho do professor passa na frente de tudo", () => {
    const orientation = { opcao: option("b") } as Orientation;
    expect(topOfToday(plan({ aviso: "x" }), lessons, orientation)).toEqual({ kind: "option", option: option("b") });
  });

  it("servidor sem resposta: o aviso, sem plano inventado", () => {
    expect(topOfToday(plan({ aviso: "caiu" }), lessons)).toEqual({ kind: "error", message: "caiu" });
  });

  it("a primeira opção do servidor", () => {
    const opcoes = [option("a", "revisar"), option("b")];
    expect(topOfToday(plan({ opcoes, feita: "b" }), lessons)).toEqual({ kind: "option", option: opcoes[0] });
    expect(topOfToday(plan({ opcoes: [option("a")] }), lessons).kind).toBe("option");
  });

  it("fez a de hoje e só sobrou aula nova: descanso", () => {
    expect(topOfToday(plan({ opcoes: [option("b")], feita: "a" }), lessons)).toEqual({
      kind: "rest",
      done: lessons[0],
      next: option("b"),
    });
  });

  it("plano vazio", () => {
    expect(topOfToday(plan({ feita: "a" }), lessons)).toEqual({ kind: "none" });
  });
});

describe("cartão do professor", () => {
  it("aparece com erro a explicar ou treino", () => {
    expect(showsProfessor(plan())).toBe(false);
    expect(showsProfessor(plan({ erros: true }))).toBe(false);
    expect(canAsk(plan({ erros: true, opcoes: [option("a")] }))).toBe(true);
    expect(showsProfessor(plan({ treino: 1 }))).toBe(true);
  });

  it("Depois: até duas, sem a do topo, as novas e a escolhida pelo professor", () => {
    const opcoes = [option("a", "revisar"), option("b", "erros"), option("c"), option("d", "continuar")];
    const more = [...opcoes, option("e", "revisar")];
    expect(laterOptions(plan({ opcoes: more })).map(o => o.aula)).toEqual(["b", "d"]);
    expect(laterOptions(plan({ opcoes: more }), { opcao: option("b") } as Orientation).map(o => o.aula)).toEqual([
      "d",
      "e",
    ]);
  });
});
