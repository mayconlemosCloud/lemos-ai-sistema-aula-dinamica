import { useState } from "react";
import { ProgressBar, SubjectIcon } from "../../components";
import type { Discipline } from "../../content/types";
import { countDiscipline, levelOf, subjectKey, type SyllabusMarks } from "../../lib";
import { openPanels } from "./openPanels";
import { SubjectRow } from "./SubjectRow";

interface Props {
  index: number;
  discipline: Discipline;
  marks: SyllabusMarks;
  onMark: (discipline: Discipline, subject: string, pressed: number) => void;
}

export function DisciplinePanel({ index, discipline, marks, onMark }: Props) {
  const [initiallyOpen] = useState(() => openPanels.has(index));
  const count = countDiscipline(marks, discipline);
  return (
    <details
      id={`d${index}`}
      open={initiallyOpen}
      onToggle={event => {
        if (event.currentTarget.open) openPanels.add(index);
        else openPanels.delete(index);
      }}
    >
      <summary>
        <SubjectIcon subject={discipline.nome} />
        <b>{discipline.nome}</b>
        <span className="q">
          {count.studied} de {count.total}
        </span>
        <ProgressBar {...count} />
      </summary>
      <ul>
        {discipline.itens.map((subject, i) => (
          <SubjectRow
            key={subject}
            id={`i${index}-${i}`}
            subject={subject}
            lessonKey={subjectKey(discipline, subject)}
            level={levelOf(marks, discipline, subject)}
            onMark={pressed => onMark(discipline, subject, pressed)}
          />
        ))}
      </ul>
    </details>
  );
}
