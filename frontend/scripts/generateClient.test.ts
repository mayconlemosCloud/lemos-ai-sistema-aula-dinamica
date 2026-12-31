// @vitest-environment node
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { clientTypes, TYPES_FILE } from "./generateClient";

it("os tipos gerados estão em dia com o contrato (se falhar: npm run generate-client)", async () => {
  expect(readFileSync(TYPES_FILE, "utf8").replace(/\r/g, "")).toBe(await clientTypes());
});
