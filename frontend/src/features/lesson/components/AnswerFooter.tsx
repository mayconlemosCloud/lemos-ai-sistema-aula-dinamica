import { useEffect, useRef, type ReactNode, type Ref } from "react";
import { Drawing, RichText } from "../../../components";
import { prefersReducedMotion } from "../hooks/media";
import type { RunStep } from "../logic/types";

export interface Verdict {
  choice: number;
  correct: boolean;
}

const titleOf = ({ choice, correct }: Verdict) => {
  if (correct) return "✓ Isso mesmo";
  return choice === -1 ? "Sem problema, olha só" : "✗ Ainda não";
};

/** Leva o foco (leitor de tela) e a rolagem até o resultado. */
function useReveal(behavior?: "smooth") {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    box.current?.parentElement?.scrollIntoView?.({
      block: "nearest",
      behavior: behavior && !prefersReducedMotion() ? behavior : "auto",
    });
  }, [behavior]);
  return box;
}

/** Errou: antes da explicação, o convite para pensar com o professor. */
export function TutorOffer(props: { choice: number; right: string; onTalk: () => void; onExplain: () => void }) {
  const box = useReveal();
  return (
    <div className="pe nao" id="pe">
      <div className="resp nao" tabIndex={-1} ref={box as Ref<HTMLDivElement>}>
        <b>{props.choice < 0 ? "Sem problema" : "✗ Ainda não"}</b>A resposta é{" "}
        <RichText as="b" html={props.right} />. Quer descobrir o porquê conversando?
      </div>
      <button onClick={props.onTalk}>Pensar com o professor</button>
      <button className="sec" onClick={props.onExplain}>
        Só ver a explicação
      </button>
    </div>
  );
}

export interface ExplanationProps {
  step: RunStep;
  verdict: Verdict;
  /** história que roda junto da resposta, quando fica no rodapé */
  film?: ReactNode;
  secondary?: ReactNode;
  onNext: () => void;
}

export function Explanation({ step, verdict, film, secondary, onNext }: ExplanationProps) {
  const box = useReveal("smooth");
  const tone = verdict.correct ? "sim" : "nao";
  const why = (step.item ? step.por : verdict.correct ? step.sim : step.nao) ?? "";
  const label = step.item && (step.item.treino ? "Resposta" : "Gabarito oficial");
  const key = step.item?.g === "C" ? "certo" : "errado";
  const title = titleOf(verdict);
  return (
    <div className={`pe ${tone}`} id="pe">
      {step.plain ? (
        <div className={`resp ${tone}`} tabIndex={-1} ref={box as Ref<HTMLDivElement>}>
          <b>{title}</b>
          {label}: <b>{key}</b>. {why}
        </div>
      ) : (
        // um bloco só: o primeiro <b> é o título, os da explicação ficam na linha
        <RichText
          as="div"
          className={`resp ${tone}`}
          tabIndex={-1}
          ref={box}
          html={`<b>${title}</b>${label ? `${label}: <b>${key}</b>. ` : ""}${why}`}
        />
      )}
      {film}
      {step.item && step.arte && <Drawing className="quadro arte" html={step.arte} />}
      {secondary}
      <button onClick={onNext}>Continuar</button>
    </div>
  );
}
