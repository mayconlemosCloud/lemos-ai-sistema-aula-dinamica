import { useEffect, useRef, useState } from "react";
import { RichText } from "../../../components";
import type { Frame } from "../../../content";
import { createStoryPlayer, type PlayerState, type StoryPlayer } from "../player/storyPlayer";

export interface StoryFilmProps {
  frames: Frame[];
  /** play: toca; frozen: último quadro; reading: parado enquanto lê a resposta, depois toca */
  start: "play" | "frozen" | "reading";
  readingText?: () => string;
  /** começa pausada (movimento reduzido) */
  startPaused?: boolean;
  voice: { on: boolean };
  onEnd?: () => void;
  onReplay?: () => void;
}

const INITIAL: PlayerState = { paused: false, pauseHidden: false, hasVoice: false, voiceOn: false };

export function StoryFilm(props: StoryFilmProps) {
  const root = useRef<HTMLDivElement>(null);
  const player = useRef<StoryPlayer>(null);
  const latest = useRef(props);
  const [state, setState] = useState(INITIAL);
  const { frames, start } = props;

  useEffect(() => {
    latest.current = props;
  });

  useEffect(() => {
    const { voice, startPaused, readingText, onReplay } = latest.current;
    const created = createStoryPlayer({
      frames,
      root: root.current!,
      voice,
      onState: setState,
      onEnd: () => latest.current.onEnd?.(),
      onReplay: onReplay && (() => latest.current.onReplay!()),
    });
    player.current = created;
    if (start === "frozen") created.freeze();
    else if (start === "reading") created.playAfterReading(readingText!());
    else {
      created.start();
      if (startPaused) created.pause(true);
    }
    return created.destroy;
  }, [frames, start]);

  return (
    <div ref={root}>
      <svg className="filme" viewBox="0 0 360 250" role="img" aria-label="História animada">
        {frames.map((frame, i) => (
          <RichText key={i} as="g" className="ato" html={frame.desenho} />
        ))}
      </svg>
      <p className="fala" aria-live="polite" />
      <div className="ctrl">
        <button data-c="pausa" hidden={state.pauseHidden} onClick={() => player.current?.togglePause()}>
          {state.paused ? "▶ Continuar" : "❚❚ Pausar"}
        </button>
        <button data-c="inicio" onClick={() => player.current?.replay()}>
          ↺ Ver de novo
        </button>
        <button data-c="voz" hidden={!state.hasVoice} onClick={() => player.current?.toggleVoice()}>
          {state.voiceOn ? "Desligar a voz" : "Ouvir a história"}
        </button>
        <i>
          {frames.map((_, i) => (
            <s key={i}>
              <b />
            </s>
          ))}
        </i>
      </div>
    </div>
  );
}
