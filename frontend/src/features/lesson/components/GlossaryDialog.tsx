import { useEffect, useRef } from "react";
import { RichText } from "../../../components";
import { PALAVRAS } from "../../../content";

export interface GlossaryEntry {
  word: string;
  /** a palavra estava no texto da questão */
  inQuestion: boolean;
}

/** A gaveta com o significado da palavra pontilhada. */
export function GlossaryDialog({ entry, onClose }: { entry: GlossaryEntry | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (entry && !dialog.current!.open) dialog.current!.showModal();
  }, [entry]);
  const close = () => dialog.current!.close();
  return (
    <dialog
      id="gaveta"
      ref={dialog}
      aria-labelledby="gt"
      onClose={onClose}
      onClick={e => e.target === dialog.current && close()}
    >
      <h2 id="gt">{entry?.word}</h2>
      <RichText as="p" id="gx" html={(entry && PALAVRAS[entry.word]) || ""} />
      <button id="gf" onClick={close}>
        {entry?.inQuestion ? "Voltar para a questão" : "Voltar para a aula"}
      </button>
    </dialog>
  );
}
