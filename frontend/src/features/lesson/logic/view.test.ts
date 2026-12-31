import { describe, expect, it } from "vitest";
import { ITEMS, lessonById, type Frame, type Story } from "../../../content";
import { degreeLabel, playsStory, stageKind, stepLabel, storyAfter, storyBefore } from "./view";

const lesson = lessonById("dado")!;
const frames = [{ fala: "a", desenho: "", move: () => {} }] as Frame[];
const story: Story = { antes: { 1: frames, 2: frames, 3: frames }, depois: { 2: frames, 4: frames } };
const step = { k: 2, lesson, op: ["a", "b"] };

describe("o que aparece no passo", () => {
  it("história antes toca uma vez e nunca na repetição", () => {
    expect(playsStory(story, step, new Set())).toBe(true);
    expect(playsStory(story, step, new Set([2]))).toBe(false);
    expect(playsStory(story, { ...step, repeat: true }, new Set())).toBe(false);
    expect(playsStory(story, { lesson }, new Set())).toBe(false);
    expect(storyBefore(story, { lesson, k: 9 })).toBeUndefined();
  });

  it("história depois não vale para questão real", () => {
    expect(storyAfter(story, step)).toBe(frames);
    expect(storyAfter(story, { ...step, real: "x" })).toBeUndefined();
    expect(storyAfter(story, { lesson })).toBeUndefined();
  });

  it("pergunta com história: quadro parado, ou a frase marcada", () => {
    expect(stageKind(story, step)).toBe("film");
    expect(stageKind(story, { ...step, d: ["frases"] })).toBe("sentence");
    expect(stageKind(story, { ...step, op: undefined })).toBe("drawing");
    expect(stageKind({}, step)).toBe("drawing");
  });

  it("selo do passo", () => {
    const item = { i: "", g: "C" as const, o: "CESPE", a: 2024 };
    expect(stepLabel(step)).toBe("");
    expect(stepLabel({ ...step, repeat: true, grade: 1 })).toBe("De novo, para fixar");
    expect(stepLabel({ lesson, real: "x", item })).toBe("Questão real · CESPE 2024");
    expect(stepLabel({ lesson, real: "x", item: { ...item, treino: true }, grade: 3 })).toBe(
      "Degrau 3 de 4 · Treino · escrita a partir da fonte",
    );
    expect(stepLabel({ ...step, grade: 4 })).toBe(`Degrau 4 de 4 · ${lesson.nome}`);
    expect(degreeLabel(step)).toBe("");
    expect(Object.keys(ITEMS).length).toBeGreaterThan(0);
  });
});
