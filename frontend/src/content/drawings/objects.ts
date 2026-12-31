import { AM, AZ, CO, LI, TI, VD, VE, VM, W } from "./palette";
import { ana, betoFeliz } from "./people";
import { borda, ci, g, li, pa, r, tx } from "./shapes";

/** Objetos das aulas de computador, segurança e lei. */
export const doc = (x: number, y: number, t: string, s = 1, rot = 0, f = 22, sub = "") =>
  g(
    `translate(${x} ${y}) rotate(${rot}) scale(${s})`,
    pa("M-52 -70H30L52 -48V70H-52Z", W, borda) +
      pa("M30 -70L52 -48H30Z", TI) +
      tx(0, -28, t, f) +
      (sub ? tx(0, -8, sub, 15, "middle", "leve") : "") +
      li("M-34 14H34M-34 30H34M-34 46H10", "#aeb4d3", 5),
  );
export const cad = (x: number, y: number, s = 1, c = AM) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    li("M-13 -4V-16a13 13 0 0 1 26 0V-4", TI, 6) +
      r(-22, -6, 44, 34, c, 8, borda) +
      ci(0, 8, 4.5, TI) +
      li("M0 9V17", TI, 4),
  );
export const escudo = (x: number, y: number, s = 1, c = W) =>
  g(`translate(${x} ${y}) scale(${s})`, pa("M0 -60L52 -42V0C52 32 28 54 0 64C-28 54 -52 32 -52 0V-42Z", c, borda));
export const certo = (x: number, y: number, s = 1) =>
  g(`translate(${x} ${y}) scale(${s})`, ci(0, 0, 14, VD, borda) + li("M-6 0L-1 5L7 -5", W, 3.6));
export const errado = (x: number, y: number, s = 1) =>
  g(`translate(${x} ${y}) scale(${s})`, ci(0, 0, 14, VM, borda) + li("M-5 -5L5 5M5 -5L-5 5", W, 3.6));
export const tela = (x: number, y: number, w: number, h: number, dentro = "") =>
  "<g>" +
  r(x, y, w, h, W, 10, borda) +
  pa(
    `M${x} ${y + 20}V${y + 10}Q${x} ${y} ${x + 10} ${y}H${x + w - 10}Q${x + w} ${y} ${x + w} ${y + 10}V${y + 20}Z`,
    TI,
  ) +
  [0, 1, 2].map(i => ci(x + 13 + i * 11, y + 10, 3.2, [CO, AM, VE][i])).join("") +
  dentro +
  "</g>";
export const banco = (x: number, y: number, s = 1, c = W) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    pa("M-36 -30V32C-36 48 36 48 36 32V-30Z", c, borda) +
      `<ellipse cx="0" cy="-30" rx="36" ry="12" fill="${LI}" ${borda}/>` +
      li("M-36 -8C-36 6 36 6 36 -8M-36 14C-36 28 36 28 36 14"),
  );
export const crach = (x: number, y: number, s = 1, t = "crachá", c = W) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    li("M-12 -32L0 -50L12 -32", TI, 3) +
      r(-34, -32, 68, 64, c, 9, borda) +
      r(-9, -28, 18, 6, TI, 3) +
      tx(0, 5, t, 16) +
      li("M-18 18H18", "#aeb4d3", 5),
  );
export const cart = (x: number, y: number, s = 1, quem = betoFeliz) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-54, -34, 108, 68, W, 9, borda) +
      r(-46, -26, 40, 52, "#d9e0ff", 5) +
      quem(-26, -4, 0.4) +
      li("M6 -16H42M6 0H42M6 16H30", "#aeb4d3", 5),
  );
export const fone = (x: number, y: number, s = 1, t = "app") =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-29, -52, 58, 104, TI, 12) + r(-24, -42, 48, 80, "#d9e0ff", 5) + ci(0, 45, 3.5, W) + tx(0, 6, t, 17),
  );
export const agenda = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-40, -38, 80, 78, W, 9, borda) +
      pa("M-40 -18V-29Q-40 -38 -31 -38H31Q40 -38 40 -29V-18Z", VM, borda) +
      li("M-20 -46V-32M20 -46V-32", TI, 5) +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map(i => r(-30 + (i % 4) * 16, -6 + (i >> 2) * 18, 11, 11, i === 2 ? AM : "#d9dced", 3))
        .join(""),
  );
