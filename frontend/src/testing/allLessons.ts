/** Percorre as aulas de uma matéria do começo ao fim, montando cada passo e cada outra explicação. */
import { cleanup } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LESSONS_BY_SUBJECT } from "../content";
import type { SubjectDir } from "../content";
import { fakeServer } from "./fakeServer";
import { $, $$, advance, answer, canAnswer, click, openAt, stubBrowser, text, tick } from "./lessonTesting";

export function walkSubject(subject: SubjectDir) {
  describe(`aulas de ${subject}, do começo ao fim`, () => {
    beforeEach(() => {
      stubBrowser();
      fakeServer({
        "PUT /api/progresso": { ok: true },
        "POST /api/eventos": { ok: true },
        "POST /api/terminou": { situacao: "refez", dias: null, estado: {}, edital: {}, quando: 1 },
      });
    });

    it.each(LESSONS_BY_SUBJECT[subject].map(l => [l.id, l] as const))(
      "%s",
      async (id, lesson) => {
        await openAt("/aula/" + id);
        const explained = new Set<string>();
        for (let screens = 0; screens < 200 && !$(".fim"); screens++) {
          if (!$(".pular")) {
            expect(text("#passo h1")).toBeTruthy();
            expect(text("#passo")).not.toMatch(/undefined|\[object|NaN/);
          }
          const other = $$("#pe button.sec").find(b => b.textContent === "Explica de outro jeito");
          const title = text("#passo h1");
          if (other && !canAnswer() && !explained.has(title)) {
            explained.add(title);
            click(other);
            for (let i = 0; i < 30 && text("#pe > button:not(.sec)") !== "Agora entendi"; i++) advance();
            const deeper = $("#pe > button.sec");
            if (deeper) {
              click(deeper);
              for (let i = 0; i < 30 && text("#pe > button:not(.sec)") !== "Agora entendi"; i++) advance();
            }
            expect(text("#passo .palco")).not.toContain("undefined");
            advance();
            continue;
          }
          if (canAnswer()) {
            answer(true);
            expect(text("#pe .resp")).toContain("Isso mesmo");
          }
          advance();
          if (!$(".pular") && !$("#pe > button") && !canAnswer()) await tick();
        }
        expect(text("#passo h1")).toBe("Aula concluída");
        expect(text("#passo")).toContain(`de primeira.`);
        expect($$(".fontes a")).toHaveLength(lesson.fontes.length);
        cleanup();
      },
      30_000,
    );
  });
}
