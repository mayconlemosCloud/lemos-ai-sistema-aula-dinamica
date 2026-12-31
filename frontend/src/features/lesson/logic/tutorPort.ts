/** O que a aula precisa do professor. Quem liga as duas telas é a página (routes). */
export interface Talk {
  /** maior pista que o aluno já viu */
  readonly hint: number;
}

export interface TalkStyle {
  /** a pergunta sobre a qual se conversa (texto puro) */
  about: string;
  /** primeira fala do professor */
  opening?: string;
  /** pedido que vai sozinho ao abrir */
  ask?: string;
  quick: string[];
  leave: string;
}

export interface TutorPort {
  createTalk(info: { question: string; moment: "antes" | "depois"; answerId?: string }): Talk;
  open(talk: Talk, style: TalkStyle, onLeave: () => void): void;
}
