import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Frame } from "../../../content";
import { createStoryPlayer, type PlayerState } from "./storyPlayer";

/* GSAP de mentira: o teste decide quando cada cena termina */
const gsapMock = vi.hoisted(() => {
  const made: { paused: boolean; onComplete?: () => void; at?: number }[] = [];
  const revert = vi.fn();
  const global = { paused: vi.fn() };
  const timeline = (vars: { paused?: boolean; onComplete?: () => void } = {}) => {
    const data = { paused: !!vars.paused, onComplete: vars.onComplete } as (typeof made)[number];
    if (vars.onComplete) made.push(data);
    const tl: Record<string, unknown> = {
      duration: () => 4,
      timeScale: () => tl,
      paused: (value: boolean) => ((data.paused = value), tl),
      pause: (at: number) => ((data.paused = true), (data.at = at), tl),
    };
    for (const name of ["from", "fromTo", "to", "add", "set"]) tl[name] = () => tl;
    return tl;
  };
  return { made, revert, global, timeline, context: (f: () => void) => (f(), { revert }) };
});
vi.mock("gsap", () => ({
  gsap: { timeline: gsapMock.timeline, context: gsapMock.context, globalTimeline: gsapMock.global },
}));

const frames: Frame[] = ["um", "<b>dois</b>"].map(fala => ({ fala, desenho: "", move: vi.fn() }));
const scene = () => gsapMock.made.at(-1)!;
const spoken: { text: string; onend?: () => void }[] = [];
const speech = {
  getVoices: vi.fn(() => [{ lang: "pt-BR", localService: true }]),
  speak: vi.fn(u => spoken.push(u)),
  cancel: vi.fn(),
  pause: vi.fn(),
  resume: vi.fn(),
  onvoiceschanged: null as unknown,
};

function build(options: { voice?: boolean; onReplay?: () => void } = {}) {
  const root = document.createElement("div");
  root.innerHTML =
    '<svg class="filme"><g class="ato"></g><g class="ato"></g></svg><p class="fala"></p>' +
    '<div class="ctrl"><i><s><b></b></s><s><b></b></s></i></div>';
  const onState = vi.fn<(s: PlayerState) => void>();
  const onEnd = vi.fn();
  const voice = { on: !!options.voice };
  const player = createStoryPlayer({ frames, root, voice, onState, onEnd, onReplay: options.onReplay });
  const caption = () => root.querySelector(".fala")!.textContent;
  const bars = () => [...root.querySelectorAll<HTMLElement>(".ctrl b")].map(b => b.style.transform);
  const shown = () => [...root.querySelectorAll<HTMLElement>(".ato")].map(a => a.style.display !== "none");
  const state = () => onState.mock.lastCall![0];
  return { player, voice, onEnd, caption, bars, shown, state };
}

beforeEach(() => {
  gsapMock.made.length = 0;
  spoken.length = 0;
  vi.stubGlobal("speechSynthesis", speech);
  vi.stubGlobal(
    "SpeechSynthesisUtterance",
    class {
      constructor(public text: string) {}
    },
  );
  Object.values(speech).forEach(f => vi.isMockFunction(f) && f.mockClear());
});

describe("tocador de histórias", () => {
  it("toca uma cena depois da outra e avisa o fim", () => {
    const t = build();
    t.player.start();
    expect(t.caption()).toBe("um");
    expect(t.shown()).toEqual([true, false]);
    expect(t.state()).toMatchObject({ paused: false, pauseHidden: false });
    scene().onComplete!();
    expect(t.caption()).toBe("dois");
    expect(t.bars()).toEqual(["scaleX(1)", "scaleX(0)"]);
    expect(t.onEnd).not.toHaveBeenCalled();
    scene().onComplete!();
    expect(t.onEnd).toHaveBeenCalledTimes(1);
    expect(t.state()).toMatchObject({ paused: true, pauseHidden: true });
  });

  it("pausa e continua", () => {
    const t = build();
    t.player.start();
    t.player.togglePause();
    expect(scene().paused).toBe(true);
    expect(gsapMock.global.paused).toHaveBeenLastCalledWith(true);
    expect(t.state().paused).toBe(true);
    t.player.togglePause();
    expect(scene().paused).toBe(false);
  });

  it("congela no último quadro; ver de novo recomeça ou pede à tela", () => {
    const t = build();
    t.player.freeze();
    expect(t.caption()).toBe("dois");
    expect(scene().at).toBeCloseTo(3.996);
    expect(t.bars()).toEqual(["scaleX(1)", "scaleX(1)"]);
    expect(t.state().pauseHidden).toBe(true);
    scene().onComplete!();
    expect(t.onEnd).not.toHaveBeenCalled();
    t.player.replay();
    expect(t.caption()).toBe("um");
    const onReplay = vi.fn();
    build({ onReplay }).player.replay();
    expect(onReplay).toHaveBeenCalled();
  });

  it("com texto ao lado, espera o tempo de leitura para tocar", () => {
    vi.useFakeTimers();
    const t = build();
    t.player.playAfterReading("x".repeat(100));
    vi.advanceTimersByTime(7600);
    expect(t.caption()).toBe("dois");
    vi.advanceTimersByTime(200);
    expect(t.caption()).toBe("um");
    vi.useRealTimers();
  });

  it("limpar cancela relógio, voz e animação e solta a pausa geral", () => {
    vi.useFakeTimers();
    const t = build();
    t.player.playAfterReading("x");
    gsapMock.revert.mockClear();
    t.player.destroy();
    vi.advanceTimersByTime(60_000);
    expect(t.caption()).toBe("dois");
    expect(gsapMock.revert).toHaveBeenCalled();
    expect(speech.cancel).toHaveBeenCalled();
    expect(gsapMock.global.paused).toHaveBeenLastCalledWith(false);
    expect(speech.onvoiceschanged).toBeNull();
    scene().onComplete!();
    expect(t.onEnd).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("com voz, a cena só passa quando a fala termina", () => {
    const t = build({ voice: true });
    t.player.start();
    expect(spoken[0].text).toBe("um");
    scene().onComplete!();
    expect(t.caption()).toBe("um");
    spoken[0].onend!();
    expect(t.caption()).toBe("dois");
    t.player.pause(true);
    expect(speech.pause).toHaveBeenCalled();
    t.player.pause(false);
    expect(speech.resume).toHaveBeenCalled();
  });

  it("ligar a voz recomeça; desligar segue sem esperar a fala", () => {
    const t = build();
    t.player.start();
    expect(t.state()).toMatchObject({ hasVoice: true, voiceOn: false });
    t.player.toggleVoice();
    expect(t.voice.on).toBe(true);
    expect(spoken).toHaveLength(1);
    scene().onComplete!();
    t.player.toggleVoice();
    expect(t.caption()).toBe("dois");
  });

  it("só usa voz que já está no computador", () => {
    speech.getVoices.mockReturnValue([
      { lang: "pt-BR", localService: false },
      { lang: "en-US", localService: true },
    ]);
    const t = build({ voice: true });
    t.player.start();
    expect(t.state().hasVoice).toBe(false);
    expect(spoken).toHaveLength(0);
    speech.getVoices.mockReturnValue([{ lang: "pt-BR", localService: true }]);
  });
});
