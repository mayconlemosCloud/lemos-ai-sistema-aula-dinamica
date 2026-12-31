import type { Frame } from "../../../content";
import { prefersReducedMotion } from "../hooks/media";
import { StoryFilm } from "./StoryFilm";

/** A história que acompanha a resposta: espera a pessoa ler antes de tocar. */
export function AnswerFilm({ frames, voice }: { frames: Frame[]; voice: { on: boolean } }) {
  return (
    <StoryFilm
      frames={frames}
      start={prefersReducedMotion() ? "frozen" : "reading"}
      readingText={() => document.querySelector("#pe .resp")!.textContent!}
      voice={voice}
    />
  );
}
