/** O que fica guardado no navegador: as chaves, a leitura e a troca do conjunto inteiro. Sem rede. */
export const KEYS = {
  lessons: "anpd-aulas",
  syllabus: "anpd-edital",
  updatedAt: "anpd-quando",
  /** hora do último estado em que este navegador e o servidor concordaram */
  agreedAt: "anpd-base",
  /** hora do último estado enviado, com ou sem resposta */
  sentAt: "anpd-enviado",
} as const;

export interface LessonProgress {
  /** passo em que parou */
  p?: number;
  /** respostas certas/erradas por passo */
  r?: Record<string, boolean>;
  feito?: unknown;
  /** dia da próxima revisão */
  rev?: string;
  n?: number;
  /** versão da divisão de passos da aula */
  v?: number;
  [field: string]: unknown;
}
export type LessonsProgress = Record<string, LessonProgress>;
/** "disciplina|assunto" -> 1 estudei, 2 sei */
export type SyllabusMarks = Record<string, number>;

export function readObject<T extends object>(key: string): T {
  try {
    return (JSON.parse(localStorage.getItem(key)!) || {}) as T;
  } catch {
    return {} as T;
  }
}
export const readLessons = () => readObject<LessonsProgress>(KEYS.lessons);
export const readSyllabus = () => readObject<SyllabusMarks>(KEYS.syllabus);

function readStamp(key: string) {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}
export const updatedAt = () => readStamp(KEYS.updatedAt);
/** undefined quando este navegador nunca concordou com o servidor. */
export const agreedAt = () => readStamp(KEYS.agreedAt) || undefined;

export const sentAt = () => readStamp(KEYS.sentAt) || undefined;

function setStamp(key: string, when: number) {
  try {
    localStorage.setItem(key, String(when));
  } catch {
    /* navegador que não guarda: a próxima comparação junta os dois lados */
  }
}
export const setAgreedAt = (when: number) => setStamp(KEYS.agreedAt, when);
export const setSentAt = (when: number) => setStamp(KEYS.sentAt, when);

/** Grava o que veio do servidor ou vai para ele, sem carimbar nem enviar. Lança se o navegador recusar. */
export function writeSnapshot(lessons: unknown, syllabus: unknown, when: number) {
  localStorage.setItem(KEYS.lessons, JSON.stringify(lessons));
  localStorage.setItem(KEYS.syllabus, JSON.stringify(syllabus));
  localStorage.setItem(KEYS.updatedAt, String(when));
}
