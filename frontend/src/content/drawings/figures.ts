import { carro } from "./network";
import {
  agenda,
  banco,
  bolo,
  cad,
  caderno,
  caixa,
  cart,
  certo,
  crach,
  digital,
  doc,
  env,
  errado,
  escudo,
  fone,
  lupa,
  olho,
  pc,
  rot,
  tela,
  wifi,
} from "./objects";
import { AM, AZ, CO, CZ, LI, TI, VE, VM, W } from "./palette";
import {
  aluna1,
  aluna2,
  ana,
  beto,
  betoFeliz,
  betoPadeiro,
  caio,
  caioTriste,
  golpista,
  jovem,
  sombra,
  velho,
} from "./people";
import { balao, borda, ci, g, li, pa, r, tx } from "./shapes";
import { loja, pao, relogio } from "./things";

/* figura = nome desta lista, ou "=texto" para uma caixinha escrita. No fim, "+ok" ou "+x" põe o selo. */
export const FIG: Record<string, string> = {
  ana: ana(0, -8, 0.72),
  beto: beto(0, -8, 0.72),
  betoFeliz: betoFeliz(0, -8, 0.72),
  padeiro: betoPadeiro(0, -8, 0.72),
  caio: caio(0, -8, 0.72),
  caioTriste: caioTriste(0, -8, 0.72),
  golpista: golpista(0, -8, 0.72),
  sombra: sombra(0, -8, 0.72),
  grupo: aluna2(-34, -2, 0.5) + aluna1(34, -2, 0.5) + betoFeliz(0, 4, 0.56),
  loja: loja(0, 0, 1.25),
  pc: pc(0, 0, 1.6),
  fone: fone(0, 0, 0.86, "app"),
  banco: banco(0, 0, 1),
  chave: g("rotate(-35)", li("M-6 0H40M28 0V13M40 0V11", TI, 9) + ci(-22, 0, 17, AM, borda) + ci(-22, 0, 6, W)),
  chaveiro:
    g("rotate(-35)", li("M-6 0H40M28 0V13M40 0V11", TI, 9) + ci(-22, 0, 17, AM, borda) + ci(-22, 0, 6, W)) +
    pa("M-40 20L-22 14L-6 24L-16 42H-38Z", VM, borda),
  pulseira:
    `<ellipse cx="0" cy="0" rx="42" ry="26" fill="none" stroke="${TI}" stroke-width="19"/><ellipse cx="0" cy="0" rx="42" ry="26" fill="none" stroke="${CO}" stroke-width="12"/>` +
    r(-19, 14, 38, 24, W, 6, borda) +
    tx(0, 31, "hoje", 14),
  ingresso:
    pa("M-50 -28H50V-9a9 9 0 0 0 0 18V28H-50V9a9 9 0 0 0 0 -18Z", AM, borda) +
    li("M22 -18V18", TI, 3) +
    tx(-12, 6, "sala 3", 17),
  extintor:
    r(-19, -18, 38, 58, VM, 12, borda) +
    r(-9, -31, 18, 13, TI, 3) +
    li("M-22 -36H16M9 -26C34 -30 32 -6 30 10", TI, 5) +
    r(-11, -2, 22, 20, W, 3),
  quadro:
    li("M-28 -26L0 -44L28 -26", TI, 3) +
    r(-44, -28, 88, 62, AM, 5, borda) +
    r(-33, -17, 66, 40, AZ, 2) +
    pa("M-33 23L-12 0L4 14L14 6L33 23Z", VE) +
    ci(18, -7, 6, W),
  prego: li("M0 -14V36", TI, 8) + li("M-18 -18H18", TI, 10) + li("M-46 40H46", "#aeb4d3", 4),
  env: env(0, 0, 1.1),
  doc: doc(0, 0, "", 0.64),
  crach: crach(0, 8, 1.05),
  cart: cart(0, 0, 0.85),
  agenda: agenda(0, 0, 0.95),
  caderno: caderno(0, 0, 1.3),
  lupa: lupa(-6, -6, 1.4),
  olho: olho(0, 0, 1.2),
  bolo: bolo(0, 4, 0.95),
  wifi: wifi(0, 6, 1.7),
  digital: digital(0, 0, 1.6),
  cad: cad(0, 0, 1.5),
  cadaberto: g(
    "scale(1.05)",
    li("M-15 -4V-22A15 15 0 0 1 14 -28", TI, 7) +
      r(-24, -5, 48, 38, AM, 8, borda) +
      ci(0, 11, 5, TI) +
      li("M0 13V21", TI, 5),
  ),
  escudo: escudo(0, 0, 0.75, AM),
  certo: certo(0, 0, 2.1),
  errado: errado(0, 0, 2.1),
  predio:
    pa("M-50 -14L0 -44L50 -14Z", W, borda) +
    r(-46, -14, 92, 9, AM, 2, borda) +
    [-34, -12, 12, 34].map(x => r(x - 6, -5, 12, 34, W, 1, borda)).join("") +
    r(-50, 29, 100, 12, AM, 2, borda) +
    ci(0, -26, 5, AZ),
  switch: caixa(0, 0, "", VE),
  roteador: rot(0, 12, 0.95, ""),
  carro: carro(0, 0, AM, ""),
  voz: balao(-26, -26, 60, "") + li("M-12 -10V2M-2 -16V8M8 -12V4M18 -8V0", VM, 4),
  chaveusb: g(
    "rotate(-20)",
    r(-34, -17, 52, 34, AZ, 9, borda) +
      r(18, -10, 24, 20, W, 2, borda) +
      ci(-10, 0, 8, AM, borda) +
      li("M26 -4H34M26 4H34", TI, 3),
  ),
  pao: pao(0, 0, 1),
  relogio: relogio(0, 0),
  aluna: aluna1(0, -8, 0.72),
  aluna1: aluna1(0, -8, 0.72),
  jovem: jovem(0, -8, 0.72),
  velho: velho(0, -8, 0.72),
  cafe:
    pa("M-30 -14H24V14Q24 34 4 34H-10Q-30 34 -30 14Z", W, borda) +
    li("M24 -6Q46 -6 44 8Q42 20 24 18", TI, 5) +
    li("M-14 -40Q-20 -32 -14 -24M4 -40Q-2 -32 4 -24", TI, 4),
  remedio: r(-26, -22, 52, 60, W, 8, borda) + r(-30, -38, 60, 18, VM, 5, borda) + li("M0 -6V22M-14 8H14", VM, 9),
  dinheiro: r(-48, -26, 96, 52, VE, 8, borda) + ci(0, 0, 17, W, borda) + tx(0, 7, "R$", 17),
  calendario:
    r(-38, -34, 76, 74, W, 8, borda) +
    pa("M-38 -12V-26Q-38 -34 -30 -34H30Q38 -34 38 -26V-12Z", VM, borda) +
    li("M-20 -42V-28M20 -42V-28", TI, 5) +
    [-20, 0, 20].map(x => [4, 22].map(y => r(x - 5, y - 5, 10, 10, "#aeb4d3", 2)).join("")).join(""),
  onibus:
    r(-54, -34, 108, 58, AM, 12, borda) +
    [-42, -12, 18].map(x => r(x, -24, 24, 22, "#dff2fd", 4, borda)).join("") +
    ci(-28, 26, 11, TI) +
    ci(28, 26, 11, TI) +
    ci(-28, 26, 4, W) +
    ci(28, 26, 4, W),
  livro:
    pa("M0 -26Q-22 -40 -50 -30V30Q-22 20 0 34Q22 20 50 30V-30Q22 -40 0 -26Z", W, borda) +
    li("M0 -26V34M-38 -14Q-24 -18 -12 -12M-38 2Q-24 -2 -12 4M38 -14Q24 -18 12 -12M38 2Q24 -2 12 4", TI, 3),
  porta: r(-30, -44, 60, 88, CO, 4, borda) + r(-20, -34, 40, 28, W, 3, borda) + ci(18, 10, 5, AM, borda),
  muro: [0, 1, 2, 3]
    .map(k =>
      (k % 2
        ? [
            [-50, 24],
            [-26, 48],
            [22, 28],
          ]
        : [
            [-50, 48],
            [-2, 52],
          ]
      )
        .map(([x, w]) => r(x, -40 + k * 20, w, 20, CO, 1, borda))
        .join(""),
    )
    .join(""),
  servidor: [0, 1, 2]
    .map(
      k =>
        r(-38, -42 + k * 28, 76, 26, "#4a5290", 5, borda) +
        ci(24, -29 + k * 28, 5, k === 1 ? AM : VE) +
        li(`M-26 ${-29 + k * 28}H6`, W, 4),
    )
    .join(""),
  pacote: r(-34, -28, 68, 60, AM, 5, borda) + r(-9, -28, 18, 60, "#fff8", 0) + li("M-34 -8H34", TI, 3),
  camera:
    r(-46, -22, 66, 38, W, 8, borda) + r(20, -14, 16, 22, TI, 4) + li("M-14 16V34H-36", TI, 6) + ci(-30, -4, 5, VM),
  robo:
    r(-30, -22, 60, 50, CZ, 12, borda) +
    ci(-12, 0, 6, AZ) +
    ci(12, 0, 6, AZ) +
    li("M-12 16H12M0 -22V-36", TI, 4) +
    ci(0, -40, 6, VM, borda),
  aluna2: aluna2(0, -8, 0.72),
  betoPadeiro: betoPadeiro(0, -8, 0.72),
  impressora:
    r(-26, -42, 52, 26, W, 3, borda) +
    r(-46, -20, 92, 42, CZ, 8, borda) +
    r(-28, 8, 56, 34, W, 3, borda) +
    li("M-16 20H16M-16 30H6", "#aeb4d3", 4) +
    ci(34, -8, 4, VE),
  fones:
    li("M-36 8V-4Q-36 -40 0 -40Q36 -40 36 -4V8", TI, 7) +
    r(-46, 0, 20, 36, VM, 8, borda) +
    r(26, 0, 20, 36, VM, 8, borda),
  casa: r(-34, -8, 68, 46, W, 2, borda) + pa("M-46 -6L0 -44L46 -6Z", CO, borda) + r(-9, 10, 18, 28, AM, 2, borda),
  escola:
    r(-52, -10, 104, 48, AM, 3, borda) +
    pa("M-22 -10L0 -30L22 -10Z", CO, borda) +
    li("M0 -30V-46", TI, 3) +
    pa("M0 -46H18L12 -40L18 -34H0Z", VM) +
    r(-9, 12, 18, 26, W, 2, borda) +
    [-40, -22, 22, 40].map(x => r(x - 6, 2, 12, 14, "#dff2fd", 2, borda)).join(""),
  hospital:
    r(-40, -40, 80, 78, W, 4, borda) +
    li("M0 -30V-8M-11 -19H11", VM, 8) +
    r(-9, 14, 18, 24, "#dff2fd", 2, borda) +
    [-26, 26].map(x => r(x - 6, 2, 12, 14, "#dff2fd", 2, borda)).join(""),
  balanca:
    li("M0 -38V34M-24 36H24M-42 -26H42", TI, 5) +
    li("M-42 -26L-56 6M-42 -26L-28 6M42 -26L28 6M42 -26L56 6", TI, 3) +
    pa("M-60 6H-24Q-28 22 -42 22Q-56 22 -60 6ZM24 6H60Q56 22 42 22Q28 22 24 6Z", AM, borda),
  lixeira:
    pa("M-26 -20H26L20 40H-20Z", CZ, borda) + r(-34, -32, 68, 13, CZ, 4, borda) + li("M-8 -8L-6 28M8 -8L6 28", TI, 4),
  megafone:
    pa("M-34 -12H-8L30 -36V36L-8 12H-34Z", LI, borda) + li("M-22 12L-16 34M42 -14L52 -20M44 0H56M42 14L52 20", TI, 5),
  tela: tela(-50, -36, 100, 72, li("M-32 4H32M-32 18H12", "#aeb4d3", 6)),
  coracao: pa("M0 36C-62 -4 -36 -46 0 -18C36 -46 62 -4 0 36Z", VM, borda),
};
export const fig: (nome: string, x: number, y: number, s?: number) => string = (
  nome: string,
  x: number,
  y: number,
  s = 1,
) => {
  const [n, selo] = nome.split(/\+(?=ok$|x$)/),
    w = Math.max(64, n.length * 10.5 + 14);
  if (n[0] !== "=" && !FIG[n]) throw Error(`figura desconhecida: ${n}. Existem: ${Object.keys(FIG).join(" ")}`);
  return g(
    `translate(${x} ${y}) scale(${s})`,
    (n[0] === "=" ? r(-w / 2, -25, w, 50, W, 12, borda) + tx(0, 7, n.slice(1), 19) : FIG[n]) +
      (selo ? (selo === "ok" ? certo : errado)(n[0] === "=" ? w / 2 - 2 : 36, n[0] === "=" ? -26 : -34, 1.1) : ""),
  );
};
export const quebra = (t: string, max: number) =>
  t.split(" ").reduce<string[]>((l, p) => {
    if (l.length && (l[l.length - 1] + " " + p).length <= max) l[l.length - 1] += " " + p;
    else l.push(p);
    return l;
  }, []);
export const linhas = (x: number, y: number, t: string, max: number, f: number, k?: string) =>
  quebra(t, max)
    .map((l, i) => tx(x, y + i * (f + 4), l, f, "middle", k))
    .join("");
