import { useLayoutEffect, useRef } from "react";

/** Cada tela nova começa no alto, com o foco no título (menos a primeira, ao abrir). */
export function useStepFocus(focus: boolean) {
  const title = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    window.scrollTo?.(0, 0);
    if (focus) (title.current ?? document.querySelector<HTMLElement>("#passo h1"))?.focus({ preventScroll: true });
  }, [focus]);
  return title;
}
