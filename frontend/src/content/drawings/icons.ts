/** Um ícone por matéria (40x40), com o nome igual ao do edital. */
const T = "#1a1f45",
  W = "#fff";
const r = (x: number, y: number, w: number, h: number, c: string, rx = 0, e = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" ${e}/>`;
const ci = (x: number, y: number, R: number, c: string, e = "") =>
  `<circle cx="${x}" cy="${y}" r="${R}" fill="${c}" ${e}/>`;
const li = (d: string, c = T, l = 4, e = "") =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const pa = (d: string, c: string, e = "") => `<path d="${d}" fill="${c}" ${e}/>`;
const tx = (x: number, y: number, s: string, f = 17) =>
  `<text x="${x}" y="${y}" font-size="${f}" text-anchor="middle">${s}</text>`;
const I: Record<string, string> = {
  Português:
    r(3, 10, 20, 22, W, 5) +
    tx(13, 27, "a", 17) +
    r(18, 5, 19, 20, T, 5) +
    `<text x="27.500" y="20" font-size="15" text-anchor="middle" style="fill:#fff">B</text>`,
  "Segurança da informação":
    li("M13 18V12a7 7 0 0 1 14 0v6") + r(7, 17, 26, 19, W, 6) + ci(20, 25, 3, T) + li("M20 26v5", T, 3),
  "Proteção de dados e ambiente digital":
    pa("M20 3L35 8V20C35 29 28 35 20 38C12 35 5 29 5 20V8Z", W) + ci(20, 16, 5, T) + pa("M11 29a9 8 0 0 1 18 0Z", T),
  "Redes e nuvem":
    li("M20 20L8 9M20 20L32 9M20 20L8 32M20 20L32 32", T, 3) +
    ci(20, 20, 7, W) +
    [
      [8, 9],
      [32, 9],
      [8, 32],
      [32, 32],
    ]
      .map(([x, y]) => ci(x, y, 4.5, T))
      .join(""),
  "Ética pública":
    li("M20 6V33M11 34H29M7 12H33", T, 3.4) +
    pa("M2 22a6 6 0 0 0 12 0Z", T) +
    pa("M26 22a6 6 0 0 0 12 0Z", T) +
    li("M8 12L3 22M8 12L13 22M32 12L27 22M32 12L37 22", T, 1.8),
  "Noções de regulação":
    r(5, 5, 30, 30, W, 6) + li("M12 14l3 3 5-6M12 26l3 3 5-6", T, 3) + li("M25 15h5M25 27h5", T, 3),
  "Direito administrativo":
    pa("M4 15L20 5L36 15Z", T) + li("M9 18V31M17 18V31M24 18V31M31 18V31", T, 3.4) + li("M5 35H35", T, 4),
  "Segurança de redes e defesa cibernética":
    r(4, 8, 32, 24, W, 4) +
    li("M4 16H36M4 24H36M14 8v8M26 8v8M20 16v8M14 24v8M26 24v8", T, 2.6) +
    r(4, 8, 32, 24, "none", 4, `stroke="${T}" stroke-width="2.6"`),
  Criptografia: ci(12, 20, 8, W, `stroke="${T}" stroke-width="4"`) + li("M20 20H36V27M29 20V26", T, 4),
  "Vírus e engenharia reversa":
    li("M20 4V36M4 20H36M9 9L31 31M31 9L9 31", T, 3) + ci(20, 20, 9, T) + ci(17, 18, 2, W) + ci(23, 23, 2, W),
  "Banco de dados":
    pa("M6 10V31C6 38 34 38 34 31V10Z", W) +
    `<ellipse cx="20" cy="10" rx="14" ry="5" fill="${T}"/>` +
    li("M6 18C6 24 34 24 34 18M6 26C6 32 34 32 34 26", T, 2.6),
  "Inteligência artificial":
    r(8, 8, 24, 24, W, 6, `stroke="${T}" stroke-width="3"`) +
    tx(20, 26, "IA", 14) +
    li("M14 3v4M26 3v4M14 33v4M26 33v4M3 14h4M3 26h4M33 14h4M33 26h4", T, 3),
  Programação: li("M13 10L4 20L13 30M27 10L36 20L27 30M23 7L17 33"),
  "Sistemas operacionais e investigação digital":
    r(3, 6, 26, 20, W, 4, `stroke="${T}" stroke-width="3"`) +
    li("M10 32h10", T, 3) +
    ci(28, 25, 6, W, `stroke="${T}" stroke-width="3.400"`) +
    li("M33 30L37 35"),
  "Governança e leis de TI": pa("M8 3H27L34 10V37H8Z", W) + li("M14 14H26M14 21H28M14 28H22", T, 3),
};
export const ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(I).map(([k, x]) => [k, `<svg viewBox="0 0 40 40" aria-hidden="true">${x}</svg>`]),
);
