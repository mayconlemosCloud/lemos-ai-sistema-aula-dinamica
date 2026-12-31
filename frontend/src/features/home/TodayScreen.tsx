import { useMarks } from "../../hooks/useMarks";
import { LESSONS } from "../../content";
import type { Discipline } from "../../content/types";
import { readLessons, STUDIED } from "../../lib";
import { topOfToday } from "./plan";
import { ProfessorCard } from "./ProfessorCard";
import { resetAdvice, useAdvice } from "./professorStore";
import { SidePanel } from "./SidePanel";
import { TopCard } from "./TopCard";
import { usePlan } from "./usePlan";
import { WeekQueue } from "./WeekQueue";

export function TodayScreen() {
  const { plan, reload } = usePlan();
  const { marks, toggle } = useMarks();
  const advice = useAdvice();

  function markStudied(discipline: Discipline, subject: string) {
    toggle(discipline, subject, STUDIED);
    resetAdvice();
    reload();
  }

  // como antes, a tela só aparece quando o plano chega
  if (!plan) return <div id="hoje" />;
  return (
    <div id="hoje">
      <section id="prox">
        <TopCard top={topOfToday(plan, LESSONS, advice.orientation)} marks={marks} onStudied={markStudied} />
      </section>
      <ProfessorCard plan={plan} advice={advice} />
      <WeekQueue progress={{ lessons: readLessons(), marks }} />
      <SidePanel marks={marks} />
    </div>
  );
}
