/*
 * Toca uma história: uma coisa de cada vez. 1) só a frase, no meio da tela; 2) ela desce e o desenho aparece e
 * se move; 3) pausa com tudo parado. O ritmo de todas está em content/animation/ritmo.ts.
 */
import { gsap } from "gsap";
import { RITMO } from "../../../content/animation/ritmo";
import type { Frame } from "../../../content";
import { localVoice, speak, stopSpeaking } from "./voice";

export interface PlayerState {
  paused: boolean;
  pauseHidden: boolean;
  hasVoice: boolean;
  voiceOn: boolean;
}

export interface PlayerOptions {
  frames: Frame[];
  /** elemento com o desenho (.filme), a legenda (.fala) e a barra (.ctrl b) */
  root: HTMLElement;
  /** a escolha de ouvir vale para a aula toda */
  voice: { on: boolean };
  onState: (state: PlayerState) => void;
  onEnd?: () => void;
  /** "Ver de novo" quando o desenho está parado junto do texto */
  onReplay?: () => void;
}

interface Speech {
  then?: () => void;
}

export function createStoryPlayer({ frames, root, voice, onState, onEnd, onReplay }: PlayerOptions) {
  const acts = [...root.querySelectorAll<SVGGElement>(".ato")];
  const line = root.querySelector<HTMLElement>(".fala")!;
  const bars = [...root.querySelectorAll<HTMLElement>(".ctrl b")];
  let context: gsap.Context | undefined;
  let timeline: gsap.core.Timeline | undefined;
  let speech: Speech | null = null;
  let paused = false;
  let pauseHidden = false;
  let turn = 0;
  let clock: ReturnType<typeof setTimeout> | undefined;

  const publish = () => onState({ paused, pauseHidden, hasVoice: !!localVoice(), voiceOn: voice.on });
  const silence = () => {
    speech = null;
    stopSpeaking();
  };
  const fill = (upTo: number) => bars.forEach((bar, i) => (bar.style.transform = `scaleX(${i < upTo ? 1 : 0})`));

  function showFrame(k: number) {
    silence();
    context?.revert();
    const frame = frames[k];
    const act = acts[k];
    const mine = ++turn;
    acts.forEach((a, i) => (a.style.display = i === k ? "" : "none"));
    line.innerHTML = frame.fala; // legenda escrita por nós (src/content)
    fill(k);
    const next = () => {
      if (mine !== turn) return;
      if (k + 1 < frames.length) return showFrame(k + 1);
      paused = true;
      pauseHidden = true;
      publish();
      onEnd?.();
    };
    context = gsap.context(() => {
      timeline = gsap.timeline({ paused, onComplete: () => (speech ? (speech.then = next) : next()) });
      const stage = root.querySelector(".filme")!.getBoundingClientRect();
      const caption = line.getBoundingClientRect();
      const reading = RITMO.frase + line.textContent!.length * RITMO.letra;
      const movement = gsap.timeline();
      frame.move(movement, selector => [...act.querySelectorAll(selector)]);
      movement.timeScale(RITMO.movimento);
      const toCenter = stage.top + stage.height / 2 - caption.top - caption.height / 2;
      timeline
        .from(line, { opacity: 0, duration: 0.3 }, 0)
        .fromTo(line, { y: toCenter }, { y: 0, duration: RITMO.desce, ease: "power2.inOut" }, reading)
        .fromTo(act, { opacity: 0 }, { opacity: 1, duration: 0.4 }, reading + RITMO.desce * 0.6)
        .add(movement, reading + RITMO.desce);
      const length = timeline.duration() + RITMO.pausa;
      timeline.to(bars[k], { scaleX: 1, duration: length, ease: "none" }, 0);
    }, act);
    const spoken = voice.on && !paused ? localVoice() : undefined;
    if (spoken) {
      const mySpeech: Speech = {};
      speech = mySpeech;
      speak(line.textContent!, spoken, () => {
        if (speech !== mySpeech) return;
        speech = null;
        mySpeech.then?.();
      });
    }
    publish();
  }

  function pause(value: boolean) {
    paused = value;
    gsap.globalTimeline.paused(value);
    timeline?.paused(value);
    if (speech) window.speechSynthesis[value ? "pause" : "resume"]();
    publish();
  }

  function start() {
    clearTimeout(clock);
    gsap.globalTimeline.paused(false);
    paused = false;
    pauseHidden = false;
    showFrame(0);
  }

  /** Último quadro, parado. */
  function freeze() {
    showFrame(frames.length - 1);
    silence();
    turn++;
    timeline!.pause(timeline!.duration() * 0.999, false);
    fill(frames.length);
    pauseHidden = true;
    publish();
  }

  const replay = () => (onReplay ? onReplay() : start());

  if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = publish;

  return {
    start,
    freeze,
    pause,
    replay,
    togglePause: () => pause(!paused),
    /** há um texto para ler ao lado: o desenho fica parado e só toca depois do tempo de leitura */
    playAfterReading(text: string) {
      freeze();
      clock = setTimeout(start, 1000 * (RITMO.frase + text.length * RITMO.letra));
    },
    toggleVoice() {
      voice.on = !voice.on;
      if (voice.on) return replay();
      const current = speech;
      silence();
      current?.then?.();
      publish();
    },
    destroy() {
      clearTimeout(clock);
      silence();
      turn++;
      context?.revert();
      context = undefined;
      gsap.globalTimeline.paused(false);
      if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = null;
    },
  };
}

export type StoryPlayer = ReturnType<typeof createStoryPlayer>;
