// @vitest-environment node
/** O lint tem de acusar quem quebra a regra de "quem pode usar quem" (docs/decisions.md). */
import { ESLint } from "eslint";
import { expect, it } from "vitest";

const eslint = new ESLint();
async function refused(file: string, from: string) {
  const forms = [`import { x } from "${from}";\nexport const y = x;`, `export * from "${from}";`, `void import("${from}");`];
  const found = await Promise.all(
    forms.map(async code => {
      const [result] = await eslint.lintText(code + "\n", { filePath: file });
      return result.messages.some(m => m.ruleId?.startsWith("no-restricted-"));
    }),
  );
  expect(new Set(found).size).toBe(1); // as três formas de importar recebem a mesma resposta
  return found[0];
}

it.each([
  ["src/features/home/plan.ts", "../lesson", true],
  ["src/features/home/plan.ts", "../lesson/logic/run", true],
  ["src/features/home/plan.ts", "../../features/lesson", true],
  ["src/features/lesson/logic/queries.ts", "../../tutor", true],
  ["src/features/home/plan.ts", "../../routes", true],
  ["src/features/lesson/logic/queries.ts", "../hooks/useFocus", false],
  ["src/features/home/plan.ts", "../../lib", false],
  ["src/components/Html.tsx", "../features/home/plan", true],
  ["src/lib/date.ts", "../features", true],
  ["src/hooks/useMarks.ts", "../routes", true],
  ["src/content/types.ts", "react", true],
  ["src/content/types.ts", "react-dom/client", true],
  ["src/content/types.ts", "../components", true],
  ["src/content/types.ts", "./drawings/people", false],
])("%s importando %s: recusado = %s", async (file, from, expected) => {
  await expect(refused(file, from)).resolves.toBe(expected);
}, 20_000);
