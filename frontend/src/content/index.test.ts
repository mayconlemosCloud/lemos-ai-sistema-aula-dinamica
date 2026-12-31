import { describe, expect, it } from "vitest";
import { ATOS } from "./animation/acts";
import { lugar } from "./animation/places";
import { fig, quebra } from "./drawings/figures";
import { LESSONS, lessonById, SCENES, subjectOf, trialById, TRIALS } from "./index";
import { orderLessons } from "./order";
import type { Lesson, Subject } from "./types";

const subjects: Subject[] = [
  { id: "portugues", nome: "A", cor: "por" },
  { id: "dados", nome: "B", cor: "dad" },
];
const lesson = (id: string, subject: string) => ({ id, chaves: [subject + "|x"] }) as Lesson;

describe("orderLessons", () => {
  const all = [lesson("a1", "A"), lesson("a2", "A"), lesson("a3", "A"), lesson("a4", "A"), lesson("b1", "B")];

  it("põe as primeiras na ordem combinada e ignora id que não existe", () => {
    const ids = orderLessons(all, subjects, ["a3", "sumiu", "a1"]).map(l => l.id);
    expect(ids.slice(0, 2)).toEqual(["a3", "a1"]);
    expect(ids).toHaveLength(all.length);
  });

  it("espalha a matéria menor pelo meio, sem mudar a ordem dentro da matéria", () => {
    expect(orderLessons(all, subjects, []).map(l => l.id)).toEqual(["a1", "a2", "b1", "a3", "a4"]);
  });

  it("não mexe na lista recebida", () => {
    const before = all.map(l => l.id);
    orderLessons(all, subjects, ["b1"]);
    expect(all.map(l => l.id)).toEqual(before);
  });
});

describe("buscas", () => {
  it("acha a aula pelo id e devolve undefined quando não existe", () => {
    expect(lessonById("acesso")?.id).toBe("acesso");
    expect(lessonById("nao-existe")).toBeUndefined();
    expect(lessonById(null)).toBeUndefined();
  });

  it("acha a matéria de toda aula", () => {
    for (const l of LESSONS) expect(subjectOf(l), l.id).toBeDefined();
  });

  it("monta a aula em teste por cima da aula de mesmo id, sem alterar a original", () => {
    const [id] = Object.keys(TRIALS);
    const trial = trialById(id)!;
    expect(trial.lesson.passos).toBe(TRIALS[id].passos);
    expect(trial.scene.sei).toBe(TRIALS[id].sei);
    expect(trial.story).toBe(TRIALS[id].historia);
    expect(lessonById(id)!.passos).not.toBe(TRIALS[id].passos);
    expect(SCENES[id].sei).not.toBe(TRIALS[id].sei);
  });

  it("não inventa teste para aula sem teste", () => {
    expect(trialById("nao-existe")).toBeUndefined();
  });
});

describe("guardas dos desenhos", () => {
  it("recusa figura e lugar desconhecidos", () => {
    expect(() => fig("nada-disso", 0, 0)).toThrow("figura desconhecida");
    expect(() => lugar("lua")).toThrow("lugar desconhecido");
  });

  it("aceita figura de texto com selo", () => {
    expect(fig("=oi+ok", 1, 2)).toContain("translate(1 2)");
  });

  it("quebra o texto sem cortar palavra", () => {
    expect(quebra("um dois três", 7)).toEqual(["um dois", "três"]);
    expect(quebra("comprida demais", 3)).toEqual(["comprida", "demais"]);
  });

  it.each([
    ["cena sem fala", () => ATOS.lista({ fala: "", linhas: ["a"] })],
    ["passa de 80 letras", () => ATOS.lista({ fala: "a".repeat(81), linhas: ["a"] })],
    ["até 5 linhas", () => ATOS.lista({ fala: "f", linhas: ["1", "2", "3", "4", "5", "6"] })],
    ["suporte desconhecido", () => ATOS.lista({ fala: "f", suporte: "muro", linhas: ["a"] })],
    ["de 1 a 4 figuras", () => ATOS.mostra({ fala: "f", figs: [] })],
    ["toque não existe", () => ATOS.celular({ fala: "f", titulo: "t", texto: "x", toque: 3 })],
    ["botões não combinam", () => ATOS.celular({ fala: "f", titulo: "t", itens: [["pc", "a"]], botoes: ["b"] })],
    ["barra precisa de meio", () => ATOS.passa({ fala: "f", de: ["pc", "a"], para: ["pc", "b"], coisa: "pc", barra: true })],
    ["troca precisa", () => ATOS.frase({ fala: "f", texto: "sem marca", troca: "x" })],
    ["pessoa desconhecida", () => ATOS.pensa({ fala: "f", quem: "ninguem", ideia: "pc" })],
  ])("recusa cena inválida: %s", (message, build) => {
    expect(build).toThrow(message);
  });
});
