import { mao } from "../../drawings/shapes";
import { MOVES as M } from "../ritmo";
import { type ActBase, ato, curto, erro, p } from "./base";

/* uma frase escrita palavra por palavra. *assim* marca. troca: "nova" risca o trecho marcado e escreve outro. suporte: "cartaz", "quadro", "bilhete" ou "mensagem" */
interface Phrase extends ActBase {
  texto: string;
  troca?: string;
  nota?: string;
}

const SUPPORTS: Record<string, string> = {
  cartaz: "background:#fff;border:3px solid #1a1f45;border-radius:14px",
  quadro: "background:#1d6b5c;color:#fff;border:8px solid #8a5a2b;border-radius:10px",
  bilhete: "background:#ffe58f;border-radius:4px;transform:rotate(-1.5deg)",
  mensagem: "background:#d5f8ee;border:3px solid #1a1f45;border-radius:22px 22px 22px 4px",
};

export function frase(o: Phrase) {
  const s = o.suporte || "cartaz",
    est = SUPPORTS[s] || erro("suporte desconhecido: " + s);
  const limpo = o.texto.replace(/\*/g, "");
  curto(limpo + (o.troca || ""), 80, "frase");
  if (o.troca && !o.texto.includes("*")) erro("frase: troca precisa de um trecho *marcado*");
  let dentro = false;
  const html = o.texto
    .split(/(\*)/)
    .map(x =>
      x === "*"
        ? ((dentro = !dentro),
          dentro ? '<span class="alvo">' : `</span>${o.troca ? `<span class="nova"> ${o.troca}</span>` : ""}`)
        : x
            .split(/(\s+)/)
            .map(w => (w.trim() ? `<span class="pal">${w}</span>` : w))
            .join(""),
    )
    .join("");
  if (o.nota) curto(o.nota, 36, "nota da frase");
  return ato(
    o,
    `<foreignObject x="18" y="${o.nota ? 26 : 40}" width="324" height="${o.nota ? 160 : 170}"><div xmlns="http://www.w3.org/1999/xhtml" class="escrito" style="${est}">${`<p>${html}</p>`}</div></foreignObject>` +
      (o.nota ? p("nota", mao(180, 222, o.nota, "z")) : ""),
    (tl, q) => {
      q(".pal").forEach((e, k) => tl.from(e, { opacity: 0, y: 8, duration: 0.22 }, 0.4 + k * 0.17));
      let t = tl.duration() + 0.4;
      if (o.texto.includes("*")) {
        tl.to(q(".alvo"), { backgroundColor: "#ffcb3d", color: "#1a1f45", duration: 0.3 }, t);
        t += 0.8;
      }
      if (o.troca) {
        tl.to(q(".alvo"), { textDecoration: "line-through", opacity: 0.45, duration: 0.3 }, t).from(
          q(".nova"),
          { opacity: 0, duration: 0.35 },
          t + 0.4,
        );
        t += 0.9;
      }
      if (o.nota) M.surge(tl, q(".nota"), t);
      M.espera(tl, 1.4);
    },
  );
}
