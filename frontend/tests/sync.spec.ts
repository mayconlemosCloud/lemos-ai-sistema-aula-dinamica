/** Contra o servidor de verdade (banco descartável, sem IA). Um banco só: os testes deste arquivo vão em série. */
import { readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

test.describe.configure({ mode: "serial" });

interface Bank {
  aulas: Record<string, Record<string, unknown>>;
  edital: Record<string, number>;
  quando: number;
}

const bank = async (request: APIRequestContext) => (await (await request.get("/api/progresso")).json()) as Bank;

async function fill(request: APIRequestContext, aulas: Bank["aulas"], edital: Bank["edital"] = {}) {
  const quando = Math.max(Date.now(), (await bank(request)).quando + 1);
  expect((await request.put("/api/progresso", { data: { aulas, edital, quando } })).ok()).toBe(true);
}

const today = () => new Date().toLocaleDateString("sv-SE");
const serverOff = (page: Page) => page.route("**/api/**", route => route.abort());
const mark = (page: Page, item: string) => page.locator(`#${item} .be`).click();
const openDiscipline = async (page: Page) => {
  await page.goto("/edital");
  await page.locator("#d0 summary").click();
};
const marks = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("anpd-edital") || "{}") as Record<string, number>);

test("Hoje mostra o plano do servidor: a revisão vencida vem primeiro", async ({ page, request }) => {
  await fill(request, { dado: { feito: "2026-01-01", rev: today(), n: 0 } });
  await page.goto("/");
  await expect(page.locator("#prox .sobre")).toContainText("Revisão de hoje");
  await expect(page.locator("#prox .pri")).toHaveAttribute("href", /^\/aula\/dado/);
});

test("fez a aula de hoje: descanso", async ({ page, request }) => {
  await fill(request, { dado: { feito: today(), rev: "2099-01-01", n: 0 } });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Por hoje está bom" })).toBeVisible();
});

test("servidor caiu: avisa sem inventar plano, e Tentar de novo traz o plano", async ({ page }) => {
  await serverOff(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Não consegui montar o seu plano" })).toBeVisible();
  await expect(page.locator("#prof")).toBeHidden();
  await page.unroute("**/api/**");
  await page.getByRole("link", { name: "Tentar de novo" }).click();
  await expect(page.getByRole("heading", { name: "Não consegui montar o seu plano" })).toHaveCount(0);
  await expect(page.locator("#prox h1")).toBeVisible();
});

test("mudo na abertura e de volta depois: nada do banco é apagado", async ({ page, request }) => {
  await fill(request, { dado: { feito: "2026-01-01", rev: "2099-01-01", n: 2 } }, { "banco|marca": 2 });
  const before = await bank(request);
  await serverOff(page);
  await openDiscipline(page);
  await mark(page, "i0-0");
  expect((await bank(request)).quando).toBe(before.quando);
  await page.unroute("**/api/**");
  const methods: string[] = [];
  page.on("request", r => {
    if (r.url().endsWith("/api/progresso")) methods.push(r.method());
  });
  await mark(page, "i0-1");
  await expect.poll(async () => Object.keys((await bank(request)).edital).length).toBe(3);
  expect(methods[0]).toBe("GET");
  const after = await bank(request);
  expect(after.aulas).toEqual(before.aulas);
  expect(after.edital["banco|marca"]).toBe(2);
  expect(await marks(page)).toEqual(after.edital);
  await expect(page.locator("#geral")).toContainText("assuntos estudados");
});

test("duas abas: marcar numa preserva a marca da outra, aqui e no banco", async ({ context, request }) => {
  await fill(request, {}, {});
  const first = await context.newPage();
  const second = await context.newPage();
  await openDiscipline(first);
  await openDiscipline(second);
  await mark(second, "i0-1");
  await mark(first, "i0-0");
  expect(Object.keys(await marks(first))).toHaveLength(2);
  await expect.poll(async () => Object.keys((await bank(request)).edital).length).toBe(2);
});

test("duas abas sem comparar: a que volta junta antes de mandar", async ({ context, request }) => {
  await fill(request, {}, { "banco|marca": 1 });
  const offline = await context.newPage();
  await serverOff(offline);
  await openDiscipline(offline);
  await mark(offline, "i0-0");
  const online = await context.newPage();
  await openDiscipline(online);
  await mark(online, "i0-1");
  await expect.poll(async () => Object.keys((await bank(request)).edital).length).toBe(3);
  await offline.unroute("**/api/**");
  await mark(offline, "i0-2");
  await expect.poll(async () => Object.keys((await bank(request)).edital).length).toBe(4);
});

test("o envio demorou: o seguinte espera a vez, e os dois chegam", async ({ page, request }) => {
  await fill(request, {}, {});
  await openDiscipline(page);
  let release: () => void = () => {};
  const held = new Promise<void>(resolve => (release = resolve));
  let first = true;
  await page.route("**/api/progresso", async route => {
    if (route.request().method() !== "PUT" || !first) return route.continue();
    first = false;
    await held;
    await route.continue();
  });
  await mark(page, "i0-0");
  await mark(page, "i0-1");
  expect(Object.keys(await marks(page))).toHaveLength(2); // no navegador já está guardado
  expect((await bank(request)).edital).toEqual({});
  release();
  await expect.poll(async () => Object.keys((await bank(request)).edital).length).toBe(2);
});

test("aba esquecida: outro navegador andou, e ela junta em vez de gravar por cima", async ({ page, request }) => {
  await fill(request, {}, {});
  await openDiscipline(page);
  await fill(request, { dado: { feito: "2026-01-01", rev: "2099-01-01", n: 2 } }, { "banco|marca": 2 });
  await mark(page, "i0-0");
  await expect.poll(async () => Object.keys((await bank(request)).edital).length).toBe(2);
  expect((await bank(request)).aulas.dado).toMatchObject({ n: 2 });
});

/** A chave do servidor de teste, procurada nas pastas temporárias dele: só a certa é aceita. */
async function serverKey(request: APIRequestContext) {
  const port = Number(new URL(test.info().project.use.baseURL!).port);
  for (const folder of readdirSync(tmpdir()).filter(name => name.startsWith("anpd-e2e-"))) {
    try {
      const key = readFileSync(path.join(tmpdir(), folder, `teste-${port}.chave`), "utf8");
      if ((await request.post("/api/receber", { headers: { "X-Chave": key }, data: {} })).ok()) return key;
    } catch {
      /* pasta de outra execução */
    }
  }
  throw new Error("não achei a chave do servidor de teste");
}

test("link inventado em /receber não mexe no progresso; com a chave, entra", async ({ page, request }) => {
  await fill(request, {}, {});
  const data = encodeURIComponent(JSON.stringify({ aulas: { sessao: { feito: "2020-01-01" } } }));
  await page.goto(`/receber#inventada|${data}`);
  await expect(page.locator("body")).toContainText("Não consegui trazer o seu progresso.");
  expect((await bank(request)).aulas.sessao).toBeUndefined();
  const key = await serverKey(request);
  await page.goto("about:blank");
  await page.goto(`/receber#${key}|${data}`);
  await page.waitForURL(url => url.pathname === "/");
  await expect.poll(async () => (await bank(request)).aulas.sessao?.feito).toBe("2020-01-01");
});
