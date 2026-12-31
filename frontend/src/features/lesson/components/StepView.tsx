/** Um passo da fila: desenho, texto e, se for pergunta, a resposta e o que vem depois dela. */
import { useRef, useState, type ReactNode } from "react";
import { Drawing } from "../../../components";
import { MODELS, type Scene, type Story } from "../../../content";
import { isWide } from "../hooks/media";
import { useStepFocus } from "../hooks/useStepFocus";
import {
  chosenText,
  conceptOf,
  explanationBehind,
  HINT_REQUEST,
  optionsOf,
  questionKey,
  questionText,
  talkOpening,
} from "../logic/question";
import type { Talk, TutorPort } from "../logic/tutorPort";
import type { RunStep } from "../logic/types";
import { stageKind, storyAfter, storyBefore } from "../logic/view";
import { BodyLook } from "./BodyLook";
import { drawModel } from "./drawModel";
import { AnswerFilm } from "./AnswerFilm";
import { AnswerArea, HelpLinks, Options, type AnswerAreaProps, type Phase } from "./QuestionView";
import { SecondaryButton } from "./SecondaryButton";
import { RealQuestion, TextStep } from "./StepContent";
import { StoryFilm } from "./StoryFilm";

export interface StepViewProps {
  step: RunStep;
  scene: Scene;
  story: Story;
  focus: boolean;
  /** esperando o fim: o rodapé some para o segundo toque não contar */
  closing: boolean;
  voice: { on: boolean };
  /** sem professor na aula em teste e na repetição */
  tutor?: TutorPort;
  talks: Map<RunStep, Talk>;
  recalled: Set<RunStep>;
  onAnswer: (correct: boolean, chosen: string | null, hint: number) => string | undefined;
  onNext: () => void;
  onOtherWay: (concept: string) => void;
  onRecall: (explanation: RunStep) => void;
  onReplayStory: () => void;
}

export function StepView(props: StepViewProps) {
  const { step, scene, story, voice, tutor, talks } = props;
  const heading = useStepFocus(props.focus);
  const firstOption = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>({ at: "asking" });
  // dois toques não respondem duas vezes
  const answered = useRef(false);

  const isQuestion = !!(step.item || step.op);
  const concept = conceptOf(step);
  const kind = stageKind(story, step);
  const after = storyAfter(story, step);
  const explained = phase.at === "explained";
  const filmOnStage = explained && !!after && isWide();
  const hasOtherWay = (name?: string): name is string => !!(name && step.lesson.jeitos?.[name]);

  const learned = explanationBehind(step);

  /* a conversa de cada pergunta continua se ele voltar um passo */
  const hintTalk = () => {
    const talk = talks.get(step) ?? tutor!.createTalk({ question: questionKey(step), moment: "antes" });
    talks.set(step, talk);
    return talk;
  };
  /* depois do erro, uma conversa nova, ligada à resposta */
  const afterTalk = useRef<Talk>(null);

  function choose(choice: number) {
    if (answered.current) return;
    answered.current = true;
    const correct = choice === optionsOf(step).right;
    const hint = Math.max(tutor ? (talks.get(step)?.hint ?? 0) : 0, props.recalled.has(step) ? 1 : 0);
    const answerId = props.onAnswer(correct, chosenText(step, choice), hint);
    const verdict = { choice, correct };
    if (correct || !tutor) return setPhase({ at: "explained", verdict });
    afterTalk.current = tutor.createTalk({ question: questionKey(step), moment: "depois", answerId });
    setPhase({ at: "offer", verdict });
  }

  const explain = () => phase.at === "offer" && setPhase({ at: "explained", verdict: phase.verdict });

  function talkAfter() {
    if (phase.at !== "offer") return;
    const style = { about: questionText(step), ...talkOpening(chosenText(step, phase.verdict.choice)) };
    tutor!.open(afterTalk.current!, style, explain);
  }

  const askHint = () =>
    tutor!.open(hintTalk(), { about: questionText(step), ...HINT_REQUEST }, () => firstOption.current?.focus());

  const otherWayButton = (name: string) => (
    <SecondaryButton label="Explica de outro jeito" onClick={() => props.onOtherWay(name)} />
  );

  const answers = isQuestion && (
    <>
      <Options step={step} scene={scene} phase={phase} onChoose={choose} firstOption={firstOption} />
      {phase.at === "asking" && (
        <HelpLinks
          onRecall={learned && (() => props.onRecall(learned))}
          onHint={tutor && askHint}
          onUnknown={() => choose(-1)}
        />
      )}
    </>
  );

  let stage: ReactNode;
  if (filmOnStage) stage = (
      <div id="filme">
        <AnswerFilm frames={after!} voice={voice} />
      </div>
    );
  else if (kind === "sentence")
    stage = (
      <>
        <Drawing html={MODELS.frases(...(step.d!.slice(1) as Parameters<typeof MODELS.frases>))} />
        <div className="ctrl">
          <button id="denovo" onClick={props.onReplayStory}>
            ↺ Ver a história
          </button>
        </div>
      </>
    );
  else if (kind === "film")
    stage = (
      <div id="filme">
        <StoryFilm frames={storyBefore(story, step)!} start="frozen" voice={voice} onReplay={props.onReplayStory} />
      </div>
    );
  else {
    const html = step.blocos ? scene.capa : step.d ? drawModel(step.d) : (scene.passos[step.k!] ?? "");
    stage = <Drawing html={html} />;
  }

  const classes = [isQuestion ? "pergunta" : "temcena", ...(kind === "film" || filmOnStage ? ["comfilme"] : [])];

  let footer: ReactNode;
  if (props.closing) footer = <div className="pe" id="pe" />;
  else if (isQuestion) {
    const answerProps: AnswerAreaProps = {
      step,
      phase,
      storyAfter: after,
      filmOnStage,
      voice,
      secondary:
        phase.at === "explained" && !phase.verdict.correct && hasOtherWay(concept) && otherWayButton(concept),
      onTalk: talkAfter,
      onExplain: explain,
      onNext: props.onNext,
    };
    footer = <AnswerArea {...answerProps} />;
  } else
    footer = (
      <div className="pe" id="pe">
        {hasOtherWay(step.jeito) && otherWayButton(step.jeito)}
        <button onClick={props.onNext}>{step.bt}</button>
      </div>
    );

  return (
    <>
      <BodyLook classes={classes} color={scene.cor} />
      <div id="passo" className={step.item ? "real" : ""}>
        {step.item ? (
          <RealQuestion step={step} heading={heading} answers={answers} />
        ) : (
          <TextStep
            step={step}
            heading={heading}
            stage={stage}
            answers={answers}
          />
        )}
      </div>
      {footer}
    </>
  );
}
