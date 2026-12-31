import { cod } from "./board";
import { AM, CLARO, TI, VM, W } from "./palette";
import { borda, ci, g, mao, pa, r, tx } from "./shapes";

/** Arranjos prontos: fileiras, painéis, frases e peças pequenas. */
export const painel = (y: number, h: number) => r(10, y, 340, h, CLARO, 18);
export const fila = (y: number, desenho: string, nome: string, ex: string, nota: string, x = 200) =>
  "<g>" +
  painel(y, 106) +
  desenho +
  tx(x, y + 34, nome, 19, "start") +
  tx(x, y + 58, ex, 15.5, "start", "leve") +
  mao(x, y + 86, nota, "z", "start") +
  "</g>";
export const frase = (s: string) => `<p class="frase">${s}</p>`;
export const v = (s: string) => `<tspan style="fill:#8a1c05">${s}</tspan>`,
  z = (s: string) => `<tspan style="fill:#222f9c">${s}</tspan>`;
export const lado = (y: number, h: number, x = 10, w = 340) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" opacity=".45"/>`;
export const halo = `<circle cx="180" cy="170" r="118" fill="#fff" opacity=".4"/>`;
export const linha = (y: number, h: number, desenho: string, a: string, b: string, x = 122) =>
  "<g>" +
  lado(y, h) +
  desenho +
  tx(x, y + h / 2 - 5, a, 18, "start") +
  tx(x, y + h / 2 + 17, b, 15.5, "start", "leve") +
  "</g>";
export const item = (y: number, desenho: string, nome: string, ex: string, nota: string, x = 178) =>
  "<g>" +
  lado(y, 106) +
  desenho +
  tx(x, y + 34, nome, 19, "start") +
  tx(x, y + 59, ex, 15.5, "start", "leve") +
  mao(x, y + 87, nota, "z", "start") +
  "</g>";
export const porta2 = (x: number, y: number, n: string, c = W) =>
  "<g>" +
  r(x - 48, y - 92, 96, 166, W, 8, borda) +
  r(x - 38, y - 82, 76, 156, c, 4) +
  ci(x + 26, y + 2, 5, TI) +
  tx(x, y - 34, n, 34) +
  "</g>";
export const cru = (...l: [html: string, cls?: string][]) => `<div class="bcod">${cod(...l)}</div>`;
export const apaga = (x: string) => `<g opacity=".32">${x}</g>`;
export const telef = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    pa("M-30 26L-22 0H22L30 26Z", VM, borda) +
      ci(0, 13, 9, W, borda) +
      pa("M-36 -8C-36 -28 36 -28 36 -8V0H20V-9H-20V0H-36Z", VM, borda),
  );
export const pct = (x: number, y: number, t: string, c = AM, w = 34) =>
  r(x - w / 2, y - 14, w, 28, c, 6, borda) + tx(x, y + 6, t, 17);
export const andar = (x: number, y: number, w: number, n: string, t: string, c: string, h = 36) =>
  r(x, y, w, h, c, 8, borda) +
  (n ? tx(x + 20, y + h / 2 + 6, n, 18) : "") +
  tx(n ? x + 36 : x + w / 2, y + h / 2 + 6, t, 16, n ? "start" : "middle");
export const ponto = (x: number, y: number, t: string, sob: string, c = AM) =>
  ci(x, y, 11, c, borda) + tx(x, y - 24, t, 18) + tx(x, y + 36, sob, 15.5, "middle", "leve");
