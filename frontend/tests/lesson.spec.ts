import { expect, test } from "@playwright/test";
import { advance, answer, events, fakeApi, seed, untilEnd, untilQuestion, openOptions } from "./lessonKit";

const done = { feito: "2026-01-01", rev: "2099-01-01", n: 1 };

test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: "reduce" }));

test("com o servidor de verdade: fim de aula fora e de volta, depois as revisões", async ({ page }) => {
  test.setTimeout(90_000);
  // o dia do relógio de quem estuda, no mesmo formato do progresso
  const today = new Date().toLocaleDateString("sv-SE");
  const read = () =>
    page.evaluate(() => [
      JSON.parse(localStorage.getItem("anpd-aulas")!).dado,
      Object.values(JSON.parse(localStorage.getItem("anpd-edital") || "{}")),
    ]);
  const bank = async () => (await page.request.get("/api/progresso")).json();
  await seed(page, { "anpd-aulas": {}, "anpd-edital": {}, "anpd-quando": Date.now() + 1e7 });
  await page.route("**/api/terminou", route => route.abort());
  await page.goto("/aula/dado");
  await untilEnd(page, "dado");
  await expect(page.locator("#passo")).toContainText("Não consegui marcar esta aula");
  expect((await read())[0].feito).toBeUndefined();

  await page.unroute("**/api/terminou");
  await page.getByRole("button", { name: "Tentar marcar de novo" }).click();
  await expect(page.locator("#passo")).toContainText("Marquei Estudei");
  const [mine, marks] = await read();
  expect(mine).toMatchObject({ feito: today });
  expect(mine).not.toHaveProperty("p");
  expect((marks as number[]).length).toBeGreaterThan(0);
  expect(marks).toEqual((marks as number[]).map(() => 1));
  expect((await bank()).aulas.dado.feito).toBe(today);

  for (const [right, phrase, level] of [
    [true, "Volto a perguntar em 7 dias", 2],
    [false, "Ainda não firmou", 1],
  ] as const) {
    await page.evaluate(
      day => {
        localStorage.setItem("anpd-aulas", JSON.stringify({ dado: { feito: "2026-01-01", rev: day, n: 0 } }));
        localStorage.setItem("anpd-edital", "{}");
        localStorage.setItem("anpd-quando", String(Number(localStorage.getItem("anpd-quando")) + 1000));
      },
      today,
    );
    await page.goto("/aula/dado?modo=revisao");
    await untilEnd(page, "dado", right);
    await expect(page.locator("#passo")).toContainText(phrase);
    const saved = await bank();
    expect(Object.values(saved.edital).every(m => m === level)).toBe(true);
    expect(saved.aulas.dado.rev > today).toBe(true);
  }
});

for (const help of [true, false]) {
  test(`frase do fim de Rever o que errei, ${help ? "com" : "sem"} ajuda`, async ({ page }) => {
    const sent = await fakeApi(page, {
      "/api/terminou": { situacao: "erros", dias: null, estado: done, edital: {}, quando: 9 },
      "/api/conversa": { conversa: 1, chamada: 1, dica: 1, acabou: false, entendeu: false, mensagem: "Olhe." },
    });
    await seed(page, { "anpd-aulas": { dado: done } });
    await page.goto("/aula/dado?erros=p5");
    await untilQuestion(page);
    if (help) {
      await page.getByRole("button", { name: "Quero uma pista" }).click();
      await expect(page.locator("#falas")).toContainText("Olhe.");
      await page.getByRole("button", { name: "Fechar a conversa" }).click();
    }
    await answer(page, "dado");
    await untilEnd(page, "dado");
    await expect(page.locator("#passo")).toContainText(help ? "continua na sua lista" : "saiu da sua lista");
    expect(sent.find(s => s.path === "/api/terminou")!.body).toEqual({ aula: "dado", modo: "erros", erros: 0 });
  });
}

