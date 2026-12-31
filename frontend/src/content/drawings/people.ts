import { AZ, TI, W } from "./palette";
import { ci, g, li, pa, r } from "./shapes";

/** Gente das histórias, só o busto. */
interface Look {
  roupa: string;
  pele: string;
  sombra: string;
  avental?: string;
  tras?: string;
  barba?: string;
  cabelo?: string;
  boca?: string;
  extra?: string;
}

export const pessoa =
  (o: Look) =>
  (x: number, y: number, s = 1) =>
    g(
      `translate(${x} ${y}) scale(${s})`,
      pa("M-46 74C-46 38 -26 30 0 30S46 38 46 74Z", o.roupa) +
        (o.avental ? pa("M-22 32H22L28 74H-28Z", o.avental) : "") +
        (o.tras || "") +
        r(-9, 14, 18, 24, o.sombra, 8) +
        `<ellipse cx="0" cy="0" rx="22.500" ry="25.500" fill="${o.pele}"/>` +
        (o.barba || "") +
        (o.cabelo || "") +
        ci(-8, -1, 2.6, TI) +
        ci(8, -1, 2.6, TI) +
        (o.boca || li("M-7 11Q0 17 7 11", TI, 2.6)) +
        (o.extra || ""),
    );
export const touca =
  pa("M-24 -20C-42 -28 -30 -52 -14 -46C-6 -60 12 -60 16 -46C34 -50 40 -26 24 -20Z", W) +
  r(-24, -24, 48, 9, "#e6e8f4", 4);
export const longo = (c: string) => pa("M-31 -4C-34 -42 34 -42 31 -4C36 14 30 24 26 28H-26C-30 24 -36 14 -31 -4Z", c),
  curto = (c: string) => pa("M-24 -2C-28 -34 28 -40 25 -2C18 -10 10 -17 -4 -16C-14 -15 -20 -10 -24 -2Z", c);
export const ana = pessoa({
  roupa: W,
  avental: "#e4573d",
  tras: longo("#33202a"),
  pele: "#bf7b50",
  sombra: "#a8663f",
  extra: touca,
});
export const barba = (c: string) => pa("M-22 6C-20 34 20 34 22 6C14 12 8 10 0 10S-14 12 -22 6Z", c);
export const homem = (boca: string, extra = "") =>
  pessoa({
    roupa: "#1d8c79",
    pele: "#efb58b",
    sombra: "#d99f76",
    barba: barba("#5b3423"),
    cabelo: curto("#5b3423"),
    boca,
    extra,
  });
export const beto = homem(li("M-6 18Q0 14 6 18", W, 2.6), li("M-13 -10L-5 -8M13 -12L5 -9", TI, 2.4)),
  betoFeliz = homem(li("M-6 16Q0 21 6 16", W, 2.6));
export const aluna1 = pessoa({
  roupa: "#4b5bd6",
  tras: longo("#7a3b22"),
  pele: "#f0bd97",
  sombra: "#dba57e",
  cabelo: curto("#7a3b22"),
});
export const aluna2 = pessoa({
  roupa: "#1d8c79",
  tras: longo("#1f1a2b"),
  pele: "#9a5f3b",
  sombra: "#824d2d",
  cabelo: curto("#1f1a2b"),
});
export const jovem = pessoa({
  roupa: "#4b5bd6",
  pele: "#9a5f3b",
  sombra: "#824d2d",
  cabelo: pa("M-25 -6C-30 -38 30 -38 25 -6Z", "#e4573d") + r(-4, -11, 38, 7, "#b83c26", 3),
});
export const padeiro = pessoa({ roupa: W, avental: "#4b5bd6", pele: "#efb58b", sombra: "#d99f76", extra: touca });
export const velho = pessoa({
  roupa: "#8a6fb8",
  pele: "#f0c4a4",
  sombra: "#d8a888",
  barba: barba("#e9ebf5"),
  cabelo: pa(
    "M-26 4C-32 -14 -22 -20 -18 -14C-20 -6 -22 0 -22 6ZM26 4C32 -14 22 -20 18 -14C20 -6 22 0 22 6Z",
    "#e9ebf5",
  ),
  boca: li("M-5 18Q0 21 5 18", TI, 2.4),
  extra:
    ci(-8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) +
    ci(8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`),
});
export const caio = pessoa({
  roupa: AZ,
  pele: "#e8b48c",
  sombra: "#d39c74",
  cabelo: curto("#2b2230"),
  extra:
    ci(-8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) +
    ci(8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) +
    li("M-1 -1H1", TI, 2),
});
export const caioTriste = pessoa({
  roupa: AZ,
  pele: "#e8b48c",
  sombra: "#d39c74",
  cabelo: curto("#2b2230"),
  boca: li("M-7 14Q0 9 7 14", TI, 2.6),
  extra:
    ci(-8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) +
    ci(8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) +
    li("M-1 -1H1", TI, 2),
});
export const betoPadeiro = homem(li("M-6 16Q0 21 6 16", W, 2.6), touca);
export const golpista = pessoa({
  roupa: "#2b2f55",
  tras: pa("M-36 34C-44 -52 44 -52 36 34Z", "#2b2f55"),
  pele: "#e0b99a",
  sombra: "#c79f80",
  extra: pa("M-25 -8H25V6C12 10 6 6 0 3C-6 6 -12 10 -25 6Z", TI) + ci(-9, -1, 3.4, W) + ci(9, -1, 3.4, W),
  boca: li("M-8 14Q2 19 9 11", TI, 2.6),
});
export const sombra = (x: number, y: number, s = 1, t = "?") =>
  g(
    `translate(${x} ${y}) scale(${s})`,
    pa("M-46 74C-46 38 -26 30 0 30S46 38 46 74Z", "#59608c") +
      r(-9, 14, 18, 24, "#59608c", 8) +
      `<ellipse cx="0" cy="0" rx="23" ry="26" fill="#59608c"/>` +
      `<text x="0" y="12" font-size="32" text-anchor="middle" style="fill:#fff">${t}</text>`,
  );
type Person = (x: number, y: number, s?: number) => string;

export const pessoas: Record<string, Person> = {
  jovem,
  velho,
  ana,
  beto,
  betoFeliz,
  betoPadeiro,
  caio,
  caioTriste,
  golpista,
  sombra,
  aluna1,
  aluna2,
};
