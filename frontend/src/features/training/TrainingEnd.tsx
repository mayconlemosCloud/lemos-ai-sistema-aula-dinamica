import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Drawing } from "../../components";
import { paths } from "../../lib";

export function TrainingEnd({ correct, total, cover }: { correct: number; total: number; cover: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current!.focus({ preventScroll: true });
    window.scrollTo?.(0, 0);
  }, []);
  return (
    <>
      <div id="passo">
        <div className="palco">
          <h1 tabIndex={-1} ref={heading}>
            Treino feito
          </h1>
          <Drawing html={cover} />
        </div>
        <div className="folha">
          <p className="txt">
            <b>
              Acertou {correct} de {total} de primeira.
            </b>
          </p>
          <p className="txt">
            {correct === total
              ? "As próximas ficam um pouco mais difíceis."
              : "O que você errou volta em outro dia, no degrau certo."}
          </p>
          <div className="fim">
            <Link to={paths.progress}>Ver como estou</Link>
            <Link className="leve" to={paths.home}>
              Voltar para Hoje
            </Link>
          </div>
        </div>
      </div>
      <div className="pe" id="pe" />
    </>
  );
}
