/** Servidor de mentira para os testes: troca o fetch e anota o que foi pedido. */
import { vi } from "vitest";

export interface Call {
  url: string;
  method: string;
  body?: unknown;
}

type Answer = unknown | ((call: Call) => unknown);

/** routes: "MÉTODO /endereço" -> corpo (ou função). Response vai como está; o que falta dá 404. */
export function fakeServer(routes: Record<string, Answer> = {}) {
  const calls: Call[] = [];
  vi.stubGlobal("fetch", async (url: string, options: RequestInit = {}) => {
    const method = options.method ?? "GET";
    const call = { url, method, body: options.body ? JSON.parse(options.body as string) : undefined };
    calls.push(call);
    const key = `${method} ${url}`;
    if (!(key in routes)) return new Response("{}", { status: 404 });
    const answer = routes[key];
    const value = typeof answer === "function" ? (answer as (c: Call) => unknown)(call) : answer;
    return value instanceof Response ? value : new Response(JSON.stringify(await value));
  });
  return calls;
}

/** Todo pedido falha, como com o servidor desligado. */
export function serverOff() {
  vi.stubGlobal("fetch", async () => {
    throw new TypeError("Failed to fetch");
  });
}