test("aula em teste vai até o fim e não grava nada", async ({ page }) => {
  const sent = await fakeApi(page);
  await seed(page, { "anpd-aulas": { acesso: { p: 2 } } });
  await page.goto("/aula/cadeado?teste");
  await expect(page.locator(".pular, #passo h1").first()).toBeVisible();
  const snapshot = () => page.evaluate(() => JSON.stringify({ ...localStorage }));
  const before = await snapshot();
  for (let i = 0; i < 80 && !(await page.locator(".fim").count()); i++) {
    if (await openOptions(page).count()) await openOptions(page).first().click();
    await advance(page);
  }
  await expect(page.locator("#passo")).toContainText("Esta é uma aula de teste");
  expect(await snapshot()).toBe(before);
  expect(sent.filter(s => s.method !== "GET")).toEqual([]);
});

test("sem conexão a resposta espera na fila e vai quando ela volta", async ({ page }) => {
  const sent = await fakeApi(page);
  await page.route("**/api/eventos", route => route.abort());
  await seed(page, { "anpd-aulas": {} });
  await page.goto("/aula/dado");
  await untilQuestion(page);
  await answer(page, "dado", false);
  const queued = () => page.evaluate(() => JSON.parse(localStorage.getItem("anpd-fila") || "[]").length);
  await expect.poll(queued).toBe(1);
  await page.unroute("**/api/eventos");
  await page.reload();
  await expect.poll(queued).toBe(0);
  expect(events(sent)).toHaveLength(1);
});

test("duas abas: a antiga não desfaz o que a outra salvou", async ({ page, context }) => {
  await fakeApi(page);
  await seed(page, { "anpd-aulas": { acesso: { p: 2 } } });
  await page.goto("/aula/dado");
  await expect(page.locator("#passo h1")).toBeVisible();
  const other = await context.newPage();
  await fakeApi(other);
  await other.goto("/aula/nada");
  await other.evaluate(() => {
    const lessons = JSON.parse(localStorage.getItem("anpd-aulas")!);
    lessons.acesso = { feito: "2026-12-30", rev: "2026-12-31", n: 0 };
    lessons.dado = { feito: "2026-12-30", rev: "2027-01-05", n: 1 };
    localStorage.setItem("anpd-aulas", JSON.stringify(lessons));
  });
  await advance(page);
  await advance(page);
  await advance(page);
  const lessons = await page.evaluate(() => JSON.parse(localStorage.getItem("anpd-aulas")!));
  expect(lessons.acesso.feito).toBeTruthy();
  expect(lessons.dado).toMatchObject({ feito: "2026-12-30", n: 1 });
  expect(lessons.dado.p).toBeGreaterThan(0);
});

test("história: toca, pausa com Espaço, o foco vai ao título e a palavra pontilhada abre", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await fakeApi(page);
  await seed(page, { "anpd-aulas": {} });
  await page.goto("/aula/dado");
  await advance(page);
  await expect(page.locator("body")).toHaveClass(/vendo/);
  await expect(page.getByRole("button", { name: "❚❚ Pausar" })).toBeVisible();
  await page.keyboard.press("Space");
  // o foco estava num botão que sumiu, então o Espaço vale para a história
  await expect(page.getByRole("button", { name: "▶ Continuar" })).toBeVisible();
  await page.getByRole("button", { name: "Pular a história" }).click();
  await expect(page.locator("#passo h1")).toBeFocused();

  await page.goto("/aula/dado?erros=reversivel");
  await page.locator("#passo button.dica").or(page.locator("#pe > button:not(.sec)")).first().waitFor();
  while (!(await page.locator("#passo button.dica").count())) await advance(page);
  await page.locator("#passo button.dica").first().click();
  await expect(page.locator("#gaveta")).toBeVisible();
  await page.getByRole("button", { name: "Voltar para a questão" }).click();
  await expect(page.locator("#gaveta")).toBeHidden();
});
