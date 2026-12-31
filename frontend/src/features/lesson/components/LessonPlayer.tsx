/** Toca uma sessão: escolhe o que está na tela e liga os passos à gravação e ao professor. */
import { Fragment, useEffect, useState, type MouseEvent, type ReactNode } from "react";
import type { Scene } from "../../../content";
import { useLessonEnd, type SessionEnd, type TrainingSummary } from "../hooks/useLessonEnd";
import { useLessonRun } from "../hooks/useLessonRun";
import { markWords } from "../logic/queries";
import type { Talk, TutorPort } from "../logic/tutorPort";
import type { RunStep, Session } from "../logic/types";
import { playsStory, storyBefore } from "../logic/view";
import { BodyLook } from "./BodyLook";
import { drawModel } from "./drawModel";
import { GlossaryDialog, type GlossaryEntry } from "./GlossaryDialog";
import { LessonEnd } from "./LessonEnd";
import { LessonShell } from "./LessonShell";
import { OtherWayView } from "./OtherWayView";
import { SidePanel } from "./SidePanel";
import { StepView } from "./StepView";
import { StoryStep } from "./StoryStep";

type View =
  | { kind: "story" | "step" }
  | { kind: "other"; concept: string; level: number; screen: number }
  | { kind: "recall"; explanation: RunStep }
  | SessionEnd;

export interface LessonPlayerProps {
  session: Session;
  tutor: TutorPort;
  /** a tela do fim do treino */
  trainingEnd?: (summary: TrainingSummary) => ReactNode;
}

export function LessonPlayer({ session, tutor, trainingEnd }: LessonPlayerProps) {
  const lessonRun = useLessonRun(session);
  const { run } = lessonRun;
  /* o que vale só enquanto a aula está aberta: conversas, explicações revistas, histórias vistas e a voz */
  const [memory] = useState(() => ({
    talks: new Map<RunStep, Talk>(),
    recalled: new Set<RunStep>(),
    seen: new Set<number>(),
    voice: { on: false },
  }));

  const viewForStep = (step: RunStep): View => ({
    kind: playsStory(session.story, step, memory.seen) ? "story" : "step",
  });
  const [screen, setScreen] = useState(() => ({
    view: viewForStep(run.steps[run.index]),
    id: 0,
    focus: false,
  }));
  const show = (view: View) => setScreen(s => ({ view, id: s.id + 1, focus: true }));
  const showCurrent = () => show(viewForStep(lessonRun.current().steps[lessonRun.current().index]));

  const { closing, isBusy, finish } = useLessonEnd(session, lessonRun.current, show);
  const [glossary, setGlossary] = useState<GlossaryEntry | null>(null);

  const over = screen.view.kind === "end" || screen.view.kind === "trained";
  const step = run.steps[Math.min(run.index, run.steps.length - 1)];
  const lesson = step.lesson;
  const scene: Scene = session.sceneOf(lesson);
  const title = session.mode === "treino" ? "Treino" : run.steps[0].lesson.nome;
  useEffect(() => {
    document.title = title;
  }, [title]);

  function next() {
    if (isBusy()) return;
    // o último passo continua na tela enquanto o servidor decide
    if (lessonRun.current().index + 1 >= lessonRun.current().steps.length) return void finish();
    lessonRun.next();
    showCurrent();
  }

  function back() {
    const view = screen.view;
    if (view.kind === "other") {
      if (view.screen) return show({ ...view, screen: view.screen - 1 });
      if (view.level) return show({ ...view, level: view.level - 1 });
      return showCurrent();
    }
    if (view.kind === "recall") return showCurrent();
    lessonRun.back();
    showCurrent();
  }

  const inSide = screen.view.kind === "other" || screen.view.kind === "recall";
  const canGoBack =
    !over && !closing && (inSide || (run.index > 0 && run.index < run.base && session.mode === "aula"));

  function openWord(event: MouseEvent) {
    const word = (event.target as Element).closest<HTMLElement>("#passo button.dica");
    if (word) setGlossary({ word: word.dataset.d!, inQuestion: !!word.closest(".item") });
  }

  function otherWay(concept: string) {
    lessonRun.record(step, "outro_jeito", { conceito: concept });
    show({ kind: "other", concept, level: 0, screen: 0 });
  }

  function storyDone() {
    memory.seen.add(step.k!);
    showCurrent();
  }

  function content() {
    const view = screen.view;
    switch (view.kind) {
      case "story":
        return (
          <StoryStep
            frames={storyBefore(session.story, step)!}
            color={scene.cor}
            isQuestion={!!step.op}
            voice={memory.voice}
            onDone={storyDone}
          />
        );
      case "step":
        return (
          <StepView
            step={step}
            scene={scene}
            story={session.story}
            focus={screen.focus}
            closing={closing}
            voice={memory.voice}
            tutor={session.trial || step.repeat ? undefined : tutor}
            talks={memory.talks}
            recalled={memory.recalled}
            onAnswer={lessonRun.answer}
            onNext={next}
            onOtherWay={otherWay}
            onRecall={explanation => {
              memory.recalled.add(step);
              show({ kind: "recall", explanation });
            }}
            onReplayStory={() => show({ kind: "story" })}
          />
        );
      case "other":
        return (
          <OtherWayView
            levels={lesson.jeitos![view.concept]}
            drawings={scene.jeitos?.[view.concept]}
            scene={scene}
            level={view.level}
            screen={view.screen}
            onGo={(level, screen) => show({ ...view, level, screen })}
            onUnderstood={next}
          />
        );
      case "recall": {
        const x = view.explanation;
        return (
          <SidePanel
            color={scene.cor}
            drawing={x.d ? drawModel(x.d) : (scene.passos[x.k!] ?? "")}
            title={x.t!}
            text={markWords(x.txt!, x.dicas)}
            footer={<button onClick={showCurrent}>Voltar para a pergunta</button>}
          />
        );
      }
      case "end":
        return <LessonEnd ending={view.ending} onRetry={() => void finish()} />;
      case "trained":
        return (
          <>
            <BodyLook classes={["temcena", "acabou"]} />
            {trainingEnd?.(view.summary)}
          </>
        );
    }
  }

  const bar = { index: over ? run.steps.length : run.index, total: run.steps.length };
  return (
    <>
      <LessonShell bar={bar} onBack={canGoBack ? back : undefined} onClick={openWord}>
        {/* cada tela nova é montada do zero: as animações recomeçam e nada sobra da anterior */}
        <Fragment key={screen.id}>{content()}</Fragment>
      </LessonShell>
      <GlossaryDialog entry={glossary} onClose={() => setGlossary(null)} />
    </>
  );
}
