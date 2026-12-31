import { EDITAL } from "../../content";
import type { Discipline } from "../../content/types";
import { nextSubject, type SyllabusMarks } from "../../lib";
import { OtherLesson } from "./OtherLesson";

interface Props {
  marks: SyllabusMarks;
  onStudied: (discipline: Discipline, subject: string) => void;
}

/** Sem aula no plano: o próximo assunto do edital, para marcar à mão. */
export function NextSubject({ marks, onStudied }: Props) {
  const next = nextSubject(marks, EDITAL);
  if (!next)
    return (
      <div className="convite so">
        <h1>Você já estudou todos os assuntos do edital.</h1>
      </div>
    );
  return (
    <div className="convite so">
      <p className="sobre">Próximo assunto · {next.discipline.nome}</p>
      <h1>{next.subject}</h1>
      <p>As aulas prontas acabaram. A deste assunto ainda não foi feita.</p>
      <button className="pri" id="ok" onClick={() => onStudied(next.discipline, next.subject)}>
        Já estudei este
      </button>
      <OtherLesson />
    </div>
  );
}
