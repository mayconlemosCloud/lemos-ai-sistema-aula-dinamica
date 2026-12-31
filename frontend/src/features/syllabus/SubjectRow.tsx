import { Link } from "react-router";
import { LESSONS } from "../../content";
import { KNOWN, paths, STUDIED } from "../../lib";

interface Props {
  id: string;
  subject: string;
  /** chave "disciplina|assunto" */
  lessonKey: string;
  level: number;
  onMark: (pressed: number) => void;
}

export function SubjectRow({ id, subject, lessonKey, level, onMark }: Props) {
  const lesson = LESSONS.find(l => l.chaves.includes(lessonKey));
  return (
    <li id={id}>
      <span>
        {subject}
        {lesson && (
          <>
            <br />
            <Link to={paths.lesson(lesson.id)}>Abrir aula</Link>
          </>
        )}
      </span>
      <div className="m">
        <button
          className="be"
          aria-label={`Estudei: ${subject}`}
          aria-pressed={level >= STUDIED}
          onClick={() => onMark(STUDIED)}
        >
          Estudei
        </button>
        <button
          className="bs"
          aria-label={`Sei: ${subject}`}
          aria-pressed={level === KNOWN}
          onClick={() => onMark(KNOWN)}
        >
          Sei
        </button>
      </div>
    </li>
  );
}
