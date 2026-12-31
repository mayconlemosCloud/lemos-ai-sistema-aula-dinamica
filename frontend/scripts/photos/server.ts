/** Liga o servidor isolado dos testes (tests/server.mjs) numa porta livre e desliga tudo depois. */
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontend = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
/** o sistema em uso pelo aluno */
const FORBIDDEN = [8790, 8791];

const isFree = (port: number) =>
  new Promise<boolean>(resolve => {
    const probe = createServer();
    probe.once("error", () => resolve(false));
    probe.listen(port, "127.0.0.1", () => probe.close(() => resolve(true)));
  });

/** O server.mjs usa a porta pedida e a seguinte. */
export async function freePortPair(random = Math.random, free = isFree) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const port = 20000 + Math.floor(random() * 20000);
    if (FORBIDDEN.includes(port) || FORBIDDEN.includes(port + 1)) continue;
    if ((await free(port)) && (await free(port + 1))) return port;
  }
  throw new Error("não achei porta livre");
}

/** No Windows, matar só o pai deixa o Python rodando: derruba a árvore inteira. */
function killTree(pid: number) {
  try {
    if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(pid), "/T", "/F"], { stdio: "ignore" });
    else process.kill(-pid, "SIGTERM");
  } catch {
    /* já tinha saído */
  }
}

async function launch() {
  const port = await freePortPair();
  // o banco e a tela montada pelo server.mjs ficam aqui dentro, para dar para apagar
  const temp = mkdtempSync(path.join(tmpdir(), "anpd-photos-"));
  const child = spawn(process.execPath, [path.join(frontend, "tests/server.mjs"), String(port)], {
    env: { ...process.env, TEMP: temp, TMP: temp, TMPDIR: temp },
    stdio: ["ignore", "ignore", "pipe"],
    detached: process.platform !== "win32",
  });
  let errors = "";
  child.stderr.on("data", chunk => (errors = (errors + chunk).slice(-3000)));
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    killTree(child.pid!);
    rmSync(temp, { recursive: true, force: true, maxRetries: 20, retryDelay: 200 });
  };
  process.once("exit", stop);

  const url = `http://127.0.0.1:${port}`;
  const limit = Date.now() + 120_000;
  while (Date.now() < limit && child.exitCode === null) {
    try {
      if ((await fetch(url + "/vivo")).ok) return { url, port, temp, stop };
    } catch {
      /* ainda ligando */
    }
    await new Promise(r => setTimeout(r, 300));
  }
  stop();
  throw new Error("o servidor de teste não ligou\n" + errors);
}

/** O Vite só monta a tela uma vez por vez: com outro comando montando, espera e tenta de novo. */
export async function startServer(start = launch, wait = 3000) {
  for (const signal of ["SIGINT", "SIGTERM"] as const) process.once(signal, () => process.exit(1));
  for (let attempt = 1; ; attempt++) {
    try {
      return await start();
    } catch (error) {
      if (attempt >= 20 || !(error as Error).message.includes("another Vite build")) throw error;
      await new Promise(r => setTimeout(r, wait));
    }
  }
}
