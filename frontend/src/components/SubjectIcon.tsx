import { ICONS } from "../content/drawings/icons";
import { MATERIAS } from "../content/subjects";
import type { Color } from "../content/types";
import { Html } from "./Html";

interface Props {
  subject: string;
  className?: string;
  /** a cor da aula, quando é diferente da cor da matéria */
  color?: Color;
}

/** O ícone da matéria no quadrado colorido. Matéria do edital sem aula fica cinza. */
export function SubjectIcon({ subject, className = "", color: own }: Props) {
  const color = own ?? MATERIAS.find(m => m.nome === subject)?.cor ?? "cinza";
  return <Html as="span" className={`ico ${color} ${className}`.trim()} html={ICONS[subject] ?? ""} />;
}
