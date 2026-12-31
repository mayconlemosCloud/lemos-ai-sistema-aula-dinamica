/** [de, para, rótulo, lado, classe, afastamento] */
type Arrow = [from: string, to: string, label?: string, side?: string, cls?: string, gap?: number];
/** Peças das figuras das questões reais e das setas desenhadas sobre frases. */
export const S = (h: number, x: string) => `<svg class="d" viewBox="0 0 300 ${h}">${x}</svg>`;
export const T = (x: number, y: number, s: string | number, a = "middle", e = "") =>
  `<text x="${x}" y="${y}" text-anchor="${a}" style="${e}">${s}</text>`;
export const ln = (d: string, cor = "#aab3d0", l = 3, e = "") =>
  `<path d="${d}" stroke="${cor}" stroke-width="${l}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
export const X = (x: number, y: number) =>
  ln(`M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}`, "#c2371a", 5);
export const AM = "#ffd04a",
  VE = "#8fe0d0",
  LI = "#c3ccff",
  CO = "#ffd9ce",
  TI = "#1a1f45";
export const cod = (...l: [html: string, cls?: string][]) =>
  `<div class="cod">${l.map(([x, k = ""]) => `<span class="${k}">${x}</span>`).join("")}</div>`;
export const liga = (...ps: [a: string, ca: string, b: string, cb: string][]) =>
  S(
    ps.length * 56 + (ps.length > 1 ? 0 : 14),
    ps
      .map(([a, ca, b, cb], i) => {
        const y = ps.length > 1 ? 6 + i * 56 : 8,
          l = a.length > 13 ? 140 : 132;
        return cx(4, y, l, 46, a, ca) + L(`M${l + 10} ${y + 23}H162`, "azul") + cx(168, y, 128, 46, b, cb);
      })
      .join(""),
  );
export const w = (t: string, c = "", k = "") => `<span class="${c}"${k ? ` data-k="${k}"` : ""}>${t}</span>`;
export const fr = (html: string, setas: Arrow[] = [], cls = "") =>
  `<div class="fr ${cls}" data-s='${JSON.stringify(setas)}'>${html}</div>`;
export const PONTA = `<defs><marker id="pt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#c2371a" stroke-width="2.4" stroke-linecap="round"/></marker><marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#3142c9" stroke-width="2.4" stroke-linecap="round"/></marker></defs>`;
export const L = (d: string, c = "") =>
  `<path class="seta ${c}" d="${d}" marker-end="url(#${c.includes("azul") ? "pa" : "pt"})"/>`;
export const cx = (x: number, y: number, l: number, a: number, t: string, cor: string, s = "") =>
  `<rect x="${x}" y="${y}" width="${l}" height="${a}" rx="12" fill="${cor}"/><text x="${x + l / 2}" y="${y + (s ? a / 2 - 3 : a / 2 + 5)}" text-anchor="middle">${t}</text>${s ? `<text x="${x + l / 2}" y="${y + a / 2 + 16}" text-anchor="middle" style="font-weight:400;font-size:14px">${s}</text>` : ""}`;
export const M = (x: number, y: number, t: string, c = "", an = "middle") =>
  `<text class="mao ${c}" x="${x}" y="${y}" text-anchor="${an}">${t}</text>`;
/** Pontas das setas das cenas. */
export const PONTAS = [
  ["pte", "#8a1c05"],
  ["pza", "#222f9c"],
]
  .map(
    ([n, k]) =>
      `<marker id="${n}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="${k}" stroke-width="2.2" stroke-linecap="round"/></marker>`,
  )
  .join(""); // pontas das setas
