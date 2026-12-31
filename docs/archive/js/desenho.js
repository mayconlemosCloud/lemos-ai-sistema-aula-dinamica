/* peças de desenho usadas nas pranchas e nas aulas (precisa de telas.js antes) */
const S = (h, x) => `<svg class="d" viewBox="0 0 300 ${h}">${x}</svg>`;
const Q = x => q(x), G = x => `<div class="quadro grade">${x}</div>`, P = x => `<p class="fala p">${x}</p>`;
const T = (x, y, s, a = "middle", e = "") => `<text x="${x}" y="${y}" text-anchor="${a}" style="${e}">${s}</text>`;
const c = (x, y, r, cor, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" ${e}/>`;
const ln = (d, cor = "#aab3d0", l = 3, e = "") => `<path d="${d}" stroke="${cor}" stroke-width="${l}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const X = (x, y) => ln(`M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x + 9} ${y - 9}L${x - 9} ${y + 9}`, "#c2371a", 5);
const AM = "#ffd04a", VE = "#8fe0d0", LI = "#c3ccff", CO = "#ffd9ce", TI = "#1a1f45";
const cod = (...l) => `<div class="cod">${l.map(([x, k = ""]) => `<span class="${k}">${x}</span>`).join("")}</div>`;
/* figura da questão real: isto → aquilo, uma linha para cada [texto, cor, texto, cor] */
const liga = (...ps) => S(ps.length * 56 + (ps.length > 1 ? 0 : 14), ps.map(([a, ca, b, cb], i) => { const y = ps.length > 1 ? 6 + i * 56 : 8, l = a.length > 13 ? 140 : 132; return cx(4, y, l, 46, a, ca) + L(`M${l + 10} ${y + 23}H162`, "azul") + cx(168, y, 128, 46, b, cb); }).join(""));
