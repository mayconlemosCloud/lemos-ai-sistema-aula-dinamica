import { Link } from "react-router";
import { EDITAL, LESSONS } from "../../content";
import { paths, readLessons, readSyllabus } from "../../lib";
import { LessonLink } from "./LessonLink";
import { lessonStatus, subjectName } from "./lessons";

/** Todas as aulas prontas, por matéria: nenhuma fica bloqueada. */
export function LessonPicker() {
  const progress = { lessons: readLessons(), marks: readSyllabus() };
  return (
    <div id="aulas">
      <Link className="volta" to={paths.home}>
        ‹ Hoje
      </Link>
      <h1>Escolha uma aula</h1>
      <p>Todas estão liberadas. As outras matérias ainda não têm aula pronta.</p>
      <div id="todas">
        {EDITAL.map(discipline => {
          const lessons = LESSONS.filter(lesson => subjectName(lesson) === discipline.nome);
          if (!lessons.length) return null;
          return (
            <section key={discipline.nome}>
              <h2>{discipline.nome}</h2>
              {lessons.map(lesson => {
                const { text, done } = lessonStatus(lesson, LESSONS, progress);
                return <LessonLink key={lesson.id} lesson={lesson} note={text} done={done} />;
              })}
            </section>
          );
        })}
      </div>
    </div>
  );
}
