import { Fragment } from "react";
import { Link } from "react-router";
import { paths, type PlanResult } from "../../lib";
import { Advice } from "./Advice";
import { canAsk, laterOptions, showsProfessor } from "./plan";
import { askProfessor, type Advice as AdviceState } from "./professorStore";

function Ask({ status, message }: AdviceState) {
  const text =
    status === "thinking"
      ? "Lendo as suas respostas… pode levar um minuto."
      : status === "failed"
        ? message
        : "Ele lê o que você errou e diz por onde ir.";
  return (
    <>
      <p>{text}</p>
      <button className="leve" id="pedir" disabled={status === "thinking"} onClick={() => void askProfessor()}>
        {status === "failed" ? "Tentar de novo" : "O que eu estudo agora?"}
      </button>
    </>
  );
}

function Training({ count }: { count: number }) {
  return (
    <>
      <p>
        <b>Treino no seu nível.</b> {count} {count === 1 ? "questão" : "questões"} do que você já estudou, da mais
        fácil para a mais difícil.
      </p>
      <Link className="leve" to={paths.training()}>
        Treinar agora
      </Link>
    </>
  );
}

export function ProfessorCard({ plan, advice }: { plan: PlanResult; advice: AdviceState }) {
  const visible = showsProfessor(plan);
  const later = laterOptions(plan, advice.orientation);
  return (
    <section id="prof" aria-live="polite" hidden={!visible}>
      {visible && (
        <>
          <h2>Seu professor</h2>
          {advice.orientation ? (
            <Advice orientation={advice.orientation} />
          ) : (
            canAsk(plan) && <Ask {...advice} />
          )}
          {plan.treino > 0 && <Training count={plan.treino} />}
          {later.length > 0 && (
            <p className="dep">
              <b>Depois:</b>{" "}
              {later.map((option, i) => (
                <Fragment key={option.link}>
                  {i > 0 && " · "}
                  <Link to={option.link}>{option.nome}</Link>
                </Fragment>
              ))}
            </p>
          )}
        </>
      )}
    </section>
  );
}
