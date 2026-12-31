import type { Frame, Query, Timeline } from "../types";
import { MOVES as M } from "../animation/ritmo";
import { fig as figura } from "../drawings/figures";
import { env, errado } from "../drawings/objects";
import { C } from "../drawings/palette";
import { borda, ci, li, r, tx } from "../drawings/shapes";

/* cenas com desenho próprio: computadores ligados (estrela ou cabo único) e o dado andando pelos fios */

const p = (c: string, x: string) => `<g class="${c}">${x}</g>`;
const fundo = r(8, 6, 344, 240, C.CLARO, 22);
export type Point = [number, number];
/** nome do computador, ou [figura, nome] */
export type Label = string | [figure: string, name?: string];

export type Place = [x: number, y: number, figure: string, name?: string];

const no = ([x, y]: Point, n: Label) => {
  const [f, nome] = Array.isArray(n) ? n : ["pc", n];
  return p(
    "peca",
    ci(x, y, 33, C.W, borda) +
      figura(f, x, y, f === "pc" ? 0.62 : f[0] === "=" ? 0.7 : 0.55) +
      (nome ? tx(x, y + 50, nome, 15.5) : ""),
  );
};
const LUGARES: Record<number, Point[]> = {
  3: [
    [62, 58],
    [298, 58],
    [180, 178],
  ],
  4: [
    [58, 54],
    [302, 54],
    [58, 180],
    [302, 180],
  ],
};

/* nomes: um por computador ("" sem nome). centro: texto do aparelho do meio.
     de: números de quem envia; para: quem recebe (sem para, o dado para no meio); bate: os dados se chocam no meio */
interface Star {
  fala: string;
  nomes: Label[];
  centro?: string;
  de?: number[];
  para?: number[];
  bate?: boolean;
}

export function estrela({ fala, nomes, centro = "?", de = [], para = [], bate }: Star): Frame {
  const ps = LUGARES[nomes.length],
    meio: Point = nomes.length === 3 ? [180, 84] : [180, 118];
  const carta = (c: string, k: number) => p(c + " " + c + k, env(0, 0, 0.75));
  return {
    fala,
    desenho:
      fundo +
      ps.map(([x, y]) => li(`M${meio[0]} ${meio[1]}L${x} ${y}`, C.TI, 5)).join("") +
      ps.map((q, k) => no(q, nomes[k])).join("") +
      p("peca", r(meio[0] - 40, meio[1] - 22, 80, 44, C.AM, 10, borda) + tx(meio[0], meio[1] + 7, centro, 19)) +
      de.map((_, k) => carta("ida", k)).join("") +
      para.map((_, k) => carta("volta", k)).join("") +
      (bate
        ? p(
            "bum",
            `<path d="M0 -34L9 -12L32 -20L19 0L34 17L10 15L4 36L-9 16L-31 22L-19 2L-33 -16L-9 -13Z" fill="#ff8a66" ${borda}/>`,
          )
        : ""),
    move(tl: Timeline, q: Query) {
      q(".peca").forEach((e, k) => M.surge(tl, e, 0.15 + k * 0.2));
      const t = tl.duration() + 0.25,
        [mx, my] = meio;
      de.forEach((n, k) => {
        const e = q(".ida" + k),
          [x, y] = ps[n];
        tl.set(e, { x, y, opacity: 0 }, 0)
          .to(e, { opacity: 1, duration: 0.2 }, t)
          .to(e, { x: mx, y: my, duration: 1, ease: "power1.inOut" }, t + 0.3);
      });
      para.forEach((n, k) => {
        const e = q(".volta" + k),
          [x, y] = ps[n];
        tl.set(e, { x: mx, y: my, opacity: 0 }, 0)
          .to(e, { opacity: 1, duration: 0.1 }, t + 1.45)
          .to(e, { x, y, duration: 1, ease: "power1.inOut" }, t + 1.55);
      });
      if (para.length) tl.set(q(".ida"), { opacity: 0 }, t + 1.45);
      if (bate) {
        tl.set(q(".bum"), { x: mx, y: my }, 0).set(q(".ida"), { opacity: 0 }, t + 1.3);
        M.surge(tl, q(".bum"), t + 1.3);
      }
      M.espera(tl, 1.2);
    },
  };
}
/* vários aparelhos e os caminhos entre eles. nos: [[x, y, figura, nome]]; elos: [[a, b]]; envios: [[rótulo, [nó, nó, ...]]] (vão um depois do outro); corte: [a, b] parte esse elo */
interface Network {
  fala: string;
  nos: Place[];
  elos: Point[];
  envios?: [label: string, via: number[]][];
  corte?: Point;
}

export function mapa({ fala, nos, elos, envios = [], corte }: Network): Frame {
  const meio = ([a, b]: Point): Point => [(nos[a][0] + nos[b][0]) / 2, (nos[a][1] + nos[b][1]) / 2],
    larg = (t: string) => Math.max(30, t.length * 10 + 14);
  return {
    fala,
    desenho:
      fundo +
      elos.map(([a, b]) => li(`M${nos[a][0]} ${nos[a][1]}L${nos[b][0]} ${nos[b][1]}`, C.TI, 5)).join("") +
      nos.map(([x, y, f, nome]) => no([x, y], [f, nome])).join("") +
      (corte ? p("corte", errado(...meio(corte), 1.2)) : "") +
      envios
        .map(([t], k) => p("carta c" + k, r(-larg(t) / 2, -15, larg(t), 30, C.AM, 8, borda) + tx(0, 6, t, 16)))
        .join(""),
    move(tl: Timeline, q: Query) {
      q(".peca").forEach((e, k) => M.surge(tl, e, 0.15 + k * 0.15));
      let t = tl.duration() + 0.2;
      if (corte) {
        M.surge(tl, q(".corte"), t);
        t += 0.6;
      }
      envios.forEach(([, via], k) => {
        const e = q(".c" + k),
          ini = t + k * 0.5;
        tl.set(e, { x: nos[via[0]][0], y: nos[via[0]][1], opacity: 0 }, 0).to(e, { opacity: 1, duration: 0.2 }, ini);
        const fim = via[via.length - 1],
          mesmos = envios.map(([, v], i) => (v[v.length - 1] === fim ? i : -1)).filter(i => i >= 0),
          dy = -34 * mesmos.indexOf(k); // quem chega no mesmo aparelho não se empilha
        via
          .slice(1)
          .forEach((n, j) =>
            tl.to(
              e,
              { x: nos[n][0], y: nos[n][1] + (j === via.length - 2 ? dy : 0), duration: 0.8, ease: "power1.inOut" },
              ini + 0.3 + j * 0.85,
            ),
          );
      });
      M.espera(tl, 1.2);
    },
  };
}
/* um cabo só, com quatro computadores pendurados */
export function cabo({ fala }: { fala: string }): Frame {
  const xs = [56, 139, 221, 304];
  return {
    fala,
    desenho:
      fundo +
      p("fio", li("M20 82H340", C.TI, 9)) +
      xs
        .map(x =>
          p(
            "peca",
            li(`M${x} 82V160`, C.TI, 5) +
              ci(x, 82, 7, C.AM, borda) +
              ci(x, 172, 33, C.W, borda) +
              figura("pc", x, 172, 0.62),
          ),
        )
        .join(""),
    move(tl: Timeline, q: Query) {
      tl.from(q(".fio"), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9 }, 0.2);
      q(".peca").forEach((e, k) => M.surge(tl, e, 1.1 + k * 0.35));
      M.espera(tl, 1.4);
    },
  };
}