export const pc = (x: number, y: number, s = 1, c = "#d9e0ff") =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-26, -22, 52, 36, W, 6, borda) + r(-20, -16, 40, 24, c, 3) + li("M0 14V24M-14 24H14", TI, 4),
  );
export const caixa = (x: number, y: number, t: string, c: string, w = 110) =>
  "<g>" +
  r(x - w / 2, y - 21, w, 42, c, 10, borda) +
  tx(x, y + 1, t, 18) +
  [0, 1, 2, 3].map(i => ci(x - 18 + i * 12, y + 12, 3, i % 2 ? TI : VD)).join("") +
  "</g>";
export const rot = (x: number, y: number, s = 1, t = "roteador") =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    li("M-34 -20V-50M34 -20V-50", TI, 5) +
      ci(-34, -52, 5, VM) +
      ci(34, -52, 5, VM) +
      r(-56, -22, 112, 44, AM, 12, borda) +
      tx(0, 2, t, 18) +
      [0, 1, 2, 3].map(i => ci(-18 + i * 12, 13, 3, i % 2 ? TI : VD)).join(""),
  );
export const nuvem = (x: number, y: number, t = "internet", s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    pa("M-40 30C-66 30 -66 -4 -40 -6C-38 -36 2 -42 12 -18C36 -30 60 -8 48 8C64 14 58 30 42 30Z", W, borda) +
      tx(-1, 18, t, 17),
  );
export const wifi = (x: number, y: number, s = 1) =>
  g(`translate(${x} ${y}) scale(${s})`, li("M-24 -10Q0 -34 24 -10M-14 2Q0 -12 14 2", TI, 5) + ci(0, 13, 5, TI));
export const env = (x: number, y: number, s = 1) =>
  g(`translate(${x} ${y}) scale(${s})`, r(-36, -24, 72, 48, W, 6, borda) + li("M-34 -21L0 6L34 -21"));
export const lupa = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    li("M12 12L30 30", TI, 9) + ci(0, 0, 18, "#d9f4ff", `stroke="${TI}" stroke-width="5"`),
  );
export const caderno = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-24, -30, 48, 60, AM, 6, borda) + li("M-14 -30V30", TI, 3) + li("M-6 -14H16M-6 0H16M-6 14H8", TI, 3),
  );
export const ficha = (x: number, y: number, s = 1, quem = ana, t = "") =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-78, -50, 156, 100, W, 12, borda) +
      r(-66, -38, 54, 72, "#d9e0ff", 7) +
      quem(-39, -6, 0.56) +
      (t ? tx(33, -20, t, 16) : li("M0 -26H60", TI, 7)) +
      li("M0 -2H60M0 16H60M0 34H36", "#aeb4d3", 6),
  );
export const digital = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    li("M-20 14C-24 -30 24 -30 20 14M-12 20C-16 -16 16 -16 12 20M-4 24C-6 -4 6 -4 4 24", TI, 4),
  );
export const olho = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    pa("M-34 0Q0 -34 34 0Q0 34 -34 0Z", W, borda) + ci(0, 0, 11, AZ) + ci(0, 0, 5, TI),
  );
export const bolo = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-44, -8, 88, 40, "#f5d6a8", 8, borda) +
      pa("M-44 4V-8Q-44 -18 -34 -18H34Q44 -18 44 -8V4Q33 16 22 4Q11 16 0 4Q-11 16 -22 4Q-33 16 -44 4Z", CO, borda) +
      li("M0 -20V-36", TI, 4) +
      ci(0, -40, 5, VM) +
      li("M-56 34H56", TI, 5),
  );
export const preco = (x: number, y: number, t: string, c = AM) =>
  g(`translate(${x} ${y})`, pa("M-46 0L-32 -20H46V20H-32Z", c, borda) + ci(-32, 0, 4, W) + tx(9, 6, t, 17));
export const cartao = (x: number, y: number, w: number, h: number, a: string, b = "", c = W, f = 18) =>
  "<g>" +
  r(x, y, w, h, c, 12, borda) +
  tx(x + w / 2, y + (b ? h / 2 - 3 : h / 2 + 6), a, f) +
  (b ? tx(x + w / 2, y + h / 2 + 17, b, 15, "middle", "leve") : "") +
  "</g>";
