import { describe, expect, it } from "vitest";
import { ITEMS, lessonById, LESSONS } from "../../../content";
import { findExplanation, findTarget, markWords, numberedSteps, stripTags, targetOf } from "./queries";

const dado = lessonById("dado")!;

describe("perguntas sobre a aula", () => {
  it("numera os passos e traz a questão real com as suas referências", () => {
    const steps = numberedSteps(dado);
    expect(steps.map(s => s.k)).toEqual(steps.map((_, i) => i));
    const real = steps.find(s => s.real)!;
    expect(real.item).toBe(ITEMS[real.real!]);
    expect(real.ref).toBe(dado.reais?.[real.real!] ?? real.ref);
    expect(real.ref).toBeDefined();
  });

  it("acha pergunta pelo número, questão pela chave e a que só existe na revisão", () => {
    const question = numberedSteps(dado).find(s => s.op)!;
    expect(findTarget(dado, "p" + question.k)?.t).toBe(question.t);
    const real = numberedSteps(dado).find(s => s.real)!;
    expect(findTarget(dado, real.real!)?.k).toBe(real.k);
    const onlyReview = findTarget(dado, dado.revisao[0])!;
    expect(onlyReview).toMatchObject({ real: dado.revisao[0], por: dado.porques![dado.revisao[0]] });
    expect(onlyReview.k).toBeUndefined();
  });

  it("alvo desconhecido ou passo que não é pergunta não existe", () => {
    expect(findTarget(dado, "p0")).toBeUndefined();
    expect(findTarget(dado, "p999")).toBeUndefined();
    expect(findTarget(dado, "nada")).toBeUndefined();
  });

  it("a explicação é a última do conceito antes da pergunta", () => {
    for (const lesson of LESSONS) {
      for (const step of numberedSteps(lesson).filter(s => s.jeito && s.op)) {
        const found = findExplanation(lesson, step.jeito, step.k);
        if (!found) continue;
        expect(found.k).toBeLessThan(step.k!);
        expect(found.jeito).toBe(step.jeito);
        expect(found.op).toBeUndefined();
      }
    }
    expect(findExplanation(dado, "pessoal", 99)).toBeDefined();
    expect(findExplanation(dado, "pessoal", 0)).toBeUndefined();
    expect(findExplanation(dado, "nao-existe")).toBeUndefined();
    const any = findExplanation(dado)!;
    expect(any.k).toBe(Math.max(...numberedSteps(dado).filter(s => s.jeito && !s.op).map(s => s.k!)));
  });

  it("marca só a primeira vez de cada palavra", () => {
    const html = markWords("dado e dado, controlador", ["dado", "controlador", "ausente"]);
    expect(html.match(/class="dica"/g)).toHaveLength(2);
    expect(html).toContain('data-d="dado" aria-haspopup="dialog">dado</button> e dado');
    expect(markWords("igual")).toBe("igual");
  });

  it("tira marcação e nomeia o alvo", () => {
    expect(stripTags("<b>um</b> <i>dois</i>")).toBe("um dois");
    expect(targetOf({ real: "x", lesson: dado })).toBe("x");
    expect(targetOf({ k: 3, lesson: dado })).toBe("p3");
  });
});
