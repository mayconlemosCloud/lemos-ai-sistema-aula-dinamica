// @vitest-environment node
import { describe, expect, it } from "vitest";
import { ITEMS, LESSONS, MODELS, PALAVRAS, SCENES, STORIES, type Lesson, type Step } from "../src/content";
import { checkContent, type Content } from "./checkContent";

const real: Content = {
  lessons: LESSONS,
  items: ITEMS,
  words: PALAVRAS,
  scenes: SCENES,
  stories: STORIES,
  models: MODELS,
};

const lesson: Lesson = {
  id: "t",
  nome: "Teste",
  chaves: ["A|x"],
  revisao: ["q2"],
  fontes: [["lei", "https://exemplo"]],
  porques: { q2: "porque" },
  reais: { q1: { jeito: "j" }, q2: { jeito: "j" } },
  jeitos: { j: [[{ t: "a", txt: "b" }], [{ t: "a", txt: "b" }]] },
  passos: () => [
    { blocos: ["intro"] },
    { t: "P", txt: "um termo", jeito: "j", dicas: ["termo"], op: ["a", "b"], ok: 0, sim: "s", nao: "n" },
    { real: "q1", por: "porque" },
  ],
};
const item = { i: "texto", g: "C" as const, o: "Órgão", a: 2026 };
const base: Content = {
  lessons: [lesson],
  items: { q1: item, q2: item },
  words: { termo: "x" },
  scenes: { t: { cor: "por", sei: [], capa: "<svg/>", passos: { 1: "<svg/>" }, jeitos: { j: [["a"], ["b"]] } } },
  stories: {},
  models: MODELS,
};

const errorsOf = (change: Partial<Content>) => checkContent({ ...base, ...change }).errors.join("\n");
const withSteps = (...steps: Step[]) => errorsOf({ lessons: [{ ...lesson, passos: () => steps }] });
const frame = { fala: "oi", desenho: "<g/>", move: () => {} };

describe("conferidor das aulas", () => {
  it("aprova o conteúdo de verdade, inclusive as aberturas", () => {
    const { errors, summary } = checkContent(real, { requireStories: true });
    expect(errors).toEqual([]);
    expect(summary).toContain("60 aulas");
  });

  it("aprova a aula de exemplo", () => {
    expect(errorsOf({})).toBe("");
  });

  it.each<[string, Partial<Content>]>([
    ["sem desenhos", { scenes: {} }],
    ["questão não existe", { items: { q1: item } }],
    ["sem gabarito", { items: { q1: { ...item, g: "X" as never }, q2: item } }],
    ["sem órgão ou ano", { items: { q1: { ...item, o: "" }, q2: item } }],
    ["“termo” sem significado", { words: {} }],
    ["palavra “sobra” sem uso", { words: { termo: "x", sobra: "y" } }],
    ["sem fontes", { lessons: [{ ...lesson, fontes: [] }] }],
    ["sem explicação", { lessons: [{ ...lesson, porques: {} }] }],
    ["repetida em t", { lessons: [{ ...lesson, revisao: ["q1"] }] }],
    ["outro jeito que ninguém usa", { lessons: [{ ...lesson, jeitos: { ...lesson.jeitos, k: [[], []] } }] }],
    ["precisa de comparação e passo a passo", { lessons: [{ ...lesson, jeitos: { j: [[]] } }] }],
    ["está em reais, mas a aula não usa", { lessons: [{ ...lesson, revisao: [] }] }],
    ["aula não existe", { stories: { sumiu: {} } }],
    ["não é explicação nem pergunta", { stories: { t: { antes: { 2: [frame] } } } }],
    ["fala passa de 80 letras", { stories: { t: { antes: { 1: [{ ...frame, fala: "a".repeat(81) }] } } } }],
    ["desenho com valor vazio", { stories: { t: { antes: { 1: [{ ...frame, desenho: "NaN" }] } } } }],
    ["falta fala, desenho ou move", { stories: { t: { antes: { 1: [{ ...frame, fala: "" }] } } } }],
  ])("acusa: %s", (message, change) => {
    expect(errorsOf(change)).toContain(message);
  });

  it("acusa pergunta e tela com defeito", () => {
    const found = withSteps(
      { t: "A", txt: "x", op: ["a"], ok: 3, jeito: "nao-ha" },
      { t: "B", txt: "x", jeito: "j", d: ["inexistente" as never] },
      { t: "C", txt: "x", d: ["muda", ["pc", "n".repeat(22), "d"], ["pc", "n", "d"]] },
    );
    for (const message of [
      "resposta certa não existe",
      "falta a explicação",
      "o jeito “nao-ha” não existe",
      "modelo “inexistente” não existe",
      "sem outro jeito de explicar",
      "passa de 21 letras",
      "sem desenho",
    ])
      expect(found).toContain(message);
  });

  it("cobra a abertura só quando pedido e, numa matéria só, não cobra palavra sem uso", () => {
    expect(checkContent(base, { requireStories: true }).errors).toEqual([
      "t · história: falta a abertura (antes do passo 1)",
    ]);
    expect(checkContent({ ...base, words: { termo: "x", sobra: "y" } }, { partial: true }).errors).toEqual([]);
  });
});
