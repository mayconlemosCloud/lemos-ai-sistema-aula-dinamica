import { Fragment, useEffect } from "react";
import { useMarks } from "../../hooks/useMarks";
import { EDITAL } from "../../content";
import { DisciplinePanel } from "./DisciplinePanel";
import { openPanels } from "./openPanels";
import { Summary } from "./Summary";

const GROUPS = [
  ["básica", "Básicas: 50 questões"],
  ["TI", "De TI: 70 questões"],
] as const;

/** `open`: a disciplina que veio escolhida de Hoje; abre e rola até ela. */
export function SyllabusScreen({ open }: { open?: number }) {
  const { marks, saved, toggle } = useMarks();
  // antes de desenhar, para a disciplina já nascer aberta
  if (open !== undefined) openPanels.add(open);

  useEffect(() => {
    if (open === undefined) return;
    const timer = setTimeout(() => document.getElementById(`d${open}`)?.scrollIntoView({ block: "start" }), 60);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <div id="edital">
      <h1>Meu edital</h1>
      <Summary marks={marks} saved={saved} />
      <div id="lista">
        {GROUPS.map(([group, title]) => (
          <Fragment key={group}>
            <h2>{title}</h2>
            <div className="gr">
              {EDITAL.map(
                (discipline, i) =>
                  discipline.grupo === group && (
                    <DisciplinePanel
                      key={discipline.nome}
                      index={i}
                      discipline={discipline}
                      marks={marks}
                      onMark={toggle}
                    />
                  ),
              )}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
