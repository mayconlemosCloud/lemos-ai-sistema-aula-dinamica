import { ProgressBar } from "../../components";
import { EDITAL } from "../../content";
import { countAll, STORAGE_WARNING, type SyllabusMarks } from "../../lib";

export function Summary({ marks, saved }: { marks: SyllabusMarks; saved: boolean }) {
  const total = countAll(marks, EDITAL);
  return (
    <section className="geral" aria-live="polite" id="geral">
      <strong>
        {total.studied} de {total.total} assuntos estudados
      </strong>
      <ProgressBar {...total} />
      <div className="leg">
        <span>
          <i className="e" />
          Estudei: vi a explicação
        </span>
        <span>
          <i className="s" />
          Sei: acerto questões ({total.known})
        </span>
      </div>
      {!saved && <p className="aviso">{STORAGE_WARNING}</p>}
    </section>
  );
}
