import type { Timeline } from "../types";
import { gsap } from "gsap";
/** Ritmo (segundos) e movimentos básicos de todas as histórias. */
export const RITMO = { frase: 1.2, letra: 0.065, desce: 0.6, movimento: 0.75, pausa: 1.8 }; // movimento: 1 = velocidade original
export const MOVES = {
  surge: (tl: Timeline, e: gsap.TweenTarget, em: number, o: gsap.TweenVars = {}) =>
    tl.from(e, { scale: 0, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(1.8)", ...o }, em),
  entra: (tl: Timeline, e: gsap.TweenTarget, em: number, o: gsap.TweenVars = {}) =>
    tl.from(e, { x: 80, opacity: 0, duration: 0.55, ease: "power2.out", ...o }, em),
  balanca: (e: gsap.TweenTarget, o: gsap.TweenVars = {}) =>
    gsap.to(e, { y: -3, duration: 0.35, yoyo: true, repeat: -1, ease: "sine.inOut", ...o }),
  toca: (tl: Timeline, dedo: gsap.TweenTarget, em: number) =>
    tl.to(dedo, { scale: 0.84, transformOrigin: "50% 0%", duration: 0.14, yoyo: true, repeat: 1 }, em),
  espera: (tl: Timeline, s: number) => tl.to({}, { duration: s }),
};
