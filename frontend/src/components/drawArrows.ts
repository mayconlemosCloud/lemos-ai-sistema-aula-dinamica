import { L, M, PONTA } from "../content/drawings/board";

type Arrow = [from: string, to: string, label: string, side: string, cls: string, gap: number];

/** Desenha as setas de cada frase `.fr[data-s]` medindo onde as palavras caíram na tela. */
export function drawArrows(root: Element) {
  root.querySelectorAll<HTMLElement>(".fr").forEach(sentence => {
    sentence.querySelector("svg")?.remove();
    const arrows: Arrow[] = JSON.parse(sentence.dataset.s || "[]");
    if (!arrows.length) return;
    const origin = sentence.getBoundingClientRect();
    const place = (key: string) => {
      const r = sentence.querySelector(`[data-k=${key}]`)!.getBoundingClientRect();
      const left = r.left - origin.left;
      return { x: left + r.width / 2, top: r.top - origin.top, bottom: r.bottom - origin.top };
    };
    let html = PONTA;
    for (const [from, to, label, side, cls, gap] of arrows) {
      const a = place(from);
      const b = place(to);
      const color = cls.includes("azul") ? "azul" : "";
      if (side === "volta") {
        html += L(`M${a.x} ${a.top - 3}C${a.x} ${a.top - 14} ${b.x} ${b.bottom + 20} ${b.x} ${b.bottom + 5}`, cls);
        html += M(Math.max(a.x, b.x) + 12, (a.top + b.bottom) / 2 + 6, label, color, "start");
        continue;
      }
      const up = side === "cima";
      const y1 = up ? a.top - 3 : a.bottom + 3;
      const y2 = up ? b.top - 5 : b.bottom + 5;
      const bend = up ? -gap : gap;
      const dx = up ? 0 : 6;
      html += L(`M${a.x + dx} ${y1}C${a.x + dx} ${y1 + bend} ${b.x + dx} ${y2 + bend} ${b.x + dx} ${y2}`, cls);
      if (label) html += M((a.x + b.x) / 2, up ? y1 + bend * 0.75 - 9 : y1 + bend * 0.75 + 24, label, color);
    }
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.innerHTML = html;
    sentence.append(svg);
  });
  // palavras e setas andam juntas
  document.getAnimations?.().forEach(animation => (animation.currentTime = 0));
}
