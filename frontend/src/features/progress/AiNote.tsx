import { useState } from "react";
import type { Concept } from "../../client";
import { dayMonth } from "./overview";

interface Props {
  note: NonNullable<Concept["anotacao"]>;
  onDisagree: (noteId: number) => Promise<void>;
}

/** A frase da IA, sempre com a prova. Texto puro. */
export function AiNote({ note, onDisagree }: Props) {
  const [erasing, setErasing] = useState(false);

  async function erase() {
    setErasing(true);
    await onDisagree(note.id);
    setErasing(false);
  }

  return (
    <div className="an">
      <p>{note.texto}</p>
      <small>Anotado por IA em {dayMonth(note.desde)}. Pode errar.</small>
      <details>
        <summary>De onde ele tirou isso?</summary>
        <ul>
          {note.provas.map((proof, i) => (
            <li key={i}>
              {dayMonth(proof.dia)}: “{proof.pergunta}”<br />
              Você marcou <b>{proof.marcou}</b>. Era <b>{proof.certa}</b>.
            </li>
          ))}
        </ul>
      </details>
      <button className="liga" disabled={erasing} onClick={() => void erase()}>
        Não é isso, pode apagar
      </button>
    </div>
  );
}
