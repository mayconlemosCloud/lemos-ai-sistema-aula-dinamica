import { useLayoutEffect } from "react";
import type { Color } from "../../../content";

/**
 * Os estilos da aula olham as classes e a cor no body. Vem antes do passo na árvore para já valer quando a
 * história mede a tela.
 */
export function BodyLook({ classes, color }: { classes: string[]; color?: Color }) {
  const name = ["novo", ...classes].join(" ");
  useLayoutEffect(() => {
    document.body.className = name;
    document.body.style.setProperty("--cor", color ? `var(--${color})` : "");
    return () => {
      document.body.className = "";
      document.body.style.removeProperty("--cor");
    };
  }, [name, color]);
  return null;
}
