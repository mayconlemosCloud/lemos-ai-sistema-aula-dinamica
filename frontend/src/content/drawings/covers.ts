import type { Color, Cover, Scene } from "../types";
import { fig } from "./figures";
import { halo } from "./layouts";
import { pessoas } from "./people";
import { svg } from "./shapes";

/* capa: [[figuras do meio], pessoa da esquerda, pessoa da direita ou nada] */
export type CoverSpec = [cor: Color, sei: string[], figures: string[], left: string, right?: string];

export const pronta = ([cor, sei, meio, a, b]: CoverSpec): Scene => ({
  cor,
  sei,
  passos: {},
  capa: svg(
    360,
    300,
    halo +
      meio
        .map((f, i) => {
          const n = meio.length,
            l = f[0] === "=" ? Math.max(64, f.length * 10.5 + 4) : 90;
          return fig(
            f,
            180 + (i - (n - 1) / 2) * 112,
            n === 1 ? 128 : 96 - (i % 2) * 20,
            Math.min(n === 1 ? 1.7 : 1.1, (n === 1 ? 250 : 106) / l),
          );
        })
        .join("") +
      pessoas[a](66, 226) +
      (b ? pessoas[b](294, 226) : ""),
  ),
});
/** A cor não entra no desenho da capa. */
export const CAPA = ([meio, a = "", b]: Cover) => pronta(["por", [], meio, a, b]).capa;
