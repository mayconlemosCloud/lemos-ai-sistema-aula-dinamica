import { Link } from "react-router";
import type { Concept } from "../../client";
import { paths } from "../../lib";
import { AiNote } from "./AiNote";
import { dayMonth } from "./overview";

const STEPS = [1, 2, 3, 4];

interface Props {
  concept: Concept;
  onDisagree: (noteId: number) => Promise<void>;
}

export function ConceptCard({ concept, onDisagree }: Props) {
  const { tendencia: trend, anotacao: note, venceu: beaten } = concept;
  return (
    <article className="conc">
      <h3>{concept.nome}</h3>
      <small>{concept.aula}</small>
      <div className="deg">
        {STEPS.map(step => (
          <i key={step} className={step <= concept.grau ? "on" : ""} />
        ))}
        <span>degrau {concept.grau} de 4</span>
      </div>
      <p>
        Acertou {concept.certas} de {concept.respostas}. Última vez em {dayMonth(concept.ultima)}.
      </p>
      {concept.esqueceu && <p>Você já sabia e esqueceu. Uma revisão resolve.</p>}
      {trend && (
        <p>
          No começo, {trend.antes} de {trend.de}. Agora, {trend.agora} de {trend.de}.
        </p>
      )}
      {note && <AiNote key={note.id} note={note} onDisagree={onDisagree} />}
      {beaten && (
        <p className="feita">
          ✓ Superado em {dayMonth(beaten.ate)}: {beaten.texto}
        </p>
      )}
      {concept.treina && concept.estado !== "firmou" && (
        <Link className="liga" to={paths.training(concept.id)}>
          Treinar só isto
        </Link>
      )}
    </article>
  );
}
