import { ConceptCard } from "./ConceptCard";
import { GROUPS, rhythm } from "./overview";
import { useOverview } from "./useOverview";

export function ProgressScreen() {
  const { overview, error, disagree } = useOverview();
  return (
    <div id="estou">
      <h1>Como estou</h1>
      <p id="ritmo">{error ?? (overview && rhythm(overview))}</p>
      <div id="fichas" aria-live="polite">
        {overview &&
          GROUPS.filter(([group]) => overview[group].length).map(([group, title, explanation]) => (
            <section key={group}>
              <h2>
                {title} · {overview[group].length}
              </h2>
              <p className="expl">{explanation}</p>
              <div className="gc">
                {overview[group].map(concept => (
                  <ConceptCard key={concept.id} concept={concept} onDisagree={disagree} />
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}
