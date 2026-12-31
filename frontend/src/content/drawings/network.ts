import { lado } from "./layouts";
import { pc } from "./objects";
import { AM, CO, TI, VM, W } from "./palette";
import { ana, betoFeliz, caio } from "./people";
import { borda, ci, fio, g, li, pa, r, tx } from "./shapes";

/** Peças das aulas de redes: topologias, prédios, carros. */
export const no = (x: number, y: number, X: number, Y: number) => fio(`M${x} ${y}L${X} ${Y}`);
export const estrela = (x: number, y: number, a: number, b: number, s: number, t: string) =>
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]
    .map(([i, j]) => no(x, y, x + i * a, y + j * b))
    .join("") +
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]
    .map(([i, j]) => pc(x + i * a, y + j * b, s))
    .join("") +
  t;
/* peças das explicações de outro jeito */
export const centro = (x: number, y: number, s = 1, c = AM) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-32, -20, 64, 40, c, 10, borda) + [0, 1, 2, 3].map(i => ci(-18 + i * 12, 0, 3.4, TI)).join(""),
  );
export const lugar = (x: number, y: number, w = 236, nomes = ["caixa", "cozinha"], s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-w / 2, 0, w, 150, W, 12, borda) +
      pa(`M${-w / 2 - 12} -12H${w / 2 + 12}V16H${-w / 2 - 12}Z`, CO, borda) +
      li(`M${-w / 4} -12V16M0 -12V16M${w / 4} -12V16`) +
      li(`M${-w / 4} 74H${w / 4}`, TI, 5) +
      pc(-w / 4, 64, 1.2) +
      pc(w / 4, 64, 1.2) +
      tx(-w / 4, 124, nomes[0], 17) +
      tx(w / 4, 124, nomes[1], 17),
  );
export const predio = (x: number, y: number, w: number, h: number, c: string) =>
  r(x, y, w, h, c, 6, borda) +
  [0, 1, 2]
    .map(a =>
      [0, 1]
        .map(b =>
          r(
            x + w * (0.2 + b * 0.37),
            y + h * (0.13 + a * 0.28),
            w * 0.22,
            h * 0.16,
            "#fff3c4",
            2,
            `stroke="${TI}" stroke-width="2"`,
          ),
        )
        .join(""),
    )
    .join("");
export const janela = (x: number, y: number) => r(x, y, 46, 40, "#fff3c4", 4, `stroke="${TI}" stroke-width="2"`);
export const num = (x: number, y: number, t: string, c = AM, w = 60, f = 19) =>
  r(x - w / 2, y - 18, w, 36, c, 9, borda) + tx(x, y + 7, t, f);
export const carro = (x: number, y: number, c: string, t: string) =>
  g(
    `translate(${x} ${y})`,
    pa("M-46 6C-46 -10 -36 -12 -28 -14L-18 -34H18L28 -14C36 -12 46 -10 46 6V22H-46Z", c, borda) +
      pa("M-15 -28H15L21 -13H-21Z", "#d9e0ff", `stroke="${TI}" stroke-width="2"`) +
      r(-38, 22, 16, 14, TI, 4) +
      r(22, 22, 16, 14, TI, 4) +
      ci(-34, -1, 5, "#fff3c4") +
      ci(34, -1, 5, "#fff3c4") +
      r(-22, 2, 44, 18, W, 4, `stroke="${TI}" stroke-width="2"`) +
      tx(0, 17, t, 15),
  );
export const carrinho = (x: number, y: number, c: string, vira = 1) =>
  g(
    `translate(${x} ${y}) scale(${vira} 1)`,
    pa("M-26 8V-4H-14L-6 -16H10L18 -4H26V8Z", c, borda) + ci(-14, 9, 6, TI) + ci(14, 9, 6, TI),
  );
export const bate = (x: number, y: number) =>
  pa(`M${x} ${y - 20}l5 12l13 -5l-6 12l12 6l-13 3l2 13l-11 -8l-10 9l1 -13l-14 -2l12 -7l-7 -12l13 5z`, VM);
export const rua = (x: number, y: number, w: number, h = 30) =>
  r(x, y, w, h, "#59608c", 6) +
  `<path d="M${x + 10} ${y + h / 2}H${x + w - 8}" stroke="#fff" stroke-width="2.5" stroke-dasharray="10 9"/>`;
export const fones = (x: number, y: number, s: number) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    li("M-27 2C-30 -42 30 -42 27 2", VM, 6) + r(-34, -8, 12, 24, VM, 5, borda) + r(22, -8, 12, 24, VM, 5, borda),
  );
export const gente3 = (y: number, f = [(x: string) => x, (x: string) => x, (x: string) => x]) =>
  f[0](caio(60, y, 0.62)) + f[1](betoFeliz(180, y, 0.62)) + f[2](ana(300, y, 0.62));
export const barramento = (x: number, y: number, w: number, s: number, alto: number) =>
  fio(`M${x - w} ${y}H${x + w}`, TI, 7) +
  [-0.72, 0, 0.72]
    .map(
      (a, i) =>
        no(x + a * w, y, x + a * w, y + (i % 2 ? alto : -alto)) + pc(x + a * w, y + (i % 2 ? alto : -alto), s),
    )
    .join("");
type Point = [number, number];

export const anel5 = (x: number, y: number, R: number, quem: (x: number, y: number) => string) => {
  const p = [0, 1, 2, 3, 4].map(
    i => [x + R * Math.sin(i * 1.2566), y - R * Math.cos(i * 1.2566)].map(Math.round) as Point,
  );
  return p.map((a, i) => no(...a, ...p[(i + 1) % 5])).join("") + p.map(a => quem(...a)).join("");
};
export const malha4 = (x: number, y: number, a: number, b: number, quem: (x: number, y: number) => string) => {
  const p: Point[] = [
    [x - a, y - b],
    [x + a, y - b],
    [x - a, y + b],
    [x + a, y + b],
  ];
  return (
    p
      .map((q, i) =>
        p
          .slice(i + 1)
          .map(z => no(...q, ...z))
          .join(""),
      )
      .join("") + p.map(q => quem(...q)).join("")
  );
};
export const cara = (c: string) => (x: number, y: number) =>
  ci(x, y, 13, c, borda) +
  ci(x - 4, y - 2, 1.8, TI) +
  ci(x + 4, y - 2, 1.8, TI) +
  li(`M${x - 4} ${y + 4}Q${x} ${y + 7} ${x + 4} ${y + 4}`, TI, 2);
export const letra = (y: number, l: string, nome: string, d: string) =>
  "<g>" +
  lado(y, 72) +
  num(48, y + 36, l, W, 44, 26) +
  tx(84, y + 32, nome, 18, "start") +
  tx(84, y + 54, d, 15.5, "start", "leve") +
  "</g>";
