import type { Query } from "../types";
import { gsap } from "gsap";
import { bolo } from "../drawings/objects";
import { C } from "../drawings/palette";
import { borda, ci, g, li, pa, r } from "../drawings/shapes";
import { erro, novo, p } from "./acts/base";

/* lugares */
export const predios = [
  [0, 60],
  [44, 90],
  [92, 50],
  [130, 104],
  [186, 72],
  [236, 96],
  [286, 58],
  [330, 84],
]
  .map(
    ([x, h], k) =>
      r(x, 150 - h, 38, h, k % 2 ? "#8fc9ef" : "#a9d8f5") +
      [0, 1].map(a => r(x + 9 + a * 13, 160 - h, 7, 9, C.W)).join(""),
  )
  .join("");
export const parede = (c: string, chao: string, x: string) =>
  r(8, 6, 344, 240, c, 22) + pa("M8 196H352V224Q352 246 330 246H30Q8 246 8 224Z", chao) + x;
export const janela = (x: number, y: number, w: number, h: number) =>
  r(x, y, w, h, "#dff2fd", 10, borda) + li(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, C.TI, 3);
export const LUGAR: Record<string, () => string> = {
  nenhum: () => "",
  onibus: () => {
    const id = novo();
    return (
      r(8, 6, 344, 240, C.CLARO, 22) +
      `<clipPath id="${id}"><rect x="24" y="36" width="312" height="114" rx="14"/></clipPath><g clip-path="url(#${id})">` +
      r(24, 36, 312, 114, "#dff2fd") +
      p("rua", predios + g("translate(372 0)", predios)) +
      "</g>" +
      r(24, 36, 312, 114, "none", 14, borda) +
      li("M8 22H352", C.TI, 6) +
      [70, 110, 290].map(x => p("alca", li(`M${x} 22V46`, C.TI, 4) + ci(x, 56, 10, "none", borda))).join("")
    );
  },
  rua: () =>
    r(8, 6, 344, 240, "#dff2fd", 22) +
    g("translate(8 46) scale(.94 1)", predios) +
    pa("M8 196H352V224Q352 246 330 246H30Q8 246 8 224Z", "#8d94b8") +
    li("M36 222H76M116 222H156M196 222H236M276 222H316", C.W, 5),
  padaria: () =>
    parede(
      "#ffe7a8",
      "#c98a45",
      li("M30 60H150M210 60H330", C.TI, 6) +
        [52, 92, 130, 232, 272, 310]
          .map((x, k) =>
            g(
              `translate(${x} 48) scale(.42)`,
              k % 2
                ? bolo(0, -4)
                : `<ellipse cx="0" cy="4" rx="38" ry="18" fill="#d9924a" ${borda}/>` +
                    li("M-18 -4L-10 10M-3 -6L5 10M12 -5L20 9", "#ffe2ab", 4),
            ),
          )
          .join(""),
    ),
  casa: () =>
    parede(
      "#ffe9df",
      "#d9a07c",
      janela(40, 34, 92, 70) + r(238, 36, 74, 54, C.AM, 5, borda) + pa("M244 84L264 58L280 74L290 64L306 84Z", C.VE),
    ),
  escritorio: () =>
    parede(
      "#e6e8f4",
      "#aeb4d3",
      janela(36, 32, 110, 72) +
        li("M214 74H326", C.TI, 6) +
        [226, 244, 262, 286, 304]
          .map((x, k) => r(x, 36, 15, 36, [C.VM, C.AM, C.AZ, C.VE, C.CO][k], 2, borda))
          .join(""),
    ),
  escola: () =>
    parede(
      "#fff3d1",
      "#d9a45c",
      r(56, 28, 248, 84, "#1d6b5c", 8, `stroke="#8a5a2b" stroke-width="7"`) +
        li("M82 58H170M82 80H138", "#ffffff88", 4),
    ),
  sala: () => parede("#fff3d1", "#d9a45c", ""),
  orgao: () =>
    parede(
      "#e9edff",
      "#aeb4d3",
      pa("M64 74L180 22L296 74Z", C.W, borda) +
        r(72, 74, 216, 14, C.AM, 2, borda) +
        [92, 140, 208, 256].map(x => r(x, 88, 16, 108, C.W, 2, borda)).join(""),
    ),
  servidores: () =>
    parede(
      "#3a4175",
      "#262b55",
      [34, 104, 200, 270]
        .map(
          x =>
            r(x, 30, 56, 160, "#1a1f45", 6, `stroke="#6f78b5" stroke-width="3"`) +
            [0, 1, 2, 3, 4]
              .map(
                k =>
                  r(x + 8, 42 + k * 28, 40, 18, "#4a5290", 3) +
                  p("luz", ci(x + 40, 51 + k * 28, 3.4, k % 2 ? C.AM : C.VE)),
              )
              .join(""),
        )
        .join(""),
    ),
};
export const lugar = (nome: string) => (LUGAR[nome || "nenhum"] || erro("lugar desconhecido: " + nome))();
export const vive = (q: Query) => {
  const a = q(".rua"),
    b = q(".alca"),
    c = q(".luz");
  if (a.length) gsap.to(a, { x: -372, duration: 9, repeat: -1, ease: "none" });
  if (b.length)
    gsap.fromTo(
      b,
      { rotation: -7 },
      { rotation: 7, transformOrigin: "50% 0%", duration: 0.8, yoyo: true, repeat: -1, ease: "sine.inOut" },
    );
  if (c.length) gsap.to(c, { opacity: 0.25, duration: 0.5, stagger: { each: 0.13, repeat: -1, yoyo: true } });
};
