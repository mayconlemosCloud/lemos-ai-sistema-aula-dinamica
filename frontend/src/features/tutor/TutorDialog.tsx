/** A conversa na tela. Todo texto aqui (aluno, IA, servidor) é texto puro. */
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { canSend, quickReplies, THINKING, type Line } from "./conversation";
import type { Active, TutorController } from "./controller";

function Speech({ line, onRate }: { line: Line; onRate: (helped: boolean) => void }) {
  return (
    <div className={line.from}>
      {line.label && <b>{line.label}</b>}
      <p>{line.text}</p>
      {line.call !== undefined && (
        <div className="nota">
          {line.rated ? (
            <small>Anotado, obrigado.</small>
          ) : (
            <>
              <button onClick={() => onRate(true)}>Ajudou</button>
              <button onClick={() => onRate(false)}>Não ajudou</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

interface BodyProps {
  tutor: TutorController;
  active: Active;
  onLeave: () => void;
}

function Body({ tutor, active, onLeave }: BodyProps) {
  const { talk, style, focus } = active;
  const conversation = talk.data;
  const [text, setText] = useState(conversation.draft);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const leave = useRef<HTMLButtonElement>(null);
  const { thinking, draft, lines } = conversation;
  // o que falhou volta para o campo
  const [lastDraft, setLastDraft] = useState(draft);
  if (draft !== lastDraft) {
    setLastDraft(draft);
    setText(draft);
  }

  useEffect(() => {
    list.current!.scrollTop = list.current!.scrollHeight;
  }, [lines.length, thinking]);
  useEffect(() => {
    if (focus?.on === "leave") leave.current!.focus();
    else if (focus && window.matchMedia?.("(hover:hover)").matches) input.current!.focus();
  }, [focus?.turn, focus?.on]); // eslint-disable-line react-hooks/exhaustive-deps

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!canSend(conversation, text)) return;
    setText("");
    tutor.send(text);
  }

  return (
    <>
      <p className="sobre">{style.about}</p>
      <div id="falas" aria-live="polite" ref={list}>
        <div className="papo">
          {lines.map(line => (
            <Speech key={line.id} line={line} onRate={helped => tutor.rate(line.call!, helped)} />
          ))}
          {thinking && (
            <div className="dele">
              <p>{THINKING}</p>
            </div>
          )}
        </div>
      </div>
      <form onSubmit={submit}>
        <div id="rapidas">
          {quickReplies(conversation, style.quick).map(reply => (
            <button key={reply} type="button" disabled={thinking} onClick={() => tutor.send(reply)}>
              {reply}
            </button>
          ))}
        </div>
        <div className="linha">
          <input
            id="escreve"
            ref={input}
            maxLength={600}
            autoComplete="off"
            aria-label="Sua mensagem"
            placeholder="Escreva do seu jeito"
            value={text}
            disabled={thinking}
            onChange={e => setText(e.target.value)}
          />
          <button className="vai" disabled={thinking}>
            Enviar
          </button>
        </div>
        <button type="button" className="sai" ref={leave} onClick={onLeave}>
          {style.leave}
        </button>
      </form>
    </>
  );
}

export function TutorDialog({ tutor }: { tutor: TutorController }) {
  const { active } = useSyncExternalStore(tutor.subscribe, tutor.snapshot);
  const dialog = useRef<HTMLDialogElement>(null);
  const talk = active?.talk;

  useEffect(() => {
    const box = dialog.current!;
    if (talk && !box.open) box.showModal();
    else if (!talk && box.open) box.close();
  }, [talk]);

  return (
    <dialog
      id="conversa"
      ref={dialog}
      aria-labelledby="ct"
      className={active?.done ? "pronta" : ""}
      onClose={tutor.close}
    >
      <div className="topo">
        <h2 id="ct">Seu professor</h2>
        <button className="x" aria-label="Fechar a conversa" onClick={tutor.close}>
          ×
        </button>
      </div>
      {active && <Body tutor={tutor} active={active} onLeave={() => tutor.leave(() => dialog.current!.close())} />}
    </dialog>
  );
}
