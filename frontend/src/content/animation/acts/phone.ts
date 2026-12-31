import { fig as figura } from "../../drawings/figures";
import { certo } from "../../drawings/objects";
import { C } from "../../drawings/palette";
import { borda, g, r, tx } from "../../drawings/shapes";
import { MOVES as M } from "../ritmo";
import { type ActBase, ato, curto, dedo, erro, linhas, novo, p } from "./base";

/* miolo do celular */
export const visor = (titulo: string, corpo: string, frente = "") => {
  const id = novo();
  return (
    r(84, 4, 192, 262, C.TI, 24) +
    `<clipPath id="${id}"><rect x="93" y="16" width="174" height="250" rx="14"/></clipPath><g clip-path="url(#${id})">` +
    r(93, 16, 174, 250, C.W) +
    p("pagina", corpo) +
    r(93, 16, 174, 34, C.VE) +
    tx(180, 39, curto(titulo, 19, "título do celular"), 17) +
    frente +
    "</g>"
  );
};

/* celular na mão. Use UM miolo: itens [[figura, texto]] (até 4) | texto "..." | campos [[nome, valor]] (até 3).
   Opcionais: aviso "texto" no pé, botoes ["Sim", "Não"], toque: nº do item ou do botão, ou "aviso" */
type Box = [x: number, y: number, w: number, h: number];

interface Phone extends ActBase {
  titulo: string;
  itens?: [figure: string, text: string][];
  campos?: [name: string, value: string][];
  texto?: string;
  aviso?: string;
  botoes?: string[];
  toque?: number | "aviso";
}

export function celular(o: Phone) {
  let corpo = "",
    frente = "",
    y = 58,
    rola = 0;
  const alvos: Box[] = [];
  if (o.itens) {
    corpo = o.itens
      .map(([f, t], k) => {
        alvos.push([103, 58 + k * 86, 154, 78]);
        return p(
          "peca",
          r(103, 58 + k * 86, 154, 78, C.CZ, 12) +
            figura(f, 146, 97 + k * 86, f[0] === "=" ? Math.min(0.8, 72 / (f.length * 10.5 + 4)) : 0.62) +
            linhas(t, 8, 2, "item do celular")
              .map((l, j, a) => tx(218, 103 + k * 86 + (j - (a.length - 1) / 2) * 20, l, 16))
              .join(""),
        );
      })
      .join("");
    if (o.itens.length > 4) erro("celular: até 4 itens");
  }
  if (o.campos) {
    corpo = o.campos
      .map(([a, b], k) =>
        p(
          "peca",
          tx(105, 72 + k * 56, curto(a, 18, "campo"), 15, "start", "leve") +
            r(103, 78 + k * 56, 154, 32, C.CZ, 8, borda) +
            p("valor", tx(113, 100 + k * 56, curto(b, 16, "valor do campo"), 16, "start")),
        ),
      )
      .join("");
    y = 62 + o.campos.length * 56;
    if (o.campos.length > 3) erro("celular: até 3 campos");
  }
  if (o.texto) {
    const l = linhas(o.texto, 18, 5, "texto do celular");
    corpo = p("peca", l.map((t, k) => tx(180, 80 + k * 22, t, 17)).join(""));
    y = 80 + l.length * 22;
  }
  if (o.botoes) {
    if (o.itens) erro("celular: botões não combinam com itens");
    if (y + o.botoes.length * 48 > 252) erro("celular: não cabem os botões; encurte o texto");
    corpo += o.botoes
      .map((b, k) => {
        alvos[k] = [105, y + k * 48, 150, 40];
        return p(
          "peca",
          r(105, y + k * 48, 150, 40, C.W, 12, borda) + tx(180, y + 26 + k * 48, curto(b, 15, "botão"), 17),
        );
      })
      .join("");
  }
  if (o.aviso) {
    const l = linhas(o.aviso, 21, 3, "aviso do celular"),
      h = 16 + l.length * 20;
    frente = p(
      "aviso",
      r(97, 252 - h, 166, h, C.AM, 12, borda) + l.map((t, k) => tx(180, 275 - h + k * 20, t, 15)).join(""),
    );
  }
  const toque: Box | null =
      o.toque === "aviso"
        ? [97, 190, 166, 60]
        : o.toque != null
          ? alvos[o.toque] || erro("celular: toque não existe")
          : null,
    tem = !!toque;
  if (o.itens && tem && o.toque !== "aviso" && o.toque! > 0) rola = 86 * (o.toque as number) - 6;
  if (tem && o.toque !== "aviso")
    corpo += p(
      "sel",
      r(...toque!, o.botoes ? C.VE : "none", 12, `stroke="${C.VD}" stroke-width="4"`) +
        (o.botoes ? tx(180, toque![1] + 26, o.botoes[o.toque as number], 17) : "") +
        certo(toque![0] + toque![2] - 8, toque![1] + 6, 0.9),
    );
  const ax = tem ? toque![0] + toque![2] * 0.84 : 0,
    ay = tem ? toque![1] + toque![3] * 0.82 - rola : 0;
  return ato(
    o,
    p("cel", visor(o.titulo, corpo, frente) + (tem ? p("mao", g(`translate(${ax} ${ay})`, dedo)) : "")),
    (tl, q) => {
      tl.from(q(".cel"), { y: 250, duration: 0.6, ease: "power3.out" }, 0);
      q(".peca").forEach((e, k) => M.surge(tl, e, 0.6 + k * 0.3));
      q(".valor").forEach((e, k) => tl.from(e, { opacity: 0, duration: 0.3 }, 1.1 + k * 0.5));
      let t = tl.duration() + 0.3;
      if (o.aviso) {
        tl.from(q(".aviso"), { y: 110, duration: 0.6, ease: "back.out(1.3)" }, t);
        t += 1.2 + o.aviso.length * 0.04;
      }
      if (tem) {
        tl.from(q(".mao"), { x: 140, y: 60, opacity: 0, duration: 0.55, ease: "power2.out" }, t);
        t += 0.7;
        if (rola) {
          tl.to(q(".mao"), { y: -50, duration: 0.6, ease: "power2.inOut" }, t)
            .to(q(".pagina"), { y: -rola, duration: 0.65, ease: "power2.out" }, t + 0.05)
            .to(q(".mao"), { y: 0, duration: 0.35 }, t + 0.7);
          t += 1.15;
        }
        M.toca(tl, q(".dedo"), t);
        if (o.toque !== "aviso") tl.from(q(".sel"), { opacity: 0, duration: 0.15 }, t + 0.15);
      }
      M.espera(tl, 1.2);
    },
  );
}
