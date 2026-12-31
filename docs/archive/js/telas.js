"use strict";
/* peças comuns das pranchas (mockups) */
const topo = (p, t) => `<div class="topo"><b>×</b><i style="--p:${p}%"></i>${t}</div>`;
const w = (t, c = "", k = "") => `<span class="${c}"${k ? ` data-k="${k}"` : ""}>${t}</span>`;
/* seta: [de, para, texto, lado, classe, altura] */
const fr = (html, setas = [], cls = "") => `<div class="fr ${cls}" data-s='${JSON.stringify(setas)}'>${html}</div>`;
const f = (n, t, d, corpo, cls = "") => `<figure class="${cls}"><figcaption><b>${n} · ${t}</b><span>${d}</span></figcaption><div class="tela">${corpo}</div></figure>`;
const sec = (t, d, ...x) => `<h2>${t}</h2><p class="sub">${d}</p><div class="fila">${x.join("")}</div>`;
const tit = t => `<div class="tit">${t}</div>`, fala = t => `<p class="fala">${t}</p>`, bt = t => `<div class="bt">${t}</div>`, q = x => `<div class="quadro">${x}</div>`;
const A = (a, b, c, d) => [w("O", a), w("cidadão", a), w("leu", a), w("o", a), w("decreto", c, "s"), w("novo.", b, "j")].join(d || " ");
const PONTA = `<defs><marker id="pt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#c2371a" stroke-width="2.4" stroke-linecap="round"/></marker><marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#3142c9" stroke-width="2.4" stroke-linecap="round"/></marker></defs>`;
const L = (d, c = "") => `<path class="seta ${c}" d="${d}" marker-end="url(#${c.includes("azul") ? "pa" : "pt"})"/>`;
const cx = (x, y, l, a, t, cor, s = "") => `<rect x="${x}" y="${y}" width="${l}" height="${a}" rx="12" fill="${cor}"/><text x="${x + l / 2}" y="${y + (s ? a / 2 - 3 : a / 2 + 5)}" text-anchor="middle">${t}</text>${s ? `<text x="${x + l / 2}" y="${y + a / 2 + 16}" text-anchor="middle" style="font-weight:400;font-size:14px">${s}</text>` : ""}`;
const M = (x, y, t, c = "", an = "middle") => `<text class="mao ${c}" x="${x}" y="${y}" text-anchor="${an}">${t}</text>`;

/* desenha as setas medindo onde cada palavra ficou */
const NS = "http://www.w3.org/2000/svg";
let larg = 0;
function riscar() {
  if (larg === innerWidth) return; larg = innerWidth;   // só refaz se a largura mudou, senão a animação recomeça
  document.querySelectorAll(".fr").forEach(e => {
    e.querySelector("svg")?.remove(); const s = JSON.parse(e.dataset.s); if (!s.length) return;
    const o = e.getBoundingClientRect(), pos = k => { const r = e.querySelector(`[data-k=${k}]`).getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, l: r.left - o.left, t: r.top - o.top, b: r.bottom - o.top }; };
    let h = PONTA;
    s.forEach(([a, b, t, lado, c, alt]) => { const A = pos(a), B = pos(b), an = c.includes("azul") ? "azul" : "";
      if (lado === "volta") { h += L(`M${A.x} ${A.t - 3}C${A.x} ${A.t - 14} ${B.x} ${B.b + 20} ${B.x} ${B.b + 5}`, c) + M(Math.max(A.x, B.x) + 12, (A.t + B.b) / 2 + 6, t, an, "start"); return; }
      const up = lado === "cima", y1 = up ? A.t - 3 : A.b + 3, y2 = up ? B.t - 5 : B.b + 5, k = up ? -alt : alt, dx = up ? 0 : 6;
      h += (e.closest(".move") ? x => x.replace("<path ", '<path pathLength="100" ') : x => x)(L(`M${A.x + dx} ${y1}C${A.x + dx} ${y1 + k} ${B.x + dx} ${y2 + k} ${B.x + dx} ${y2}`, c));
      if (t) h += M((A.x + B.x) / 2, up ? y1 + k * .75 - 9 : y1 + k * .75 + 24, t, an); });
    const g = document.createElementNS(NS, "svg"); g.innerHTML = h; e.append(g);
  });
  document.getAnimations().forEach(a => { a.currentTime = 0; });   // palavras e setas andam juntas
}
addEventListener("load", () => document.fonts.ready.then(riscar)); addEventListener("resize", riscar);
