/*
 * Confere as aulas antes de publicar: npm run check-content -- [matéria] [--historias]
 * matéria = pasta em src/content (ex.: dados). --historias cobra a abertura animada de cada aula.
 * Pega o que falta ou está quebrado. Não julga se a explicação é boa: isso é lendo.
 */
import { pathToFileURL } from "node:url";
import type { Frame, Lesson, ModelCall, Question, Scene, Story, SubjectDir } from "../src/content";

export interface Content {
  lessons: Lesson[];
  items: Record<string, Question>;
  words: Record<string, unknown>;
  scenes: Record<string, Scene>;
  stories: Record<string, Story>;
  models: Record<string, (...content: never[]) => string>;
}

export interface Options {
  /** conferindo uma matéria só, não dá para saber se uma palavra ficou sem uso */
  partial?: boolean;
  requireStories?: boolean;
}

type Report = (where: string, message: string) => void;

const text = (value: unknown) => String(value).replace(/<[^>]*>/g, "");

/* onde um texto comprido demais sairia do desenho: [texto, limite] */
type Fit = [unknown, number][];
/* eslint-disable @typescript-eslint/no-explicit-any -- cada modelo tem o seu formato de conteúdo */
const FITS: Record<string, (content: any[]) => Fit> = {
  compara: a => a.flatMap(([, n, , note = ""]): Fit => [[n, 20], [note, 17]]),
  lista: a => a.flatMap(([, n, d]): Fit => [[n, 24], [d, 31]]),
  caminho: ([c, note = ""]) => [
    ...c.flatMap((x: string[]): Fit => text(x[1]).split(" ").map(p => [p, c.length === 2 ? 18 : 13])),
    [note, 32],
  ],
  muda: a => a.flatMap(([, n, d]): Fit => [[n, 21], [d, 27]]),
  frases: () => [],
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export function checkContent(content: Content, options: Options = {}) {
  const { lessons, items, words, scenes, stories, models } = content;
  const errors: string[] = [];
  const used = new Set<string>();
  const seen = new Map<string, string>();
  let screens = 0;
  let questions = 0;

  const checkModel = (report: Report, where: string, [name, ...parts]: ModelCall) => {
    const model = models[name] as ((...c: unknown[]) => string) | undefined;
    if (!model) return report(where, `modelo “${name}” não existe`);
    try {
      if (/undefined|NaN/.test(model(...parts))) report(where, "desenho com valor vazio");
    } catch (error) {
      report(where, (error as Error).message);
    }
    for (const [value, max] of FITS[name](parts))
      if (text(value).length > max) report(where, `“${value}” passa de ${max} letras`);
  };

  const checkHints = (report: Report, where: string, body: unknown, hints: string[] = []) => {
    for (const hint of hints) {
      used.add(hint);
      if (!words[hint]) report(where, `“${hint}” sem significado`);
      if (!text(body).includes(hint)) report(where, `“${hint}” não aparece no texto`);
    }
  };

  for (const lesson of lessons) {
    const report: Report = (where, message) => errors.push(`${lesson.id} · ${where}: ${message}`);
    const scene = scenes[lesson.id];
    if (!scene) {
      report("aula", "sem desenhos");
      continue;
    }
    const ways = lesson.jeitos ?? {};
    const linked = new Set<string>();

    const link = (where: string, name: string | undefined) => {
      if (!name) report(where, "sem outro jeito de explicar");
      else if (!ways[name]) report(where, `o jeito “${name}” não existe`);
      else linked.add(name);
    };
    const checkQuestion = (key: string, why: string | undefined) => {
      questions++;
      const question = items[key];
      const real = lesson.reais?.[key];
      if (!question) return report(key, "questão não existe");
      if (!["C", "E"].includes(question.g)) report(key, "sem gabarito");
      if (!question.treino && (!question.o || !question.a)) report(key, "sem órgão ou ano");
      if (!why) report(key, "sem explicação");
      link(key, real?.jeito);
      checkHints(report, key, question.i, real?.dicas);
      if (seen.has(key)) report(key, "repetida em " + seen.get(key));
      seen.set(key, lesson.id);
    };

    if (!scene.capa) report("capa", "sem desenho");
    if (!lesson.fontes?.length) report("aula", "sem fontes");
    lesson.passos().forEach((step, k) => {
      if (step.real) return checkQuestion(step.real, step.por);
      if (step.blocos) return;
      screens++;
      const where = `passo ${k} “${step.t}”`;
      if (step.d) checkModel(report, where, step.d);
      else if (!scene.passos?.[k]) report(where, "sem desenho");
      link(where, step.jeito);
      checkHints(report, where, step.txt, step.dicas);
      if (step.op) {
        if (!step.op[step.ok!]) report(where, "resposta certa não existe");
        if (!step.sim || !step.nao) report(where, "falta a explicação do acerto ou do erro");
      }
    });
    for (const key of lesson.revisao) checkQuestion(key, lesson.porques?.[key]);
    for (const key of Object.keys(lesson.reais ?? {}))
      if (seen.get(key) !== lesson.id) report(key, "está em reais, mas a aula não usa");

    for (const [name, levels] of Object.entries(ways)) {
      if (!linked.has(name)) report(name, "outro jeito que ninguém usa");
      if (levels.length !== 2) report(name, "precisa de comparação e passo a passo");
      levels.forEach((level, i) =>
        level.forEach((screen, k) => {
          screens++;
          const where = `jeito ${name} ${i}.${k}`;
          if (!screen.t || !screen.txt) report(where, "sem texto");
          if (k < level.length - 1 && !screen.bt) report(where, "sem texto no botão");
          if (screen.d) checkModel(report, where, screen.d);
          else if (!scene.jeitos?.[name]?.[i]?.[k]) report(where, "sem desenho");
        }),
      );
    }
  }

  const scenesChecked = checkStories(lessons, stories, errors);
  const missing = lessons.filter(l => !stories[l.id]?.antes?.[1]).map(l => l.id);
  if (options.requireStories)
    for (const id of missing) errors.push(`${id} · história: falta a abertura (antes do passo 1)`);
  if (!options.partial)
    for (const word of Object.keys(words)) if (!used.has(word)) errors.push(`palavra “${word}” sem uso`);

  const summary =
    `${lessons.length} aulas, ${screens} telas, ${questions} questões, ${used.size} palavras com significado, ` +
    `${scenesChecked} cenas animadas (${missing.length} aulas sem abertura)`;
  return { summary, errors };
}

/* os moldes de ATOS já reclamam do texto que não cabe quando o arquivo carrega;
   aqui se vê se cada história está ligada ao passo certo */
function checkStories(lessons: Lesson[], stories: Record<string, Story>, errors: string[]) {
  let count = 0;
  for (const [id, story] of Object.entries(stories)) {
    const report = (message: string) => errors.push(`${id} · história: ${message}`);
    const lesson = lessons.find(l => l.id === id);
    if (!lesson) {
      report("aula não existe");
      continue;
    }
    const steps = lesson.passos();
    for (const side of ["antes", "depois"] as const)
      for (const [k, frames] of Object.entries(story[side] ?? {})) {
        const step = steps[Number(k)];
        if (!step || step.real || step.blocos)
          report(`${side} ${k}: o passo não é explicação nem pergunta da aula`);
        else if (side === "depois" && !step.op) report(`depois ${k}: só vale em pergunta`);
        frames.forEach((frame: Frame, j) => {
          count++;
          const where = `${side} ${k}, cena ${j}`;
          if (!frame.fala || !frame.desenho || typeof frame.move !== "function")
            report(`${where}: falta fala, desenho ou move`);
          else if (text(frame.fala).length > 80) report(`${where}: fala passa de 80 letras`);
          if (/undefined|NaN/.test(frame.desenho)) report(`${where}: desenho com valor vazio`);
        });
      }
  }
  return count;
}

async function main(args: string[]) {
  // carregado aqui dentro para um erro no texto de uma aula sair como mensagem, não como pilha inteira
  const all = await import("../src/content");
  const only = args.find(x => !x.startsWith("--")) as SubjectDir | undefined;
  if (only && !all.LESSONS_BY_SUBJECT[only]) throw new Error(`matéria desconhecida: ${only}`);
  const lessons = only ? all.LESSONS_BY_SUBJECT[only] : all.LESSONS;
  const ids = new Set(lessons.map(l => l.id));
  const stories = only ? Object.fromEntries(Object.entries(all.STORIES).filter(([id]) => ids.has(id))) : all.STORIES;
  const { summary, errors } = checkContent(
    { lessons, stories, items: all.ITEMS, words: all.PALAVRAS, scenes: all.SCENES, models: all.MODELS },
    { partial: !!only, requireStories: args.includes("--historias") },
  );
  console.log(summary);
  for (const error of errors) console.log("✗ " + error);
  console.log(errors.length ? `${errors.length} para arrumar` : "✓ tudo certo");
  process.exitCode = errors.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main(process.argv.slice(2)).catch((error: Error) => {
    const where = String(error.stack)
      .split("\n")
      .find(line => /src[\\/]content/.test(line));
    console.log(`✗ ${error.message}${where ? "\n  em " + where.trim() : ""}`);
    process.exit(1);
  });
