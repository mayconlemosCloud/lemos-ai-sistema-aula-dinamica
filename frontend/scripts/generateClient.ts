/* Gera os tipos da API a partir do contrato do servidor: npm run generate-client */
import { writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

export const SCHEMA_FILE = new URL("../../backend/openapi.json", import.meta.url);
export const TYPES_FILE = fileURLToPath(new URL("../src/client/schema.generated.ts", import.meta.url));

export const clientTypes = async () =>
  "// gerado de backend/openapi.json por `npm run generate-client`: não edite à mão\n" +
  astToString(await openapiTS(SCHEMA_FILE));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(TYPES_FILE, await clientTypes());
  console.log("src/client/schema.generated.ts gravado");
}
