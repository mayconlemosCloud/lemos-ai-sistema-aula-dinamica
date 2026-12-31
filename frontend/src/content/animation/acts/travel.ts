import { fig as figura } from "../../drawings/figures";
import { errado } from "../../drawings/objects";
import { li, r, tx } from "../../drawings/shapes";
import { MOVES as M } from "../ritmo";
import { type ActBase, ato, erro, linhas, p } from "./base";

/* algo viaja de um lado ao outro. de, meio (opcional) e para: [figura, nome]. coisa: figura ou "=texto".
   vira: o que a coisa vira ao passar pelo meio. barra: true para no meio. volta: o que volta no fim */
type Stop = [figure: string, name: string];

interface Travel extends ActBase {
  de: Stop;
  meio?: Stop;
  para: Stop;
  coisa: string;
  vira?: string;
  volta?: string;
  barra?: boolean;
}

export function passa(o: Travel) {
  const xs = o.meio ? [60, 180, 300] : [74, 286],
    ps = [o.de, o.meio, o.para].filter(x => x !== undefined),
    s = o.meio ? 0.82 : 1.05,
    max = o.meio ? 12 : 16,
    meio = xs.length === 3 ? 180 : null;
  const co = (c: string, k: string) =>
    p(k, figura(c, 0, 0, c[0] === "=" ? Math.min(0.85, 104 / (c.length * 10.5 + 4)) : 0.55));
  if (o.barra && !o.meio) erro("passa: barra precisa de meio");
  return ato(
    o,
    r(8, 92, 344, 146, "#ffffffe6", 16) +
      li(`M${xs[0]} 60H${xs[xs.length - 1]}`, "#8d94b8", 4) +
      ps
        .map(
          ([f, nome], k) =>
            figura(f, xs[k], 143, f[0] === "=" ? Math.min(s, 100 / (f.length * 10.5 + 4)) : s) +
            linhas(nome, max, 2, "nome em passa")
              .slice(0, 2)
              .map((u, j) => tx(xs[k], 208 + j * 19, u, 15.5))
              .join(""),
        )
        .join("") +
      co(o.coisa, "coisa") +
      (o.vira ? co(o.vira, "vira") : "") +
      (o.volta ? co(o.volta, "volta") : "") +
      (o.barra ? p("pare", errado(180, 28, 1.3)) : ""),
    (tl, q) => {
      const fimx = xs[xs.length - 1],
        ini = xs[0];
      let t: number | null = 0.5;
      tl.set(q(".coisa,.vira,.volta"), { x: ini, y: 60 }, 0);
      if (o.vira) tl.set(q(".vira"), { x: meio ?? 180, opacity: 0 }, 0);
      if (o.volta) tl.set(q(".volta"), { x: fimx, opacity: 0 }, 0);
      tl.from(q(".coisa"), { opacity: 0, duration: 0.3 }, t);
      t += 0.7;
      if (o.meio || o.vira) {
        tl.to(q(".coisa"), { x: 180, duration: 1, ease: "power1.inOut" }, t);
        t += 1.1;
        if (o.barra) {
          tl.to(q(".coisa"), { x: 150, duration: 0.3, ease: "back.out(3)" }, t);
          M.surge(tl, q(".pare"), t);
          t = null;
        } else if (o.vira) {
          tl.set(q(".coisa"), { opacity: 0 }, t)
            .set(q(".vira"), { opacity: 1 }, t)
            .from(q(".vira"), { scale: 0.4, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, t);
          t += 0.7;
        }
      }
      if (t !== null) {
        tl.to(q(o.vira ? ".vira" : ".coisa"), { x: fimx, duration: 1, ease: "power1.inOut" }, t);
        t += 1.3;
        if (o.volta) {
          tl.set(q(o.vira ? ".vira" : ".coisa"), { opacity: 0 }, t)
            .set(q(".volta"), { opacity: 1 }, t)
            .to(q(".volta"), { x: ini, duration: 1.2, ease: "power1.inOut" }, t + 0.2);
        }
      }
      M.espera(tl, 1.2);
    },
  );
}
