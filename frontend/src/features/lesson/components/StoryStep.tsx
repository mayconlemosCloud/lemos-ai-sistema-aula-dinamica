import { useEffect } from "react";
import type { Color, Frame } from "../../../content";
import { prefersReducedMotion } from "../hooks/media";
import { useStepFocus } from "../hooks/useStepFocus";
import { BodyLook } from "./BodyLook";
import { StoryFilm } from "./StoryFilm";

export interface StoryStepProps {
  frames: Frame[];
  color: Color;
  isQuestion: boolean;
  voice: { on: boolean };
  onDone: () => void;
}

/** A história em tela cheia, antes do passo. Espaço pausa. */
export function StoryStep({ frames, color, isQuestion, voice, onDone }: StoryStepProps) {
  useStepFocus(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || (e.target as Element).tagName === "BUTTON") return;
      e.preventDefault();
      document.querySelector<HTMLButtonElement>('[data-c="pausa"]')?.click();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <BodyLook classes={["temcena", "vendo"]} color={color} />
      <div id="passo">
        <div className="palco">
          <div id="filme">
            <StoryFilm
              frames={frames}
              start="play"
              startPaused={prefersReducedMotion()}
              voice={voice}
              onEnd={onDone}
            />
          </div>
          <button className="pular" onClick={onDone}>
            {isQuestion ? "Pular para a pergunta" : "Pular a história"}
          </button>
        </div>
      </div>
      <div className="pe" id="pe" />
    </>
  );
}
