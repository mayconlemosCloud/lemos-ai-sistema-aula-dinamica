import { TI, W } from "./palette";

/** Formas básicas de SVG usadas por todas as cenas. */
export const svg = (w: number, h: number, x: string) =>
  `<svg class="cena" viewBox="0 0 ${w} ${h}" style="--r:${w / h}" aria-hidden="true">${x}</svg>`;
export const r = (x: number, y: number, w: number, h: number, c: string, rx = 0, e = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" ${e}/>`;
export const ci = (x: number, y: number, R: number, c: string, e = "") =>
  `<circle cx="${x}" cy="${y}" r="${R}" fill="${c}" ${e}/>`;
export const li = (d: string, c = TI, l = 3) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const pa = (d: string, c: string, e = "") => `<path d="${d}" fill="${c}" ${e}/>`,
  borda = `stroke="${TI}" stroke-width="3" stroke-linejoin="round"`;
export const tx = (x: number, y: number, s: string | number, f = 17, a = "middle", k = "") =>
  `<text class="${k}" x="${x}" y="${y}" font-size="${f}" text-anchor="${a}">${s}</text>`;
export const mao = (x: number, y: number, s: string, z = "", a = "middle") =>
  `<text class="m ${z && "mz"}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
export const seta = (d: string, z = "") => `<path class="s ${z}" d="${d}" marker-end="url(#${z ? "pza" : "pte"})"/>`;
export const g = (t: string, x: string) => `<g transform="${t}">${x}</g>`;
export const bloco = (x: number, y: number, w: number, s: string, c = W, n = "", ap = 0, h = 50, f = 21) =>
  `<g><g ${ap ? 'opacity=".6"' : ""}>` +
  r(x, y + 5, w, h, TI, 12) +
  r(x, y, w, h, c, 12, borda) +
  tx(x + w / 2, y + h / 2 + f / 3, s, f) +
  "</g>" +
  (n ? tx(x + w / 2, y + h + 28, n, 16) : "") +
  "</g>";
export const balao = (x: number, y: number, w: number, s: string) =>
  "<g>" +
  pa(`M${x} ${y + 34}L${x - 12} ${y + 48}L${x + 18} ${y + 38}Z`, W, borda) +
  r(x - 4, y, w, 40, W, 14, borda) +
  pa(`M${x} ${y + 33}L${x - 7} ${y + 43}L${x + 15} ${y + 36}Z`, W) +
  tx(x - 4 + w / 2, y + 27, s, 19) +
  "</g>";
export const fio = (d: string, c = TI, l = 4) => li(d, c, l);
