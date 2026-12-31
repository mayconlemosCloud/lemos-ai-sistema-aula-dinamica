import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { syncOnOpen } from "./lib";
import { routes } from "./routes";
import "./assets/styles/global.css";

// voltou pela seta do navegador a uma página guardada inteira: recomeça, com o progresso de agora
addEventListener("pageshow", event => {
  if (event.persisted) location.reload();
});

// o progresso mais novo (servidor ou navegador) vale antes de qualquer tela ler
await syncOnOpen();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>,
);
