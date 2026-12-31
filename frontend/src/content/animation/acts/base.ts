import type { Frame, Query, Timeline } from "../../types";
import { quebra } from "../../drawings/figures";
import { C } from "../../drawings/palette";
import { pessoas } from "../../drawings/people";
import { borda, pa, tx } from "../../drawings/shapes";
import { lugar, vive } from "../places";

/** O que todo ato usa: limites de texto, balão, mão e a montagem da cena. */
export const p = (c: string, x: string) => `<g class="${c}">${x}</g>`;
let n = 0;
/** nome único para os recortes */
export const novo = () => "ato" + n++;
export const erro = (t: string) => {
  throw Error(t);
};
export const linhas = (t: string | number, max: number, lim: number, onde: string) => {
  const l = quebra(String(t), max);
  if (l.length > lim || l.some(x => x.length > max))
    erro(`${onde}: “${t}” não cabe (até ${lim} linhas de ${max} letras)`);
  return l;
};
export const curto = (t: string | number, max: number, onde: string) =>
  String(t).length > max ? erro(`${onde}: “${t}” passa de ${max} letras`) : t;
export const gente = (nome: string, x: number, y: number, s: number) =>
  (pessoas[nome] || erro("pessoa desconhecida: " + nome))(x, y, s);
export const dedo = p(
  "dedo",
  pa("M-9 6a9 9 0 0 1 18 0V34L30 40Q38 44 36 54L30 86H-14L-30 52Q-32 42 -22 42L-9 50Z", "#efb58b", borda),
);
export const balao = (x: number, y: number, w: number, ls: string[], lado: number) => {
  const h = ls.length * 22 + 20;
  return (
    pa(
      `M${x + 18} ${y}H${x + w - 18}Q${x + w} ${y} ${x + w} ${y + 18}V${y + h - 18}Q${x + w} ${y + h} ${x + w - 18} ${y + h}H${lado + 26}L${lado} ${y + h + 18}L${lado + 4} ${y + h}H${x + 18}Q${x} ${y + h} ${x} ${y + h - 18}V${y + 18}Q${x} ${y} ${x + 18} ${y}Z`,
      C.W,
      borda,
    ) + ls.map((t, k) => tx(x + w / 2, y + 26 + k * 22, t, 17)).join("")
  );
};

/** O que todo ato recebe: a legenda e, se houver, o lugar do fundo. */
export interface ActBase {
  fala: string;
  fundo?: string;
  suporte?: string;
}

export const ato = (o: ActBase, desenho: string, move: Frame["move"]): Frame => {
  if (!o.fala) erro("cena sem fala");
  curto(o.fala.replace(/<[^>]*>/g, ""), 80, "fala");
  return {
    fala: o.fala,
    desenho: lugar(o.fundo === "escola" && o.suporte === "quadro" ? "sala" : (o.fundo ?? "")) + desenho,
    move(tl: Timeline, q: Query) {
      vive(q);
      move(tl, q);
    },
  };
};
