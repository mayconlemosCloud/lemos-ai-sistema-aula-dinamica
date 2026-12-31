/** As regras do que "sai do lugar". A página só mede; a decisão fica aqui, sem navegador. */
export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface Figure {
  box: Box;
  /** quadro de história: o mesmo texto repetido em cima do outro é parte do movimento */
  film: boolean;
  texts: { text: string; box: Box }[];
}

export interface Screenshot {
  wider: boolean;
  figures: Figure[];
  /** frases escritas que não cabem no suporte */
  cramped: string[];
}

/** Uma tela como o aluno a vê. */
export function screenProblems({ wider, figures, cramped }: Screenshot) {
  const found = wider ? ["a página passa da largura"] : [];
  for (const { box: g, film, texts } of figures) {
    texts.forEach(({ text, box: r }, a) => {
      if (r.right > g.right + 3 || r.left < g.left - 3 || r.bottom > g.bottom + 5 || r.top < g.top - 6)
        found.push("sai da figura: " + text);
      for (const other of texts.slice(a + 1)) {
        if (film && text === other.text) continue;
        const z = other.box;
        const across = Math.min(r.right, z.right) - Math.max(r.left, z.left);
        const down = Math.min(r.bottom, z.bottom) - Math.max(r.top, z.top);
        if (across > 2 && down > 7) found.push(`um em cima do outro: ${text} / ${other.text}`);
      }
    });
  }
  found.push(...cramped.map(text => "frase não cabe: " + text));
  return [...new Set(found)];
}

export interface Drawing {
  where: string;
  box: Box;
  /** unidades do desenho por pixel */
  scale: number;
  /** caixas desenhadas que podem conter texto */
  frames: Box[];
  texts: { text: string; box: Box; size: number }[];
}

/** Cada desenho medido sozinho na largura do celular: texto que passa da sua caixa ou pequeno demais. */
export function drawingProblems({ where, box, scale, frames, texts }: Drawing) {
  const found: string[] = [];
  const wide = frames.filter(c => (c.bottom - c.top) * scale > 30 && (c.right - c.left) * scale > 40);
  for (const { text, box: b, size } of texts) {
    const x = (b.left + b.right) / 2;
    const y = (b.top + b.bottom) / 2;
    const inside = wide
      .filter(c => c.left < x && c.right > x && c.top < y && c.bottom > y)
      .sort((p, q) => p.right - p.left - (q.right - q.left))[0];
    const holder = inside ?? box;
    const over = Math.max(holder.left - b.left, b.right - holder.right) * scale;
    if (over > 0) found.push(`${where}: “${text}” passa ${over.toFixed(0)}`);
    if (size < 9) found.push(`${where}: “${text}” letra ${size.toFixed(1)}`);
  }
  return found;
}
