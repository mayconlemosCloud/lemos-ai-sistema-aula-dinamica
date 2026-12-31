import type { ReactNode } from "react";
import { Drawing } from "../../components";
import { SCENES } from "../../content";
import { daysToExam, longDate } from "./exam";
import { OtherLesson } from "./OtherLesson";

interface Props {
  lessonId: string;
  about: string;
  title: string;
  children: ReactNode;
}

/** A capa da aula com a data, e o convite ao lado. */
export function LessonInvite({ lessonId, about, title, children }: Props) {
  const scene = SCENES[lessonId];
  const days = daysToExam();
  return (
    <>
      <div className={`capa ${scene?.cor ?? ""}`}>
        <div className="dia">
          <b>{longDate()}</b>
          {days > 0 && <span>{days === 1 ? "falta 1 dia" : `faltam ${days} dias`}</span>}
        </div>
        {scene && <Drawing html={scene.capa} />}
      </div>
      <div className="convite">
        <p className="sobre">{about}</p>
        <h1>{title}</h1>
        {children}
        <OtherLesson />
      </div>
    </>
  );
}
