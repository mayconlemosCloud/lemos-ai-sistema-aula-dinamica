/** Um passo com pergunta: opções, pedidos de ajuda, resposta, convite ao professor e explicação. */
import type { ReactNode, Ref } from "react";
import { Drawing, RichText } from "../../../components";
import type { Frame, Scene } from "../../../content";
import { optionsOf } from "../logic/question";
import type { RunStep } from "../logic/types";
import { AnswerFilm } from "./AnswerFilm";
import { Explanation, TutorOffer, type Verdict } from "./AnswerFooter";

export type Phase = { at: "asking" } | { at: "offer" | "explained"; verdict: Verdict };

export interface OptionsProps {
  step: RunStep;
  scene: Scene;
  phase: Phase;
  onChoose: (choice: number) => void;
  firstOption: Ref<HTMLButtonElement>;
}

export function Options({ step, scene, phase, onChoose, firstOption }: OptionsProps) {
  const { options, right } = optionsOf(step);
  const figures = step.item ? undefined : scene.figs?.[step.k!];
  const kind = step.item ? "dupla" : figures ? "figs" : step.codigo ? "cod2" : "";
  const verdict = phase.at === "asking" ? undefined : phase.verdict;
  const mark = (j: number) => {
    if (!verdict) return undefined;
    if (j === right) return "certa";
    return j === verdict.choice ? "errada" : undefined;
  };
  return (
    <div className={`op ${kind}`}>
      {options.map((option, j) => (
        <button
          key={j}
          ref={j === 0 ? firstOption : undefined}
          className={mark(j)}
          disabled={!!verdict}
          onClick={() => onChoose(j)}
        >
          {figures ? (
            <>
              <Drawing as="span" html={figures[j]} />
              <RichText html={option} />
            </>
          ) : (
            <RichText html={option} style={{ display: "contents" }} />
          )}
        </button>
      ))}
    </div>
  );
}

export function HelpLinks(props: { onRecall?: () => void; onHint?: () => void; onUnknown: () => void }) {
  return (
    <div className="ajuda">
      {props.onRecall && (
        <button className="naosei" id="relembrar" onClick={props.onRecall}>
          Rever a explicação
        </button>
      )}
      {props.onHint && (
        <button className="naosei" id="pista" onClick={props.onHint}>
          Quero uma pista
        </button>
      )}
      <button className="naosei" onClick={props.onUnknown}>
        Não sei ainda
      </button>
    </div>
  );
}

export interface AnswerAreaProps {
  step: RunStep;
  phase: Phase;
  storyAfter?: Frame[];
  /** a história da resposta vai no palco (tela larga) ou no rodapé */
  filmOnStage: boolean;
  voice: { on: boolean };
  secondary?: ReactNode;
  onTalk: () => void;
  onExplain: () => void;
  onNext: () => void;
}

export function AnswerArea({ step, phase, ...props }: AnswerAreaProps) {
  if (phase.at === "asking") return <div className="pe" id="pe" />;
  const { options, right } = optionsOf(step);
  if (phase.at === "offer")
    return (
      <TutorOffer
        choice={phase.verdict.choice}
        right={options[right]}
        onTalk={props.onTalk}
        onExplain={props.onExplain}
      />
    );
  const film = props.storyAfter && !props.filmOnStage && (
    <div id="certo"><AnswerFilm frames={props.storyAfter} voice={props.voice} /></div>
  );
  return (
    <Explanation
      step={step}
      verdict={phase.verdict}
      film={film}
      secondary={props.secondary}
      onNext={props.onNext}
    />
  );
}
