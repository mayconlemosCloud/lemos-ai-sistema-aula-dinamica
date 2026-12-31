/** Só para testes: o app inteiro aberto num endereço. */
import { configure, render } from "@testing-library/react";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "../routes";

// cada tela é baixada só quando aberta: com as suítes em paralelo, a primeira vez passa de 1 s
configure({ asyncUtilTimeout: 10_000 });

export function openApp(address: string) {
  const router = createMemoryRouter(routes, { initialEntries: [address] });
  return { router, ...render(<RouterProvider router={router} />) };
}
