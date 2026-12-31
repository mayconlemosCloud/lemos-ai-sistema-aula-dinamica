import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const BACKEND = "http://127.0.0.1:8791";
// o servidor só aceita pedidos da própria página: em desenvolvimento o Origin é reescrito para o endereço dele
const proxy = Object.fromEntries(
  ["/api", "/vivo", "/receber"].map(path => [
    path,
    { target: BACKEND, changeOrigin: true, headers: { origin: BACKEND } },
  ]),
);

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  test: {
    environment: "jsdom",
    testTimeout: 20_000,
    setupFiles: ["./src/testing/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
  },
});
