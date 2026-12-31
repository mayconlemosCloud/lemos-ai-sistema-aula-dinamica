import { Link } from "react-router";
import type { PlanOption } from "../../client";
import { paths } from "../../lib";
import { LessonInvite } from "./LessonInvite";
import { NextSubject } from "./NextSubject";
import { OtherLesson } from "./OtherLesson";
import { ABOUT, type Top } from "./plan";

type Props = { top: Top } & Parameters<typeof NextSubject>[0];

function OptionInvite({ option }: { option: PlanOption }) {
  return (
    <LessonInvite lessonId={option.aula} about={`${ABOUT[option.tipo]} · ${option.materia}`} title={option.nome}>
      <p>{option.motivo}</p>
      <Link className="pri" to={option.link}>
        {option.botao}
      </Link>
    </LessonInvite>
  );
}

export function TopCard({ top, marks, onStudied }: Props) {
  if (top.kind === "option") return <OptionInvite option={top.option} />;
  if (top.kind === "rest")
    return (
      <LessonInvite lessonId={top.done.id} about="✓ Aula de hoje feita" title="Por hoje está bom">
        <p>Descansar também ajuda a fixar. Amanhã tem “{top.next.nome}”.</p>
        <Link className="leve" to={top.next.link}>
          Fazer mais uma aula
        </Link>
      </LessonInvite>
    );
  if (top.kind === "error")
    return (
      <div className="convite so">
        <h1>Não consegui montar o seu plano</h1>
        <p>{top.message}</p>
        {/* recarrega a página inteira: a comparação com o servidor é refeita */}
        <a className="pri" href={paths.home}>
          Tentar de novo
        </a>
        <OtherLesson />
      </div>
    );
  return <NextSubject marks={marks} onStudied={onStudied} />;
}
