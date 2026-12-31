/** Todos os endereços das telas e a leitura dos parâmetros deles. */
export const paths = {
  home: "/",
  lessons: "/aulas",
  progress: "/progresso",
  syllabus: "/edital",
  training: (concept?: string | null) => "/treino" + (concept ? "?c=" + encodeURIComponent(concept) : ""),
  lesson: (id: string, mode: LessonMode = {}) => {
    const query = [
      mode.review && "modo=revisao",
      mode.mistakes?.length && "erros=" + mode.mistakes.map(encodeURIComponent).join(","),
      mode.trial && "teste",
    ].filter(Boolean);
    return `/aula/${encodeURIComponent(id)}` + (query.length ? "?" + query.join("&") : "");
  },
};

export interface LessonMode {
  /** revisão: só as questões da revisão */
  review?: boolean;
  /** rever só estes alvos (ex.: p2, p9) */
  mistakes?: string[];
  /** aula em teste: não grava nada */
  trial?: boolean;
}

export function readLessonMode(search: string): Required<LessonMode> {
  const query = new URLSearchParams(search);
  return {
    review: query.get("modo") === "revisao",
    mistakes: (query.get("erros") || "").split(",").filter(Boolean),
    trial: query.has("teste"),
  };
}

const OLD_HASHES: Record<string, string> = {
  "#aulas": paths.lessons,
  "#estou": paths.progress,
  "#edital": paths.syllabus,
};

/** Endereços das páginas antigas (favoritos, atalhos): o novo equivalente. */
export function fromOldAddress(pathname: string, search: string, hash: string): string {
  if (pathname !== "/aula.html") return OLD_HASHES[hash] ?? paths.home;
  const query = new URLSearchParams(search);
  if (query.has("treino")) return paths.training(query.get("c"));
  const trial = query.get("teste");
  const id = trial || query.get("a");
  if (!id) return paths.lessons;
  return paths.lesson(id, {
    review: query.has("rever"),
    mistakes: (query.get("erros") || "").split(",").filter(Boolean),
    trial: !!trial,
  });
}
