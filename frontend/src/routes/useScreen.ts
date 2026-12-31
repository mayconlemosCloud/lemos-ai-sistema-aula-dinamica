import { useLayoutEffect } from "react";

/** Liga os estilos da tela (`:where([data-screen="..."])`) e o título da aba. */
export function useScreen(screen: "app" | "lesson", title: string) {
  useLayoutEffect(() => {
    document.title = title;
    document.body.dataset.screen = screen;
    return () => {
      delete document.body.dataset.screen;
      // a aula muda as classes e a cor do body
      document.body.className = "";
      document.body.removeAttribute("style");
    };
  }, [screen, title]);
}
