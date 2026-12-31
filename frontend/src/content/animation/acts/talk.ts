import { fig as figura } from "../../drawings/figures";
import { C } from "../../drawings/palette";
import { borda, ci, r } from "../../drawings/shapes";
import { MOVES as M } from "../ritmo";
import { type ActBase, ato, balao, gente, linhas, p } from "./base";

/* uma ou duas pessoas falando. diz: [["esq", "texto"], ["dir", "texto"]], um balão por pessoa. muda: { esq: "caioTriste" } troca o rosto no fim */
type Side = "esq" | "dir";

interface Talk extends ActBase {
  esq?: string;
  dir?: string;
  diz?: [side: Side, text: string][];
  muda?: Partial<Record<Side, string>>;
}

export function conversa(o: Talk) {
  const so = !(o.esq && o.dir),
    lado = { esq: so ? 180 : 84, dir: so ? 180 : 276 },
    ds = o.diz || [];
  return ato(
    o,
    (["esq", "dir"] as const)
      .filter(l => o[l])
      .map(
        l =>
          p(l, gente(o[l]!, lado[l], 174, 1.12)) +
          (o.muda?.[l] ? p("m" + l, gente(o.muda[l]!, lado[l], 174, 1.12)) : ""),
      )
      .join("") +
      ds
        .map(([l, t], k) =>
          p(
            "diz" + k,
            so
              ? balao(62, 14, 236, linhas(t, 25, 2, "balão"), 172)
              : balao(l === "esq" ? 12 : 180, 14, 168, linhas(t, 18, 2, "balão"), l === "esq" ? 74 : 268),
          ),
        )
        .join(""),
    (tl, q) => {
      if (o.esq) tl.from(q(".esq"), { x: so ? 0 : -130, y: so ? 110 : 0, duration: 0.5, ease: "power2.out" }, 0);
      if (o.dir) tl.from(q(".dir"), { x: so ? 0 : 130, y: so ? 110 : 0, duration: 0.5, ease: "power2.out" }, 0);
      for (const l in o.muda || {}) tl.set(q(".m" + l), { opacity: 0 }, 0);
      let t = 0.6;
      ds.forEach(([, s], k) => {
        M.surge(tl, q(".diz" + k), t, { transformOrigin: "50% 100%" });
        t += 1 + s.length * 0.045;
      });
      tl.to({}, { duration: Math.max(0.1, t - tl.duration()) });
      for (const l in o.muda || {})
        tl.set(q("." + l), { opacity: 0 }, t)
          .set(q(".m" + l), { opacity: 1 }, t)
          .from(q(".m" + l), { y: -5, duration: 0.35, ease: "bounce.out" }, t);
    },
  );
}

/* uma pessoa pensando em algo. ideia: figura ou "=texto" */
export function pensa(o: ActBase & { quem: string; ideia: string }) {
  return ato(
    o,
    (o.fundo === "onibus" ? r(60, 128, 116, 130, C.AZ, 24) : "") +
      p("quem", gente(o.quem, 116, 168, 1.16)) +
      p("b1", ci(172, 136, 5, C.W, borda)) +
      p("b2", ci(188, 122, 8, C.W, borda)) +
      p(
        "ideia",
        `<ellipse cx="262" cy="86" rx="76" ry="52" fill="#fff" ${borda}/>` +
          figura(o.ideia, 262, 88, o.ideia[0] === "=" ? Math.min(1, 118 / (o.ideia.length * 10.5 + 4)) : 0.78),
      ),
    (tl, q) => {
      M.balanca(q(".quem"), o.fundo === "onibus" ? {} : { duration: 1.2 });
      M.surge(tl, q(".b1"), 0.7);
      M.surge(tl, q(".b2"), 0.9);
      M.surge(tl, q(".ideia"), 1.1, { duration: 0.6 });
      M.espera(tl, 1.2);
    },
  );
}
