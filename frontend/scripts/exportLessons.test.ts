// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Lesson } from "../src/content";
import { LESSONS_FILE, lessonsJson, plain, step } from "./exportLessons";

const lesson = { id: "x", reais: {}, porques: {} } as unknown as Lesson;

describe("exportação para o servidor", () => {
  it("o lessons.json gravado está em dia com o conteúdo (se falhar: npm run export-lessons)", () => {
    expect(readFileSync(LESSONS_FILE, "utf8") === lessonsJson()).toBe(true);
  });

  it("tira o HTML e troca <br> por espaço", () => {
    expect(plain("a<br>b <b>c</b>")).toBe("a b c");
    expect(plain(undefined)).toBe("");
  });

  it("separa explicação de pergunta", () => {
    expect(step(lesson, { t: "T", blocos: ["<b>um</b>", "dois"] }, 0)).toEqual({
      alvo: "p0",
      tipo: "explica",
      conceito: null,
      titulo: "T",
      texto: "um dois",
    });
    const asked = step(lesson, { t: "T", txt: "q", op: ["a", "<i>b</i>"], ok: 1, sim: "s", jeito: "j" }, 3);
    expect(asked).toMatchObject({ alvo: "p3", tipo: "pergunta", conceito: "j", certa: "b", porque: "s" });
  });

  it("monta a questão real com a origem e o gabarito por extenso", () => {
    const real = step(lesson, { real: "notaveis", por: "porque <b>sim</b>" }, 1) as Record<string, string>;
    expect(real).toMatchObject({ alvo: "notaveis", tipo: "questao", porque: "porque sim" });
    expect(["Certo", "Errado"]).toContain(real.certa);
  });
});
