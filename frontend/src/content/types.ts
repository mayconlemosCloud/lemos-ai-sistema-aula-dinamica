import type { gsap } from "gsap";

export type SubjectDir = "portugues" | "dados" | "seguranca" | "redes" | "defesa";

/** cor: classe de cor nos estilos (por, dad, seg, red). */
export type Color = "por" | "dad" | "seg" | "red";

export interface Subject {
  id: SubjectDir;
  nome: string;
  cor: Color;
}

/** Gabarito do item: Certo ou Errado. */
export type Answer = "C" | "E";

/** Desenho pronto: [modelo de MODELS, ...conteúdo do modelo]. */
export type ModelCall = [model: ModelName, ...content: unknown[]];

export type ModelName = "compara" | "lista" | "caminho" | "muda" | "frases";

/** Passo de uma aula: abertura (blocos), explicação, pergunta (op) ou questão real (real). */
export interface Step {
  /** título */
  t?: string;
  /** abertura: o que é, para que serve, o que precisa saber antes */
  blocos?: string[];
  txt?: string;
  /** texto do botão de seguir */
  bt?: string;
  /** palavras do texto que ganham significado ao toque (PALAVRAS) */
  dicas?: string[];
  /** nome da outra explicação (Lesson.jeitos) e do conceito */
  jeito?: string;
  d?: ModelCall;
  /** opções da pergunta */
  op?: string[];
  /** índice da opção certa */
  ok?: number;
  /** explicação do acerto e do erro */
  sim?: string;
  nao?: string;
  /** chave da questão real em ITEMS */
  real?: string;
  /** figura (HTML) mostrada depois da resposta */
  arte?: string;
  /** explicação da questão real */
  por?: string;
  /** opções em letra de código */
  codigo?: boolean;
  /** HTML mostrado antes da resposta da questão real */
  antes?: string;
}

/** Tela de uma explicação "de outro jeito". */
export interface Screen {
  t: string;
  txt: string;
  bt?: string;
  d?: ModelCall;
}

export interface RealRef {
  jeito?: string;
  /** palavras do texto que ganham significado ao toque (PALAVRAS) */
  dicas?: string[];
}

/** capa: [[figuras do meio], pessoa da esquerda, pessoa da direita ou nada] */
export type Cover = [figures: string[], left?: string, right?: string];

export interface Lesson {
  id: string;
  nome: string;
  capa?: Cover;
  /** "disciplina|assunto" do edital que a aula cobre */
  chaves: string[];
  /** aula que convém fazer antes */
  depois?: string;
  /** chaves das questões da revisão */
  revisao: string[];
  /** [nome, endereço] */
  fontes: [string, string][];
  nota?: string;
  passos: () => Step[];
  /** jeitos[nome][nível][tela] */
  jeitos?: Record<string, Screen[][]>;
  reais?: Record<string, RealRef>;
  porques?: Record<string, string>;
}

/** Aula em teste (?teste): troca os passos e a história da aula de mesmo id. */
export interface Trial {
  nome: string;
  capa: Cover;
  sei: string[];
  passos: () => Step[];
  jeitos?: Record<string, Screen[][]>;
  reais?: Record<string, RealRef>;
  historia: () => Story;
}

export interface Question {
  /** órgão, ano e número do item */
  o?: string;
  a?: number | string;
  n?: number;
  /** texto do item */
  i: string;
  g: Answer;
  /** trecho do texto da prova */
  t?: string;
  /** escrita para o treino, não é da banca */
  treino?: boolean;
}

export interface Scene {
  cor: Color;
  /** o que a pessoa passa a reconhecer */
  sei: string[];
  capa: string;
  /** desenho por número do passo (sem modelo próprio) */
  passos: Record<number, string>;
  /** uma figura por opção da pergunta */
  figs?: Record<number, string[]>;
  jeitos?: Record<string, string[][]>;
  historia?: string[];
}

export interface Discipline {
  nome: string;
  fase: number;
  grupo: "básica" | "TI";
  /** o texto do assunto é a chave do progresso salvo */
  itens: string[];
}

export type Timeline = ReturnType<typeof gsap.timeline>;
/** acha os elementos da cena por seletor CSS */
export type Query = (selector: string) => Element[];

/** Uma cena de história animada: legenda, desenho SVG e movimento. */
export interface Frame {
  fala: string;
  desenho: string;
  move: (tl: Timeline, q: Query) => void;
}

export interface Story {
  /** cenas que rodam antes do passo */
  antes?: Record<number, Frame[]>;
  /** cenas junto com a resposta da pergunta */
  depois?: Record<number, Frame[]>;
}
