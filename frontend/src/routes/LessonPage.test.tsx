import { act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { lessonById, LESSONS, PALAVRAS } from "../content";
import { localDay, readLessons } from "../lib";
import { fakeServer, serverOff, type Call } from "../testing/fakeServer";
import {
  $,
  $$,
  advance,
  answer,
  canAnswer,
  click,
  go,
  openAt,
  options,
  stubBrowser,
  text,
  tick,
  untilEnd,
  untilQuestion,
} from "../testing/lessonTesting";

const stored = (lessons: object) => localStorage.setItem("anpd-aulas", JSON.stringify(lessons));
const queue = () => JSON.parse(localStorage.getItem("anpd-fila") || "[]");
const done = { feito: "2026-01-01", rev: "2099-01-01", n: 1 };

function server(more: Record<string, unknown> = {}) {
  let chats = 0;
  return fakeServer({
    "PUT /api/progresso": { ok: true },
    "POST /api/eventos": { ok: true },
    "POST /api/conversa": (call: Call) => ({
      conversa: ++chats,
      chamada: chats,
      dica: 1,
      acabou: false,
      entendeu: false,
      mensagem: "Sobre " + (call.body as { pergunta: string }).pergunta,
    }),
    "POST /api/avaliar": { ok: true },
    "POST /api/terminou": { situacao: "estudou", dias: null, estado: { feito: localDay() }, edital: {}, quando: 9 },
    ...more,
  });
}
const sent = (calls: Call[], url: string) => calls.filter(c => c.url === url).map(c => c.body as never);
const events = (calls: Call[]) =>
  sent(calls, "/api/eventos").flatMap(body => (body as { eventos: Record<string, unknown>[] }).eventos);

beforeEach(stubBrowser);

describe("abrir a aula", () => {
  it("abertura em blocos, barra e título", async () => {
    server();
    await openAt("/aula/dado");
    expect(text("#passo h1")).toBe("O que é proteção de dados?");
    expect(text()).toContain("Para que serve");
    expect(text()).toContain("Precisa saber antes");
    expect(document.title).toBe("O que é dado pessoal");
    expect($("#barra")).toHaveAttribute("aria-valuenow", "0");
    expect($$("#barra s")).toHaveLength(lessonById("dado")!.passos().length);
    expect($("#volta")).not.toBeVisible();
    expect(document.body.className).toBe("novo temcena");
    expect(document.body.style.getPropertyValue("--cor")).toBe("var(--dad)");
    expect(document.activeElement).not.toBe($("#passo h1"));
  });

  it("aula inexistente avisa e volta para Hoje", async () => {
    server();
    const router = await openAt("/aula/nada");
    expect(text("#passo h1")).toBe("Essa aula não existe");
    expect(text()).toContain("Volte ao edital e escolha uma aula da lista.");
    click("#pe button");
    await vi.waitFor(() => expect(router.state.location.pathname).toBe("/"));
  });

  it("erros sem nenhum alvo válido volta para Hoje", async () => {
    server();
    const router = await openAt("/aula/nada");
    await act(() => router.navigate("/aula/dado?erros=zzz"));
    await tick();
    expect(router.state.location.pathname).toBe("/");
  });
});

describe("andar", () => {
  it("avança, volta, guarda o lugar e retoma", async () => {
    server();
    await openAt("/aula/dado");
    go();
    expect(document.activeElement).toBe($("#passo h1"));
    expect($("#volta")).toBeVisible();
    go();
    expect(readLessons().dado.p).toBe(2);
    click("#volta");
    expect(text("#passo h1")).toBe("Primeiro o direito, depois as regras");
    expect($("#volta")).toBeVisible();
    expect(readLessons().dado.p).toBe(2);
    go();
    expect(readLessons().dado.p).toBe(2);
    expect($("#barra")).toHaveAttribute(
      "aria-valuenow",
      String(Math.round(200 / lessonById("dado")!.passos().length)),
    );
  });

  it("retoma na explicação da pergunta onde parou, com a errada no fim", async () => {
    server();
    stored({ dado: { p: 3, r: { 3: false } } });
    await openAt("/aula/dado");
    advance();
    expect(text("#passo h1")).toBe("Primeiro o direito, depois as regras");
    expect($$("#barra s")).toHaveLength(lessonById("dado")!.passos().length + 1);
  });

  it("outra aba pode ter terminado a aula: o que ela marcou fica", async () => {
    server();
    await openAt("/aula/dado");
    go();
    stored({ acesso: done, dado: { ...done, p: 1 } });
    go();
    expect(readLessons().acesso).toEqual(done);
    expect(readLessons().dado).toMatchObject({ ...done, p: 2 });
  });
});

describe("responder", () => {
  it("certa: mostra o porquê, grava na fila com os campos de sempre e guarda", async () => {
    const calls = server();
    await openAt("/aula/dado");
    await untilQuestion();
    const k = 3;
    answer(true);
    await tick();
    expect(text("#pe .resp")).toContain("✓ Isso mesmo");
    expect(document.activeElement).toBe($("#pe .resp"));
    expect($("#pe")).toHaveClass("sim");
    expect(options().every(b => b.disabled)).toBe(true);
    expect($(".ajuda")).toBeNull();
    expect(events(calls)[0]).toEqual({
      id: expect.any(String),
      dia: localDay(),
      quando: expect.any(Number),
      aula: "dado",
      tipo: "resposta",
      alvo: "p" + k,
      modo: "aula",
      certo: true,
      dica: 0,
      repete: false,
      escolhida: "Não",
    });
    expect(readLessons().dado.r).toEqual({ [k]: true });
  });

  it("errada: oferece o professor, mostra a explicação e volta no fim uma vez", async () => {
    server();
    await openAt("/aula/dado");
    await untilQuestion();
    const total = $$("#barra s").length;
    answer(false);
    expect(text("#pe .resp")).toContain("✗ Ainda nãoA resposta é Não. Quer descobrir o porquê conversando?");
    expect($$("#barra s")).toHaveLength(total + 1);
    expect(options()[1]).toHaveClass("certa");
    expect(options()[0]).toHaveClass("errada");
    click("#pe > button.sec");
    expect(text("#pe .resp")).toContain("✗ Ainda não");
    expect(text("#pe")).toContain("Explica de outro jeito");
  });

  it("Não sei ainda conta como erro e diz Sem problema", async () => {
    const calls = server();
    await openAt("/aula/dado");
    await untilQuestion();
    click($$(".ajuda button").at(-1)!);
    expect(text("#pe .resp")).toContain("Sem problema");
    click("#pe > button.sec");
    expect(text("#pe .resp")).toContain("Sem problema, olha só");
    await tick();
    expect(events(calls)[0]).toMatchObject({ certo: false, escolhida: null });
  });

  it("dois toques não respondem duas vezes", async () => {
    const calls = server();
    await openAt("/aula/dado");
    await untilQuestion();
    const [first, second] = options();
    act(() => {
      first.click();
      second.click();
    });
    expect(Object.keys(readLessons().dado.r!)).toHaveLength(1);
    await tick();
    expect([...events(calls), ...queue()].filter((e, i, all) => all.findIndex(o => o.id === e.id) === i)).toHaveLength(1);
  });

  it("a repetição vem marcada, sem pista e sem professor", async () => {
    const calls = server();
    await openAt("/aula/dado");
    await untilQuestion();
    const title = text("#passo h1");
    answer(false);
    click("#pe > button.sec");
    for (let i = 0; i < 80 && !text().includes("De novo, para fixar"); i++) {
      if (canAnswer()) answer(true);
      advance();
    }
    expect(text("#passo h1")).toBe(title);
    expect($("#pista")).toBeNull();
    expect($("#volta")).not.toBeVisible();
    answer(false);
    expect(text("#pe")).not.toContain("Pensar com o professor");
    await tick();
    const [firstTry, ...others] = events(calls);
    expect(firstTry).toMatchObject({ certo: false, repete: false });
    // só a repetição sai marcada: ela não pode contar no nível
    expect(others.at(-1)).toMatchObject({ alvo: firstTry.alvo, certo: false, repete: true });
    expect(others.slice(0, -1).every(e => e.repete === false)).toBe(true);
  });

  it("questão real: selo, palavras pontilhadas com significado e gabarito", async () => {
    server();
    stored({ dado: done });
    await openAt("/aula/dado?modo=revisao");
    expect($("#passo")).toHaveClass("real");
    expect($(".prova .selo")).toBeTruthy();
    expect(options().map(b => b.textContent)).toEqual(["Certo", "Errado"]);
    expect($("#volta")).not.toBeVisible();
    answer(true);
    advance();
    expect($("#volta")).not.toBeVisible(); // na revisão não se volta para ver a questão anterior
    answer(true);
    expect(text("#pe .resp")).toMatch(/(Resposta|Gabarito oficial): (certo|errado)\./);
  });

  it("palavra pontilhada abre a gaveta", async () => {
    server();
    const lesson = LESSONS.find(l => Object.values(l.reais ?? {}).some(r => r.dicas?.length))!;
    const real = Object.keys(lesson.reais!).find(key => lesson.reais![key].dicas?.length)!;
    await openAt(`/aula/${lesson.id}?erros=${real}`);
    for (let i = 0; i < 10 && !$("#passo button.dica"); i++) go();
    const dotted = $("#passo button.dica")!;
    click(dotted);
    expect($("#gaveta")).toHaveAttribute("open");
    expect(text("#gt")).toBe(dotted.dataset.d);
    expect($("#gx")!.innerHTML).toBe(PALAVRAS[dotted.dataset.d!]);
    expect(text("#gf")).toMatch(/^Voltar para a (aula|questão)$/);
    click("#gf");
    expect($("#gaveta")).not.toHaveAttribute("open");
  });

  it("Rever a explicação volta para a pergunta e conta como ajuda", async () => {
    const calls = server();
    await openAt("/aula/dado");
    await untilQuestion();
    const title = text("#passo h1");
    click("#relembrar");
    expect(text("#passo h1")).not.toBe(title);
    expect($("#volta")).toBeVisible();
    click("#pe button");
    expect(text("#passo h1")).toBe(title);
    answer(true);
    await tick();
    expect(events(calls)[0]).toMatchObject({ certo: true, dica: 1 });
  });
});

describe("Explica de outro jeito", () => {
  it("comparação, passo a passo, voltar e seguir", async () => {
    const calls = server();
    await openAt("/aula/dado");
    go();
    click($$("#pe button.sec")[0]);
    await tick();
    const [compare, steps] = lessonById("dado")!.jeitos!.direito;
    expect(text("#passo h1")).toBe(compare[0].t);
    expect(events(calls)[0]).toMatchObject({ tipo: "outro_jeito", conceito: "direito", alvo: "p1" });
    for (let i = 1; i < compare.length; i++) advance();
    click("#pe > button.sec");
    expect(text("#passo h1")).toBe(steps[0].t);
    if (steps.length > 1) {
      expect(text()).toContain(`Parte 1 de ${steps.length}`);
      advance();
      click("#volta");
      expect(text("#passo h1")).toBe(steps[0].t);
    }
    click("#volta");
    expect(text("#passo h1")).toBe(compare[0].t);
    click("#volta");
    expect(text("#passo h1")).toBe("Primeiro o direito, depois as regras");
    click($$("#pe button.sec")[0]);
    for (let i = 1; i < compare.length; i++) advance();
    expect(text("#pe > button:not(.sec)")).toBe("Agora entendi");
    go();
    expect(text("#passo h1")).toBe("Dado pessoal aponta para alguém");
  });
});

describe("conversa com o professor", () => {
  async function atQuestion() {
    const calls = server();
    await openAt("/aula/dado");
    await untilQuestion();
    return calls;
  }

  it("pista vista conta como ajuda e a conversa continua ao voltar um passo", async () => {
    const calls = await atQuestion();
    click("#pista");
    await tick();
    expect(text("#falas")).toContain("Quero uma pista.");
    expect(text("#falas")).toContain("Pista 1 de 5");
    click("#conversa .sai");
    expect(document.activeElement).toBe(options()[0]);
    click("#volta");
    await untilQuestion();
    click("#pista");
    expect(text("#falas")).toContain("Sobre dado:p3");
    expect(sent(calls, "/api/conversa")).toHaveLength(1);
    click("#conversa .x");
    answer(true);
    await tick();
    expect(events(calls)[0]).toMatchObject({ certo: true, dica: 1 });
  });

  it("depois do erro a conversa parte do que ele marcou e Ajudou vai ao servidor", async () => {
    const calls = await atQuestion();
    answer(false);
    await tick();
    click("#pe > button:not(.sec)");
    expect(text("#falas")).toBe("Você marcou “Sim”. O que fez você pensar assim?");
    click($$("#rapidas button")[0]);
    await tick();
    expect(sent(calls, "/api/conversa")[0]).toMatchObject({
      momento: "depois",
      texto: "Chutei",
      resposta: events(calls)[0].id,
    });
    click("#falas .nota button");
    expect(text("#falas")).toContain("Anotado, obrigado.");
    expect(sent(calls, "/api/avaliar")[0]).toEqual({ chamada: 1, ajudou: true });
    click("#conversa .sai");
    expect(text("#pe .resp")).toContain("✗ Ainda não");
  });

  it("texto da IA é texto puro e a falha devolve o que foi escrito", async () => {
    let fail = true;
    server({
      "POST /api/conversa": () =>
        fail
          ? new Response(JSON.stringify({ detail: "A IA não respondeu." }), { status: 503 })
          : { conversa: 1, chamada: 1, dica: 1, acabou: true, entendeu: true, mensagem: "<img src=x onerror=1>" },
    });
    await openAt("/aula/dado");
    await untilQuestion();
    click("#pista");
    await tick();
    await tick();
    expect(text("#falas")).toBe("A IA não respondeu.");
    const field = $("#escreve") as HTMLInputElement;
    expect(field.value).toBe("Quero uma pista.");
    expect(field).not.toBeDisabled();
    fail = false;
    click("#conversa .vai");
    await tick();
    expect(text("#falas")).toContain("<img src=x onerror=1>");
    expect($("#falas img")).toBeNull();
    expect(text("#falas")).not.toContain("A IA não respondeu.");
    expect($("#conversa")).toHaveClass("pronta");
    expect(document.activeElement).toBe($("#conversa .sai"));
  });
});

describe("fim", () => {
  it("aula: placar, frase do servidor, próxima aula, fontes e o que foi enviado", async () => {
    const calls = server();
    await openAt("/aula/dado");
    await untilEnd();
    expect(text("#passo h1")).toBe("Aula concluída");
    expect(text()).toContain("Marquei Estudei no seu edital.");
    expect(text()).toMatch(/Acertou (\d+) de \1 de primeira\./);
    expect(text()).toContain("Agora você reconhece:");
    expect(sent(calls, "/api/terminou")).toEqual([{ aula: "dado", modo: "aula", erros: 0 }]);
    expect(readLessons().dado).toEqual({ feito: localDay() });
    expect(text(".fim a")).toBe("Terminar por hoje");
    expect(text(".fim")).toContain("Fazer mais uma:");
    expect($(".fontes summary")!.textContent).toBe("De onde veio esta aula");
    expect($$(".fontes a")).toHaveLength(lessonById("dado")!.fontes.length);
    expect($("#volta")).not.toBeVisible();
    expect($$("#barra s.f")).toHaveLength($$("#barra s").length);
    expect(document.body.className).toBe("novo temcena acabou");
    expect(document.activeElement).toBe($("#passo h1"));
  });

  it("servidor fora: avisa, não marca, e tentar de novo marca", async () => {
    let off = true;
    const calls = server({
      "POST /api/terminou": () =>
        off
          ? new Response("{}", { status: 500 })
          : { situacao: "estudou", dias: null, estado: { feito: localDay() }, edital: { "a|b": 1 }, quando: 9 },
    });
    await openAt("/aula/dado");
    await untilEnd();
    expect(text()).toContain("Não consegui marcar esta aula. O servidor não respondeu.");
    expect(readLessons().dado.feito).toBeUndefined();
    off = false;
    click("#denovofim");
    expect($("#denovofim")).toBeDisabled();
    await tick();
    await tick();
    expect(text()).toContain("Marquei Estudei");
    expect($("#denovofim")).toBeNull();
    expect(readLessons().dado.feito).toBe(localDay());
    expect(sent(calls, "/api/terminou")).toHaveLength(2);
  });

  it("dois toques no último passo não contam duas vezes", async () => {
    let release = () => {};
    const calls = server({
      "POST /api/terminou": () =>
        new Promise(r => {
          release = () => r({ situacao: "refez", dias: null, estado: {}, edital: {}, quando: 1 });
        }),
    });
    stored({ dado: done });
    await openAt("/aula/dado?erros=p3");
    advance();
    answer(true);
    const last = $("#pe > button")!;
    act(() => {
      last.click();
      last.click();
    });
    await tick();
    expect($("#pe button")).toBeNull();
    expect(sent(calls, "/api/terminou")).toHaveLength(1);
    await act(async () => release());
    await tick();
    expect(text("#passo h1")).toBe("Erros revistos");
  });

  it.each([
    [true, "continua na sua lista"],
    [false, "saiu da sua lista"],
  ])("Rever o que errei com ajuda=%s: %s", async (help, phrase) => {
    const calls = server({
      "POST /api/terminou": { situacao: "erros", dias: null, estado: done, edital: {}, quando: 9 },
    });
    stored({ dado: done });
    await openAt("/aula/dado?erros=p3");
    await untilQuestion();
    if (help) {
      click("#pista");
      await tick();
      click("#conversa .x");
    }
    answer(true);
    advance();
    await tick();
    await tick();
    expect(text("#passo h1")).toBe("Erros revistos");
    expect(text()).toContain(phrase);
    expect(text()).not.toContain("Agora você reconhece");
    expect(text(".fim a")).toBe("Voltar para Hoje");
    expect(text(".fim")).not.toContain("Rever a explicação");
    expect(sent(calls, "/api/terminou")).toEqual([{ aula: "dado", modo: "erros", erros: 0 }]);
    expect(events(calls).every(e => e.modo === "erros")).toBe(true);
  });

  it("revisão com erro oferece rever a explicação, que abre a aula do começo", async () => {
    server();
    stored({ dado: { ...done, n: 0 } });
    const router = await openAt("/aula/dado?modo=revisao");
    await untilEnd(false);
    expect(text("#passo h1")).toBe("Revisão feita");
    click($$(".fim a.leve").at(-1)!);
    await tick();
    expect(router.state.location.pathname + router.state.location.search).toBe("/aula/dado");
    expect(text("#passo h1")).toBe("O que é proteção de dados?");
  });
});

describe("aula em teste e sem conexão", () => {
  it("vai até o fim sem gravar nem enviar nada", async () => {
    const calls = server();
    stored({ acesso: { p: 2 } });
    const before = JSON.stringify({ ...localStorage });
    await openAt("/aula/cadeado?teste");
    await untilEnd(false, () => expect($("#pista")).toBeNull());
    expect(text()).toContain("Esta é uma aula de teste: nada foi marcado no seu edital.");
    expect(JSON.stringify({ ...localStorage })).toBe(before);
    expect(calls).toEqual([]);
  });

  it("sem servidor a resposta espera na fila", async () => {
    serverOff();
    await openAt("/aula/dado");
    await untilQuestion();
    answer(true);
    await tick();
    expect(queue()).toHaveLength(1);
  });

  it("sem servidor a pista avisa", async () => {
    serverOff();
    vi.spyOn(console, "error");
    await openAt("/aula/dado");
    await untilQuestion();
    click("#pista");
    await tick();
    expect(text("#falas")).toContain("O servidor não respondeu.");
  });
});
