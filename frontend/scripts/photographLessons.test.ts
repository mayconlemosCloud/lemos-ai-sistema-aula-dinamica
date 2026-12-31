// @vitest-environment node
import { describe, expect, it } from "vitest";
import { lessonById } from "../src/content";
import { photoName, readArguments } from "./photos/arguments";
import { drawingProblems, screenProblems, type Box, type Drawing } from "./photos/checks";
import { lessonDrawings, rightOption } from "./photos/drawings";
import { freePortPair, startServer } from "./photos/server";
import { sheetHtml, sheetLayout } from "./photos/sheet";

const box = (left: number, top: number, right: number, bottom: number): Box => ({ left, top, right, bottom });
const figure = (texts: [string, Box][], film = false) => ({
  box: box(0, 0, 100, 100),
  film,
  texts: texts.map(([text, b]) => ({ text, box: b })),
});
const screen = (figures: ReturnType<typeof figure>[], more = {}) => ({ wider: false, figures, cramped: [], ...more });

describe("argumentos e nomes", () => {
  it("aulas e largura", () => {
    expect(readArguments(["a", "b"])).toEqual({ ids: ["a", "b"], width: 360, height: 740 });
    expect(readArguments(["--largura=1440", "a"])).toEqual({ ids: ["a"], width: 1440, height: 860 });
  });
  it("recusa pedido sem aula ou largura sem sentido", () => {
    expect(() => readArguments(["--largura=500"])).toThrow("diga quais aulas");
    expect(() => readArguments(["--largura=abc", "a"])).toThrow("largura inválida");
  });
  it("só a largura do celular fica fora do nome", () => {
    expect(photoName("rede", "aula", 360)).toBe("rede-aula.png");
    expect(photoName("rede", "historia", 1440)).toBe("rede-historia-1440.png");
  });
});

describe("o que sai do lugar na tela", () => {
  it("tela boa não aponta nada", () => {
    expect(screenProblems(screen([figure([["a", box(10, 10, 30, 20)], ["b", box(10, 30, 30, 40)]])]))).toEqual([]);
  });
  it("página larga, texto fora da figura e frase que não cabe", () => {
    const found = screenProblems(screen([figure([["fora", box(90, 10, 104, 20)]])], { wider: true, cramped: ["x"] }));
    expect(found).toEqual(["a página passa da largura", "sai da figura: fora", "frase não cabe: x"]);
  });
  it.each([
    ["esquerda", box(-4, 10, 20, 20)],
    ["baixo", box(10, 90, 20, 106)],
    ["cima", box(10, -7, 20, 5)],
  ])("texto que sai por %s", (_, b) => {
    expect(screenProblems(screen([figure([["t", b]])]))).toEqual(["sai da figura: t"]);
  });
  it("um texto em cima do outro, com folga para encostar", () => {
    const over = [["a", box(10, 10, 40, 30)], ["b", box(30, 15, 60, 35)]] as [string, Box][];
    expect(screenProblems(screen([figure(over)]))).toEqual(["um em cima do outro: a / b"]);
    expect(screenProblems(screen([figure([over[0], ["b", box(38, 15, 60, 35)]])]))).toEqual([]);
  });
  it("na história, o mesmo texto repetido é movimento", () => {
    const twice = [["a", box(10, 10, 40, 30)], ["a", box(12, 12, 42, 32)]] as [string, Box][];
    expect(screenProblems(screen([figure(twice, true)]))).toEqual([]);
    expect(screenProblems(screen([figure(twice)]))).toHaveLength(1);
  });
});

describe("desenho medido sozinho", () => {
  const drawing = (more: Partial<Drawing>): Drawing => ({
    where: "rede capa",
    box: box(0, 0, 300, 200),
    scale: 1,
    frames: [],
    texts: [],
    ...more,
  });
  it("texto que passa da caixa que o contém", () => {
    const found = drawingProblems(
      drawing({
        frames: [box(0, 0, 200, 100), box(10, 10, 80, 60)],
        texts: [{ text: "oi", box: box(20, 20, 90, 30), size: 12 }],
      }),
    );
    expect(found).toEqual(["rede capa: “oi” passa 10"]);
  });
  it("caixa pequena não vale de moldura; letra miúda é apontada", () => {
    const found = drawingProblems(
      drawing({ frames: [box(10, 10, 40, 30)], texts: [{ text: "oi", box: box(12, 12, 60, 20), size: 8 }] }),
    );
    expect(found).toEqual(["rede capa: “oi” letra 8.0"]);
  });
});

describe("apoios", () => {
  it("folha com o nome de cada foto", () => {
    expect(sheetLayout("historia", 360)).toEqual({ thumb: 300, columns: 6 });
    expect(sheetLayout("aula", 360).columns).toBe(7);
    expect(sheetLayout("aula", 1440).columns).toBe(3);
    const html = sheetHtml([{ label: "tela 0", png: Buffer.from("x") }], sheetLayout("aula", 360));
    expect(html).toContain("tela 0<img");
    expect(html).toContain("base64,eA==");
  });

  it("porta: nunca a do sistema em uso, e as duas livres", async () => {
    // 8790 e 8791 são recusadas antes de perguntar; 25000 tem a vizinha ocupada
    const values = [8790, 8789, 25000, 26000].map(port => (port - 20000) / 20000 + 1e-9);
    let i = 0;
    await expect(freePortPair(() => values[i++], async port => port !== 25001)).resolves.toBe(26000);
    await expect(freePortPair(() => 0.5, async () => false)).rejects.toThrow("porta livre");
  });

  it("espera quando outro comando está montando a tela; outro erro passa adiante", async () => {
    const server = { url: "u", port: 1, temp: "t", stop: () => {} };
    let calls = 0;
    const busy = async () => {
      if (++calls < 3) throw new Error("Found another Vite build process");
      return server;
    };
    await expect(startServer(busy, 0)).resolves.toBe(server);
    expect(calls).toBe(3);
    const broken = async () => Promise.reject(new Error("sem python"));
    await expect(startServer(broken, 0)).rejects.toThrow("sem python");
  });

  it("junta os desenhos da aula, inclusive das outras explicações", () => {
    const lesson = lessonById("dado")!;
    const drawings = lessonDrawings(lesson);
    expect(drawings[0][0]).toBe("dado capa");
    expect(drawings.some(([where]) => where.startsWith("dado direito 0."))).toBe(true);
    expect(drawings.every(([, html]) => html.includes("<svg"))).toBe(true);
  });

  it("acha a opção certa pelo título e pelas opções", () => {
    const lesson = lessonById("dado")!;
    const step = lesson.passos().find(s => s.op)!;
    const plain = (html: string) => html.replace(/<[^>]*>/g, "");
    expect(rightOption(lesson, plain(step.t!), step.op!.map(plain), plain)).toBe(step.ok);
    expect(() => rightOption(lesson, "outra", [], plain)).toThrow("pergunta não achada");
  });
});
