/* Liga o servidor de verdade para os testes no navegador, com banco descartável e sem o Claude Code no caminho:
   nenhum teste encosta no progresso do aluno nem gasta a IA. */
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontend = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const [port] = process.argv.slice(2);
if (!port || ["8790", "8791"].includes(port)) throw new Error("Porta de teste inválida: 8791 é a do sistema em uso.");

const temp = mkdtempSync(path.join(tmpdir(), "anpd-e2e-"));
const dist = path.join(temp, "dist");
execFileSync(process.execPath, [path.join(frontend, "node_modules/vite/bin/vite.js"), "build", "--outDir", dist, "--logLevel", "warn"], {
  cwd: frontend,
  stdio: "inherit",
});
const python = execFileSync("py", ["-3.12", "-c", "import sys;print(sys.executable)"], { encoding: "utf8" }).trim();
const clean = Object.fromEntries(Object.entries(process.env).filter(([name]) => name.toUpperCase() !== "PATH"));
/* um servidor e um banco por grupo de testes: um não grava por cima do outro */
const servers = [Number(port), Number(port) + 1].map(each => {
  const server = spawn(python, ["-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", String(each), "--log-level", "warning"], {
    cwd: path.join(frontend, "../backend"),
    env: {
      ...clean,
      PATH: [path.dirname(python), path.join(process.env.SystemRoot, "System32")].join(";"),
      ESTUDO_DB: path.join(temp, `teste-${each}.db`),
      ESTUDO_DIST: dist,
    },
    stdio: "inherit",
  });
  server.on("exit", code => process.exit(code ?? 0));
  return server;
});
const stop = () => {
  servers.forEach(server => server.kill());
  rmSync(temp, { recursive: true, force: true, maxRetries: 5 });
  process.exit();
};
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
