import { fig as figura } from "../../drawings/figures";
import { certo, errado, tela } from "../../drawings/objects";
import { C } from "../../drawings/palette";
import { borda, li, pa, r, tx } from "../../drawings/shapes";
import { MOVES as M } from "../ritmo";
import { type ActBase, ato, curto, erro, linhas, p } from "./base";

/* tela de computador, papel ou quadro com até 5 linhas. linhas: ["texto", ["texto", "ok"], ["texto", "x"], ["texto", "on"]] */
type Line = string | [text: string, mark?: "ok" | "x" | "on"];

export function lista(o: ActBase & { titulo?: string; linhas: Line[] }) {
  const s = o.suporte || "tela",
    ls = o.linhas.map(l => (typeof l === "string" ? [l] : l));
  if (ls.length > 5) erro("lista: até 5 linhas");
  const base =
      s === "tela"
        ? tela(26, 10, 308, 214) + li("M180 226V240M140 241H220", C.TI, 6)
        : s === "papel"
          ? r(46, 8, 268, 234, C.W, 6, borda)
          : s === "quadro"
            ? r(22, 10, 316, 226, "#1d6b5c", 10, `stroke="#8a5a2b" stroke-width="8"`)
            : erro("suporte desconhecido: " + s),
    branco = s === "quadro",
    xi = s === "papel" ? 62 : 44,
    max = s === "papel" ? 26 : 30;
  const cor = (x: string) => (branco ? x.replace(/<text /g, '<text style="fill:#fff" ') : x);
  return ato(
    o,
    base +
      (o.titulo ? cor(tx(180, 52, curto(o.titulo, 26, "título da lista"), 19)) : "") +
      ls
        .map(([t, m], k) => {
          const y = 88 + k * 31;
          return p(
            "linha",
            (m === "on" ? r(xi - 8, y - 21, 376 - 2 * xi, 29, C.AM, 7) : "") +
              (m === "on"
                ? tx(xi, y, curto(t, max, "linha"), 16.5, "start")
                : cor(tx(xi, y, curto(t, max, "linha"), 16.5, "start"))) +
              (m === "ok" || m === "x" ? p("selo", (m === "ok" ? certo : errado)(360 - xi - 8, y - 6, 0.8)) : ""),
          );
        })
        .join(""),
    (tl, q) => {
      q(".linha").forEach((e, k) => tl.from(e, { x: -20, opacity: 0, duration: 0.35 }, 0.3 + k * 0.65));
      const t = tl.duration() + 0.3;
      q(".selo").forEach((e, k) => M.surge(tl, e, t + k * 0.45));
      M.espera(tl, 1.2);
    },
  );
}

/* de 1 a 4 figuras com nome embaixo, uma por vez. figs: [[figura ou "=texto", nome]]. Aceita +ok e +x */
export function mostra(o: ActBase & { figs: [figure: string, name?: string][] }) {
  const t = o.figs.length;
  if (!t || t > 4) erro("mostra: de 1 a 4 figuras");
  const w = 344 / t,
    s = [1.5, 1.2, 0.9, 0.72][t - 1],
    max = [30, 17, 12, 9][t - 1];
  return ato(
    o,
    o.figs
      .map(([f, nome = ""], k) => {
        const x = 8 + w * (k + 0.5),
          l = linhas(nome, max, 2, "nome da figura");
        return p(
          "peca",
          r(x - w / 2 + 6, 44, w - 12, 164, "#ffffffcc", 16) +
            figura(
              f,
              x,
              102,
              f[0] === "=" ? Math.min(s, (w - 22) / (f.replace(/\+(ok|x)$/, "").length * 10.5 + 4)) : s,
            ) +
            l.map((u, j) => tx(x, 180 + j * 19, u, 15.5)).join(""),
        );
      })
      .join(""),
    (tl, q) => {
      q(".peca").forEach((e, k) => M.surge(tl, e, 0.3 + k * 0.8));
      M.espera(tl, 1.3);
    },
  );
}

/* passa o tempo. marcos: [["1", "dia depois"], ["30", "dias depois"]] */
export function tempo(o: ActBase & { marcos: [number: string, label: string][] }) {
  const ms = o.marcos;
  return ato(
    o,
    r(110, 34, 140, 190, C.W, 16, borda) +
      pa("M110 78V50Q110 34 126 34H234Q250 34 250 50V78Z", C.VM, borda) +
      li("M146 24V48M214 24V48", C.TI, 7) +
      ms
        .map(([a, b]) =>
          p(
            "dia",
            r(116, 84, 128, 132, C.W) +
              tx(180, 156, curto(a, 6, "marco"), a.length > 3 ? 38 : 66) +
              tx(180, 200, curto(b, 14, "marco"), 17),
          ),
        )
        .join(""),
    (tl, q) => {
      q(".dia").forEach((e, k) => {
        if (k) tl.from(e, { y: -46, opacity: 0, duration: 0.32, ease: "power2.in" }, 0.8 + k * 0.8);
        if (k < ms.length - 1) tl.to(e, { y: 30, opacity: 0, duration: 0.3 }, 0.8 + (k + 1) * 0.8);
      });
      M.espera(tl, 1.2);
    },
  );
}
