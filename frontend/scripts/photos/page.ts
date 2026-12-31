/** O que roda dentro da página: só medir. As funções vão para o navegador, então não usam nada de fora. */
import type { Drawing, Screenshot } from "./checks";

export function measureScreen(): Screenshot {
  const visible = (node: Element) => {
    for (let e: Node | null = node; e && e.nodeType === 1; e = e.parentNode) {
      const style = getComputedStyle(e as Element);
      if (style.display === "none" || Number(style.opacity) < 0.1) return false;
    }
    return !!node.textContent!.trim();
  };
  const plain = ({ left, right, top, bottom }: DOMRect) => ({ left, right, top, bottom });
  const figures = [...document.querySelectorAll("svg.d,.palco svg.cena,svg.filme")].map(svg => {
    const film = svg.classList.contains("filme");
    const texts = [...svg.querySelectorAll("text")].filter(visible).filter(text => {
      if (!film) return true;
      // texto recortado que outro cobre não aparece
      const b = text.getBoundingClientRect();
      const top = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2);
      return !top || !text.closest("[clip-path]") || top.closest("text") === text;
    });
    return {
      box: plain(svg.getBoundingClientRect()),
      film,
      texts: texts.map(t => ({ text: t.textContent!, box: plain(t.getBoundingClientRect()) })),
    };
  });
  return {
    wider: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    figures,
    cramped: [...document.querySelectorAll(".escrito")]
      .filter(e => visible(e) && e.scrollHeight > e.clientHeight + 2)
      .map(e => e.textContent!),
  };
}

/** Desenha cada HTML numa caixa de celular e mede os textos. */
export async function measureDrawings(drawings: [where: string, html: string][]): Promise<Drawing[]> {
  await document.fonts.ready;
  const holder = document.createElement("div");
  holder.className = "novo";
  holder.style.cssText = "position:absolute;left:0;top:0;width:360px";
  document.body.append(holder);
  const plain = ({ left, right, top, bottom }: DOMRect) => ({ left, right, top, bottom });
  const measured = drawings.map(([where, html]) => {
    holder.innerHTML = '<div class="palco">' + html + "</div>";
    const svg = holder.querySelector("svg")!;
    const box = svg.getBoundingClientRect();
    return {
      where,
      box: plain(box),
      scale: (svg.viewBox.baseVal.width || 360) / box.width,
      frames: [...svg.querySelectorAll("rect")].map(r => plain(r.getBoundingClientRect())),
      texts: [...svg.querySelectorAll("text")]
        .filter(t => t.textContent!.trim() && t.getBoundingClientRect().width)
        .map(t => {
          const b = t.getBoundingClientRect();
          const size = parseFloat(getComputedStyle(t).fontSize) * (b.height / (t.getBBox().height || 1));
          return { text: t.textContent!, box: plain(b), size };
        }),
    };
  });
  holder.remove();
  return measured;
}
