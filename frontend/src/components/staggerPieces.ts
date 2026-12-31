/** O desenho aparece peça por peça, na ordem da explicação: o CSS usa --i (posição) e --v (intervalo). */
export function staggerPieces(root: Element) {
  root.querySelectorAll<SVGElement>("svg.d, svg.cena").forEach(svg => {
    svg.style.setProperty("--v", Math.min(90, 2200 / svg.children.length) + "ms");
    [...svg.children].forEach((piece, i) => (piece as SVGElement).style.setProperty("--i", String(i)));
  });
}
