import { CO, PAO, TI, W } from "./palette";
import { borda, ci, g, li, pa, r, svg, tx } from "./shapes";

/** Coisas que aparecem nas cenas: papéis, pão, loja, relógio... */
export const papel = (x: number, y: number, rot = 0, s = 1, velha = 0) =>
  g(
    `translate(${x} ${y}) rotate(${rot}) scale(${s})`,
    pa("M-52 -70H30L52 -48V70H-52Z", velha ? "#f1dfb4" : W, borda) +
      pa("M30 -70L52 -48H30Z", TI) +
      tx(-6, -34, "LEI", 24) +
      li("M-34 -14H34M-34 4H34M-34 22H34M-34 40H10", velha ? "#c2a769" : "#aeb4d3", 5),
  );
export const etiqueta = (x: number, y: number) =>
  g(
    `translate(${x} ${y}) rotate(8)`,
    li("M-52 -4C-64 -14 -70 -8 -78 -2") +
      pa("M-52 -4L-36 -25H56V17H-36Z", CO, borda) +
      ci(-38, -4, 4, W) +
      tx(12, 2, "saiu hoje", 16),
  );
export const pao = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) rotate(-12) scale(${s})`,
    `<ellipse cx="0" cy="0" rx="38" ry="18" fill="${PAO}" ${borda}/>` +
      li("M-18 -8L-10 6M-3 -10L5 6M12 -9L20 5", "#ffe2ab", 4),
  );
export const loja = (x: number, y: number, s = 1) =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    r(-32, -14, 64, 46, W, 3, borda) +
      pa("M-38 -34H38V-16H-38Z", CO, borda) +
      li("M-13 -34V-16M13 -34V-16") +
      [-20, 0, 20]
        .map(a => ci(a, 6, 6, "#efb58b") + pa(`M${a - 9} 31C${a - 9} 12 ${a + 9} 12 ${a + 9} 31Z`, "#4b5bd6"))
        .join(""),
  );
export const porta = (x: number, y: number) =>
  r(x - 48, y - 92, 96, 166, W, 8, borda) + r(x - 38, y - 82, 76, 156, "#aee9da", 4);
export const relogio = (x: number, y: number) =>
  "<g>" +
  ci(x, y, 34, W, borda) +
  li(`M${x} ${y - 27}V${y - 24}M${x} ${y + 24}V${y + 27}M${x - 27} ${y}H${x - 24}M${x + 24} ${y}H${x + 27}`) +
  li(`M${x} ${y}V${y - 20}M${x} ${y}L${x - 7} ${y + 13}`, "#8a1c05", 4) +
  "</g>";
export const folhinha = (x: number, y: number) =>
  "<g>" +
  r(x - 32, y - 32, 64, 66, W, 8, borda) +
  pa(
    `M${x - 32} ${y - 14}V${y - 24}Q${x - 32} ${y - 32} ${x - 24} ${y - 32}H${x + 24}Q${x + 32} ${y - 32} ${x + 32} ${y - 24}V${y - 14}Z`,
    "#e4573d",
    borda,
  ) +
  tx(x, y + 16, "HOJE", 17) +
  "</g>";
export const fundo = (x: string) => svg(160, 176, r(0, 0, 160, 176, "#ffe7a8") + x);
