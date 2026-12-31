import { useState } from "react";
import { useSearchParams } from "react-router";
import type { TrainingQuestion } from "../client";
import { LessonPlayer, LessonShell, trainingSession, trainingSteps, Unavailable } from "../features/lesson";
import { NOTHING_LEFT, TrainingEnd, useTrainingQuestions } from "../features/training";
import { TutorDialog, useTutor } from "../features/tutor";

const EMPTY_TITLE = "Sem questões agora";

function OpenTraining({ questions }: { questions: TrainingQuestion[] }) {
  const [steps] = useState(() => trainingSteps(questions));
  const [session] = useState(() => trainingSession(steps));
  const tutor = useTutor();
  if (!steps.length) return <Unavailable title={EMPTY_TITLE} message={NOTHING_LEFT} />;
  return (
    <>
      <LessonPlayer session={session} tutor={tutor} trainingEnd={summary => <TrainingEnd {...summary} />} />
      <TutorDialog tutor={tutor} />
    </>
  );
}

function LoadTraining({ concept }: { concept: string | null }) {
  const load = useTrainingQuestions(concept);
  if (load.status === "loading") return <LessonShell />;
  if (load.status === "failed") return <Unavailable title={EMPTY_TITLE} message={load.message} />;
  return <OpenTraining questions={load.questions} />;
}

export default function TrainingPage() {
  const concept = useSearchParams()[0].get("c");
  return <LoadTraining key={concept} concept={concept} />;
}
