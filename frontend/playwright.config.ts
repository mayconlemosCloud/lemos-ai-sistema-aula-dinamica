import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 4173);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  use: { channel: "chrome" },
  // sync.spec grava progresso no banco: tem um servidor só dele (tests/server.mjs liga os dois)
  projects: [
    { name: "telas", testIgnore: "sync.spec.ts", use: { baseURL: `http://127.0.0.1:${PORT}` } },
    { name: "sincronização", testMatch: "sync.spec.ts", use: { baseURL: `http://127.0.0.1:${PORT + 1}` } },
  ],
  webServer: {
    command: `node tests/server.mjs ${PORT}`,
    url: `http://127.0.0.1:${PORT + 1}/vivo`,
    reuseExistingServer: false,
  },
});
