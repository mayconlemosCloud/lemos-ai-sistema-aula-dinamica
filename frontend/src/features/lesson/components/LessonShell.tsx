import type { MouseEvent, ReactNode } from "react";
import { Link } from "react-router";
import { paths } from "../../../lib";

export interface Bar {
  index: number;
  total: number;
}

export interface LessonShellProps {
  bar?: Bar;
  onBack?: () => void;
  onClick?: (event: MouseEvent) => void;
  children?: ReactNode;
}

/** Cabeçalho fixo (sair, andamento, voltar) e o espaço do passo. */
export function LessonShell({ bar, onBack, onClick, children }: LessonShellProps) {
  return (
    <main onClick={onClick}>
      <div className="cab">
        <Link to={paths.home} aria-label="Sair da aula. O lugar fica guardado.">
          ×
        </Link>
        <i
          id="barra"
          role="progressbar"
          aria-label="Andamento da aula"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={bar && Math.round((100 * bar.index) / bar.total)}
        >
          {bar && Array.from({ length: bar.total }, (_, k) => <s key={k} className={k < bar.index ? "f" : ""} />)}
        </i>
        <button id="volta" aria-label="Voltar um passo" hidden={!onBack} onClick={onBack}>
          ‹
        </button>
      </div>
      {children}
    </main>
  );
}
