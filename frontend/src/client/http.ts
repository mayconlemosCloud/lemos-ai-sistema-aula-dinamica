export const SERVER_DOWN = "O servidor não respondeu. Abra de novo pelo Estudo.cmd.";

export class ServerError extends Error {
  /** undefined: o servidor não respondeu */
  readonly status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT";
  body?: unknown;
  /** o pedido termina mesmo se a página fechar */
  keepalive?: boolean;
}

/** Erro com a frase do servidor (`detail`) ou, se ele não respondeu direito, SERVER_DOWN. */
export async function request<T>(url: string, { method, body, keepalive }: RequestOptions = {}): Promise<T> {
  let response: Response | undefined;
  let data: unknown;
  try {
    response = await fetch(
      url,
      body === undefined
        ? { method }
        : { method, keepalive, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    );
    data = await response.json();
  } catch {
    /* sem rede ou resposta que não é JSON: tratado abaixo */
  }
  if (!response?.ok) {
    const detail = (data as { detail?: unknown } | undefined)?.detail;
    throw new ServerError(typeof detail === "string" ? detail : SERVER_DOWN, response?.status);
  }
  return data as T;
}
