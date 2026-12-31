/** Progresso guardado no navegador. Todo salvamento vai também para o servidor. */
import { KEYS, readObject, updatedAt, type LessonProgress } from "./local";
import { pushProgress } from "./push";

export {
  KEYS,
  readLessons,
  readObject,
  readSyllabus,
  updatedAt,
  writeSnapshot,
  type LessonProgress,
  type LessonsProgress,
  type SyllabusMarks,
} from "./local";
export { pendingPush, pushProgress } from "./push";

export const STORAGE_WARNING = "Este navegador não está guardando as marcações. Elas somem ao fechar a página.";

/** false quando o navegador não lê as marcações (mostrar STORAGE_WARNING). */
export function storageWorks() {
  try {
    JSON.parse(localStorage.getItem(KEYS.syllabus)!);
    return true;
  } catch {
    return false;
  }
}

/** Grava, carimba a hora (sempre crescente) e envia. false = o navegador não guardou. */
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    localStorage.setItem(KEYS.updatedAt, String(Math.max(Date.now(), updatedAt() + 1)));
  } catch {
    return false;
  }
  void pushProgress();
  return true;
}

/** Muda só uma entrada, relendo antes: outra aba pode ter gravado outra aula ou assunto. */
export function saveEntry<V>(key: string, entry: string, value: V | undefined) {
  const all = readObject<Record<string, V>>(key);
  if (value === undefined) delete all[entry];
  else all[entry] = value;
  return save(key, all);
}
export const saveLesson = (id: string, progress: LessonProgress) => saveEntry(KEYS.lessons, id, progress);
/** level 0 desmarca */
export const saveSubjectLevel = (subject: string, level: number) =>
  saveEntry(KEYS.syllabus, subject, level || undefined);
