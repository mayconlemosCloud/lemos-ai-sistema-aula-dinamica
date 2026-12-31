import { useLayoutEffect, useRef } from "react";
import { drawArrows } from "./drawArrows";
import { Html, type HtmlProps } from "./Html";
import { staggerPieces } from "./staggerPieces";

/**
 * Desenho vindo de texto (SVG ou quadro HTML de src/content): peças aparecendo em ordem e setas das frases.
 * Sem `className`, o elemento em volta não entra no layout (display: contents).
 */
export function Drawing({ style, className, ...props }: HtmlProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current!;
    staggerPieces(root);
    if (!root.querySelector(".fr")) return;
    let width = 0;
    let mounted = true;
    const draw = () => {
      // só refaz se a largura mudou, senão a animação recomeça
      if (!mounted || width === window.innerWidth) return;
      width = window.innerWidth;
      drawArrows(root);
    };
    draw();
    void document.fonts?.ready.then(() => {
      width = 0;
      draw();
    });
    window.addEventListener("resize", draw);
    return () => {
      mounted = false;
      window.removeEventListener("resize", draw);
    };
  }, [props.html]);

  const layout = className ? style : { display: "contents", ...style };
  return <Html ref={ref} className={className} style={layout} {...props} />;
}
