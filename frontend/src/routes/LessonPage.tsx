import { useState } from "react";
import { Navigate, useLocation, useParams } from "react-router";
import { LessonPlayer, lessonSession, Unavailable } from "../features/lesson";
import { TutorDialog, useTutor } from "../features/tutor";
import { paths, readLessonMode, readLessons } from "../lib";

function OpenLesson({ id, search }: { id: string; search: string }) {
  const [session] = useState(() => lessonSession({ id, ...readLessonMode(search) }, readLessons()[id]));
  const tutor = useTutor();
  if (!session) {
    return <Unavailable title="Essa aula não existe" message="Volte ao edital e escolha uma aula da lista." />;
  }
  if (!session.steps.length) return <Navigate to={paths.home} replace />;
  return (
    <>
      <LessonPlayer session={session} tutor={tutor} />
      <TutorDialog tutor={tutor} />
    </>
  );
}

export default function LessonPage() {
  const { id = "" } = useParams();
  const { search } = useLocation();
  // outra aula ou outro modo começa do zero
  return <OpenLesson key={id + search} id={id} search={search} />;
}
