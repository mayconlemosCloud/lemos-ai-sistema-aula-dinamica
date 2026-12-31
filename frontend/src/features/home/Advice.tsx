import type { Orientation } from "../../client";
import { CAUSES } from "./plan";

/** O que a IA escreveu. Sempre texto puro. */
export function Advice({ orientation }: { orientation: Orientation }) {
  const cause = CAUSES[orientation.causa];
  return (
    <>
      <p>
        <b>Por que esta agora:</b> {orientation.motivo}
      </p>
      {cause && (
        <p>
          <b>O que atrapalhou:</b> {cause}
        </p>
      )}
      <p>
        <b>Pense nisto:</b> {orientation.dica}
      </p>
      <small>Escrito por IA a partir das suas respostas. Pode errar.</small>
    </>
  );
}
