/*
 * Impressão digital do conteúdo. Se falhar sem você ter mexido numa aula, algo quebrou.
 * Mudou uma aula de propósito? Confira o diff e atualize com: npx vitest run src/content -u
 */
import { describe, expect, it, vi } from "vitest";
import {
  EDITAL,
  ICONS,
  ITEMS,
  LESSONS,
  LESSONS_BY_SUBJECT,
  MATERIAS,
  MODELS,
  PALAVRAS,
  SCENES,
  STORIES,
  TREINO,
  TRIALS,
  type Frame,
  type Lesson,
  type Step,
} from "./index";

vi.mock("gsap", () => ({ gsap: { to: vi.fn(), fromTo: vi.fn() } }));

async function hash(value: unknown) {
  // os recortes SVG ganham nomes em sequência (ato0, ato1...), que mudam com a ordem de import
  const text = JSON.stringify(value).replace(/\bato\d+\b/g, "atoN");
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes).slice(0, 8), b => b.toString(16).padStart(2, "0")).join("");
}

const drawStep = (step: Step) =>
  step.d ? { ...step, drawing: (MODELS[step.d[0]] as (...c: unknown[]) => string)(...step.d.slice(1)) } : step;

const drawFrames = (frames: Record<number, Frame[]> = {}) =>
  Object.entries(frames).map(([step, list]) => [step, list.map(f => [f.fala, f.desenho])]);

const portrait = (lesson: Lesson) => ({
  ...lesson,
  passos: lesson.passos().map(drawStep),
  jeitos: Object.entries(lesson.jeitos ?? {}).map(([name, levels]) => [name, levels.map(l => l.map(drawStep))]),
  scene: SCENES[lesson.id],
  before: drawFrames(STORIES[lesson.id]?.antes),
  after: drawFrames(STORIES[lesson.id]?.depois),
});

describe("conteúdo", () => {
  it("mantém as quantidades", () => {
    expect({
      lessons: LESSONS.length,
      bySubject: MATERIAS.map(m => LESSONS_BY_SUBJECT[m.id].length),
      items: Object.keys(ITEMS).length,
      practice: Object.keys(TREINO).length,
      trials: Object.keys(TRIALS).length,
      glossary: Object.keys(PALAVRAS).length,
      syllabus: EDITAL.map(d => d.itens.length),
      icons: Object.keys(ICONS).length,
    }).toMatchSnapshot();
  });

  it("mantém cada aula igual (texto, desenhos, cenas e história)", async () => {
    const prints: Record<string, string> = {};
    for (const lesson of LESSONS) prints[lesson.id] = await hash(portrait(lesson));
    expect(prints).toMatchSnapshot();
  });

  it("mantém a ordem da fila e o que é comum", async () => {
    expect(LESSONS.map(l => l.id).join(" ")).toMatchSnapshot();
    expect(await hash([ITEMS, PALAVRAS, EDITAL, ICONS, MATERIAS])).toMatchSnapshot();
  });

  it("não repete id de aula", () => {
    expect(new Set(LESSONS.map(l => l.id)).size).toBe(LESSONS.length);
  });

  it("anima toda cena de história sem erro", () => {
    const tween = { from: () => tween, to: () => tween, set: () => tween, fromTo: () => tween, duration: () => 1 };
    const elements = () => [document.createElement("div"), document.createElement("div")];
    const frames = Object.values(STORIES).flatMap(s => [s.antes, s.depois].flatMap(x => Object.values(x ?? {}).flat()));
    expect(frames.length).toBeGreaterThan(600);
    for (const frame of frames) frame.move(tween as unknown as Parameters<Frame["move"]>[0], elements);
  });
});
