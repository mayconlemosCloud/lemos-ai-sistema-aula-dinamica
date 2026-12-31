/** Contas do edital: usadas em Hoje e em Meu edital. */
import type { Discipline } from "../content/types";
import type { SyllabusMarks } from "./local";

export const STUDIED = 1;
export const KNOWN = 2;

export const subjectKey = (discipline: Discipline, subject: string) => `${discipline.nome}|${subject}`;
export const levelOf = (marks: SyllabusMarks, discipline: Discipline, subject: string) =>
  marks[subjectKey(discipline, subject)] || 0;

export interface Count {
  total: number;
  /** inclui os sabidos */
  studied: number;
  known: number;
}

export function countDiscipline(marks: SyllabusMarks, discipline: Discipline): Count {
  const levels = discipline.itens.map(subject => levelOf(marks, discipline, subject));
  return {
    total: levels.length,
    studied: levels.filter(level => level >= STUDIED).length,
    known: levels.filter(level => level === KNOWN).length,
  };
}

export const countAll = (marks: SyllabusMarks, edital: Discipline[]) =>
  edital
    .map(discipline => countDiscipline(marks, discipline))
    .reduce((a, b) => ({ total: a.total + b.total, studied: a.studied + b.studied, known: a.known + b.known }), {
      total: 0,
      studied: 0,
      known: 0,
    });

const open = (marks: SyllabusMarks) => (discipline: Discipline) =>
  discipline.itens.some(subject => !levelOf(marks, discipline, subject));

/** A fase mais cedo que ainda tem assunto. Infinity quando tudo foi estudado. */
export const currentPhase = (marks: SyllabusMarks, edital: Discipline[]) =>
  Math.min(...edital.filter(open(marks)).map(discipline => discipline.fase));

/** Na fase atual, o primeiro assunto da disciplina mais atrasada. */
export function nextSubject(marks: SyllabusMarks, edital: Discipline[]) {
  const phase = currentPhase(marks, edital);
  const share = (discipline: Discipline) => countDiscipline(marks, discipline).studied / discipline.itens.length;
  const [discipline] = edital
    .filter(d => d.fase === phase && open(marks)(d))
    .sort((a, b) => share(a) - share(b));
  if (!discipline) return undefined;
  return { discipline, subject: discipline.itens.find(subject => !levelOf(marks, discipline, subject))! };
}

/** Tocar na marca que já vale desmarca um degrau. */
export const toggledLevel = (current: number, pressed: number) => (current >= pressed ? pressed - 1 : pressed);
