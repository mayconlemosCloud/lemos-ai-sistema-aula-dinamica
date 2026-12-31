/* Passa o texto das aulas para o servidor: npm run export-lessons grava backend/app/data/lessons.json */
import { writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ITEMS, LESSONS, type Lesson, type Step } from "../src/content";

export const LESSONS_FILE = fileURLToPath(new URL("../../backend/app/data/lessons.json", import.meta.url));

/** O servidor recebe só texto: sem HTML. */
export const plain = (value: unknown) =>
  String(value || "")
    .replace(/<br>/g, " ")
    .replace(/<[^>]*>/g, "");

function item(lesson: Lesson, key: string, why: string | undefined) {
  const question = ITEMS[key];
  return {
    alvo: key,
    tipo: "questao",
    conceito: lesson.reais?.[key]?.jeito || null,
    origem: question.treino ? "Treino" : `${question.o} ${question.a}`,
    texto: plain(question.i),
    certa: question.g === "C" ? "Certo" : "Errado",
    porque: plain(why),
  };
}

export function step(lesson: Lesson, s: Step, index: number) {
  if (s.real) return item(lesson, s.real, s.por);
  const tipo = s.op ? "pergunta" : "explica";
  const head = { alvo: "p" + index, tipo, conceito: s.jeito || null, titulo: plain(s.t) };
  if (!s.op) return { ...head, texto: s.blocos ? s.blocos.map(plain).join(" ") : plain(s.txt) };
  return {
    ...head,
    texto: plain(s.txt),
    opcoes: s.op.map(plain),
    certa: plain(s.op[s.ok!]),
    porque: plain(s.nao || s.sim),
  };
}

export const lessonsJson = (lessons: Lesson[] = LESSONS) =>
  JSON.stringify(
    lessons.map(lesson => ({
      id: lesson.id,
      nome: lesson.nome,
      chaves: lesson.chaves,
      materia: lesson.chaves[0].split("|")[0],
      depois: lesson.depois || null,
      passos: lesson.passos().map((s, k) => step(lesson, s, k)),
      revisao: lesson.revisao.map(key => item(lesson, key, lesson.porques?.[key])),
    })),
  );

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(LESSONS_FILE, lessonsJson());
  console.log(LESSONS.length + " aulas");
}
