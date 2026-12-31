import { LESSONS } from "../../content";
import { localDay } from "../../lib";
import { LessonLink } from "./LessonLink";
import { weekQueue, type Progress } from "./lessons";

export function WeekQueue({ progress }: { progress: Progress }) {
  return (
    <section id="semana">
      <h2>Suas aulas, uma por dia</h2>
      <ol>
        {weekQueue(LESSONS, progress, localDay()).map(({ lesson, day }) => (
          <li key={lesson.id}>
            <LessonLink lesson={lesson} note={day ?? "✓ feita"} done={!day} now={day === "hoje"} />
          </li>
        ))}
      </ol>
    </section>
  );
}
