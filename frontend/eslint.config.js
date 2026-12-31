import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

const layer = (files, forbidden, message) => ({
  files,
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ regex: forbidden, message }] }],
    // a regra acima não vê import() dentro do código
    "no-restricted-syntax": ["error", {
      selector: `ImportExpression[source.value=/${forbidden.replaceAll("/", "\\u002F")}/]`, message,
    }],
  },
});

/** a pasta inteira ou qualquer arquivo dela */
const folder = names => `(^|/)(${names})(/|$)`;

export default tseslint.config(
  { ignores: ["dist", "coverage", "test-results", "playwright-report", "src/client/schema.generated.ts"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,mjs}"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { "react-hooks": reactHooks, "react-refresh": reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": "warn",
      "no-eval": "error",
      "no-new-func": "error",
    },
  },
  layer(["src/content/**"], `^react(-|/|$)|${folder("features|components|hooks|routes|testing")}`,
    "content não conhece React nem telas"),
  layer(["src/components/**", "src/hooks/**", "src/lib/**", "src/client/**"], folder("features|routes"),
    "peça comum não depende de tela"),
  layer(["src/features/**"], `${folder("routes")}|^(\\.\\./)+(features/)?(home|lesson|training|tutor|progress|syllabus)(/|$)`,
    "uma feature não importa outra"),
);
