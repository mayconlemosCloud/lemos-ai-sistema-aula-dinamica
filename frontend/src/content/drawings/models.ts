import { fig, linhas, quebra } from "./figures";
import { lado, linha } from "./layouts";
import { mao, seta, svg, tx } from "./shapes";

/* Modelos: a aula escolhe o modelo e escreve o conteúdo; ninguém desenha de novo.
   Na aula: d: ["compara", [figura, nome, linha, nota], [...]] */
type Column = [figure: string, name: string, line?: string, note?: string];
type Row = [figure: string, name: string, text: string];

export const MODELS = {
  /* duas coisas lado a lado */
  compara: (...c: Column[]) => {
    const n = Math.max(...c.map(([, , d = ""]) => quebra(d, 20).length));
    return svg(
      360,
      196 + n * 20,
      c
        .map(([f, nome, d = "", nota = ""], i) => {
          const x = 92 + i * 176;
          return (
            "<g>" +
            lado(6, 184 + n * 20, 8 + i * 176, 168) +
            fig(f, x, 70) +
            tx(x, 146, nome, nome.length > 16 ? 15.5 : 17) +
            linhas(x, 170, d, 20, 15.5, "leve") +
            mao(x, 166 + n * 20 + 8, nota, i ? "z" : "") +
            "</g>"
          );
        })
        .join(""),
    );
  },
  /* nome e explicação, uma fileira por item */
  lista: (...c: Row[]) => {
    const h = c.length > 4 ? 64 : 78;
    return svg(
      360,
      c.length * (h + 8) + 4,
      c
        .map(([f, nome, d], i) =>
          linha(
            4 + i * (h + 8),
            h,
            fig(f, 66, 4 + i * (h + 8) + h / 2, f[0] === "=" ? Math.min(0.86, 100 / (f.length * 10.5 + 4)) : 0.62),
            nome,
            d,
            128,
          ),
        )
        .join(""),
    );
  },
  /* uma coisa leva a outra: 2 ou 3 figuras com seta */
  caminho: (c: [figure: string, label: string][], nota = "") => {
    const t = c.length,
      xs = t === 2 ? [94, 266] : [64, 180, 296],
      max = t === 2 ? 18 : 13,
      n = Math.max(...c.map(x => quebra(x[1], max).length)),
      s = c.map(([f]) =>
        f[0] === "="
          ? Math.min(1, (t === 2 ? 108 : 74) / Math.max(64, f.replace(/\+(ok|x)$/, "").length * 10.5 + 4))
          : t === 2
            ? 1.05
            : 0.74,
      ),
      m = c.map(([f], i) =>
        f[0] === "=" ? (Math.max(64, f.replace(/\+(ok|x)$/, "").length * 10.5 + 4) * s[i]) / 2 : t === 2 ? 50 : 36,
      );
    return svg(
      360,
      152 + n * 20 + (nota ? 30 : 0),
      lado(6, 140 + n * 20 + (nota ? 30 : 0)) +
        c
          .map(
            ([f, l], i) =>
              "<g>" +
              fig(f, xs[i], 72, s[i]) +
              linhas(xs[i], 142, l, max, 15.5) +
              "</g>" +
              (i < t - 1 ? seta(`M${xs[i] + m[i] + 9} 72H${xs[i + 1] - m[i + 1] - 12}`, i ? "z" : "") : ""),
          )
          .join("") +
        mao(180, 146 + n * 20 + 16, nota, "z"),
    );
  },
  /* antes e depois */
  muda: (a: Row, b: Row) =>
    svg(
      360,
      268,
      (
        [
          [a, 6, "antes", ""],
          [b, 154, "depois", "z"],
        ] as const
      )
        .map(
          ([[f, nome, d], y, q, k]) =>
            "<g>" +
            lado(y, 106) +
            fig(f, 74, y + 54, f[0] === "=" ? Math.min(1, 112 / (f.length * 10.5 + 4)) : 0.86) +
            mao(144, y + 30, q, k, "start") +
            tx(144, y + 58, nome, 18, "start") +
            tx(144, y + 82, d, 15.5, "start", "leve") +
            "</g>",
        )
        .join("") + seta("M180 116V148"),
    ),
  /* frases com a parte importante marcada: <mark> */
  frases: (...c: [html: string, note?: string][]) =>
    `<div class="fs">${c.map(([f, nota = ""], i) => `<div style="--i:${i * 4}"><p>${f}</p>${nota ? `<span>${nota}</span>` : ""}</div>`).join("")}</div>`,
};
