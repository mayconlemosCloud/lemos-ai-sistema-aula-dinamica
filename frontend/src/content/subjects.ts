import type { Subject } from "./types";

/** A lista única de matérias com aula, na ordem em que entram na fila do dia. cor: a classe nos estilos. */
export const MATERIAS: Subject[] = [
  { id: "portugues", nome: "Português", cor: "por" },
  { id: "dados", nome: "Proteção de dados e ambiente digital", cor: "dad" },
  { id: "seguranca", nome: "Segurança da informação", cor: "seg" },
  { id: "redes", nome: "Redes e nuvem", cor: "red" },
  { id: "defesa", nome: "Segurança de redes e defesa cibernética", cor: "seg" },
];
