import { Link } from "react-router";
import { ProgressBar, SubjectIcon } from "../../components";
import { EDITAL } from "../../content";
import { countAll, countDiscipline, currentPhase, paths, type SyllabusMarks } from "../../lib";
import { daysToExam } from "./exam";

/** Barra lateral: dias até a prova, o total do edital e as disciplinas da fase atual. */
export function SidePanel({ marks }: { marks: SyllabusMarks }) {
  const days = daysToExam();
  const total = countAll(marks, EDITAL);
  const phase = currentPhase(marks, EDITAL);
  return (
    <section id="lado">
      {days > 0 && (
        <p className="falta">
          <b>{days}</b> {days === 1 ? "dia" : "dias"} até a prova, em 18 de abril
        </p>
      )}
      <h2>
        {total.studied} de {total.total} assuntos
      </h2>
      <ProgressBar {...total} />
      <div className="mats">
        {EDITAL.map((discipline, i) => {
          if (discipline.fase !== phase) return null;
          const count = countDiscipline(marks, discipline);
          return (
            <Link key={discipline.nome} to={paths.syllabus} state={{ open: i }}>
              <SubjectIcon subject={discipline.nome} />
              <span className="n">
                <b>{discipline.nome}</b>
                <ProgressBar {...count} />
              </span>
              <small>
                {count.studied} de {count.total}
              </small>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
