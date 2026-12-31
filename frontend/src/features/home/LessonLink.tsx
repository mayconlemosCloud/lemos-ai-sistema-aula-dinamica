import { Link } from "react-router";
import { SubjectIcon } from "../../components";
import { SCENES } from "../../content";
import type { Lesson } from "../../content/types";
import { paths } from "../../lib";
import { subjectName } from "./lessons";

interface Props {
  lesson: Lesson;
  note: string;
  done: boolean;
  /** a de hoje */
  now?: boolean;
}

export function LessonLink({ lesson, note, done, now }: Props) {
  return (
    <Link to={paths.lesson(lesson.id)}>
      <SubjectIcon subject={subjectName(lesson)} color={SCENES[lesson.id]?.cor} className={now ? "agora" : ""} />
      <span className="n">
        <b>{lesson.nome}</b>
        <small className={done ? "feita" : undefined}>{note}</small>
      </span>
    </Link>
  );
}
