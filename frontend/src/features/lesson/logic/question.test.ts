import { describe, expect, it } from "vitest";
import { lessonById } from "../../../content";
import {
  chosenText,
  explanationBehind,
  optionsOf,
  questionKey,
  questionText,
  talkOpening,
} from "./question";
import { numberedSteps } from "./queries";

const lesson = lessonById("dado")!;

describe("a pergunta", () => {
  const real = { lesson, real: "x", item: { i: "<b>Item</b>", g: "E" as const } };

  it("questão real é Certo ou Errado", () => {
    expect(optionsOf(real)).toEqual({ options: ["Certo", "Errado"], right: 1 });
    expect(optionsOf({ ...real, item: { i: "", g: "C" } }).right).toBe(0);
    expect(optionsOf({ lesson, op: ["a", "b", "c"], ok: 2 }).right).toBe(2);
  });

  it("guarda o texto escolhido sem marcação; Não sei não tem", () => {
    const step = { lesson, op: ["<code>a</code>", "b"], ok: 1 };
    expect(chosenText(step, 0)).toBe("a");
    expect(chosenText(step, -1)).toBeNull();
  });

  it("chave e texto para a conversa", () => {
    expect(questionKey(real)).toBe("dado:x");
    expect(questionKey({ lesson, k: 4 })).toBe("dado:p4");
    expect(questionText(real)).toBe("Item");
    expect(questionText({ ...real, plain: true })).toBe("<b>Item</b>");
    expect(questionText({ lesson, t: "T <i>x</i>", txt: "<b>y</b>" })).toBe("T x y");
  });

  it("há explicação para rever só quando existe uma do assunto", () => {
    const question = numberedSteps(lesson).find(s => s.op && s.jeito)!;
    expect(explanationBehind(question)!.k).toBeLessThan(question.k!);
    expect(explanationBehind({ ...question, jeito: undefined })).toBeUndefined();
    // conceito sem explicação própria: a última antes da pergunta
    expect(explanationBehind({ ...question, jeito: "outro" })!.k).toBeLessThan(question.k!);
    expect(explanationBehind({ lesson, real: "x", ref: { jeito: "outro" } })).toBeUndefined();
  });

  it("a conversa depois do erro começa pelo que ele marcou", () => {
    expect(talkOpening("Sim").opening).toBe("Você marcou “Sim”. O que fez você pensar assim?");
    expect(talkOpening("Sim").quick).toContain("Chutei");
    expect(talkOpening(null).opening).toBe("O que ficou confuso para você?");
    expect(talkOpening(null).quick).toContain("Nunca vi isso");
  });
});
