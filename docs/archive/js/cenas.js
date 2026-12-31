/* Desenhos grandes do layout novo. CENAS[id da aula] = { cor, capa, sei, passos: {nº do passo: desenho}, figs: {nº do passo: [figura de cada resposta]}, jeitos: {nome: [nível][tela]} (só quando a outra explicação tem desenho próprio; o normal é usar MODELOS) }.
   Aula que aparece aqui usa o layout novo (layout.css). O texto fica em aulas/, um arquivo por matéria. */
const PONTAS = [["pte", "#8a1c05"], ["pza", "#222f9c"]].map(([n, k]) => `<marker id="${n}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="${k}" stroke-width="2.2" stroke-linecap="round"/></marker>`).join("");   // pontas das setas
const CENAS = (() => {
const TI = "#1a1f45", W = "#fff", VE = "#6fdcc3", CO = "#ff9f86", PAO = "#d9924a", CLARO = "#ffdc7d";
const svg = (w, h, x) => `<svg class="cena" viewBox="0 0 ${w} ${h}" style="--r:${w / h}" aria-hidden="true">${x}</svg>`;
const r = (x, y, w, h, c, rx = 0, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" ${e}/>`;
const ci = (x, y, R, c, e = "") => `<circle cx="${x}" cy="${y}" r="${R}" fill="${c}" ${e}/>`;
const li = (d, c = TI, l = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pa = (d, c, e = "") => `<path d="${d}" fill="${c}" ${e}/>`, borda = `stroke="${TI}" stroke-width="3" stroke-linejoin="round"`;
const tx = (x, y, s, f = 17, a = "middle", k = "") => `<text class="${k}" x="${x}" y="${y}" font-size="${f}" text-anchor="${a}">${s}</text>`;
const mao = (x, y, s, z = "", a = "middle") => `<text class="m ${z && "mz"}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const seta = (d, z = "") => `<path class="s ${z}" d="${d}" marker-end="url(#${z ? "pza" : "pte"})"/>`;
const g = (t, x) => `<g transform="${t}">${x}</g>`;
const bloco = (x, y, w, s, c = W, n = "", ap = 0, h = 50, f = 21) => `<g><g ${ap ? 'opacity=".6"' : ""}>` + r(x, y + 5, w, h, TI, 12) + r(x, y, w, h, c, 12, borda) + tx(x + w / 2, y + h / 2 + f / 3, s, f) + "</g>" + (n ? tx(x + w / 2, y + h + 28, n, 16) : "") + "</g>";
const balao = (x, y, w, s) => "<g>" + pa(`M${x} ${y + 34}L${x - 12} ${y + 48}L${x + 18} ${y + 38}Z`, W, borda) + r(x - 4, y, w, 40, W, 14, borda) + pa(`M${x} ${y + 33}L${x - 7} ${y + 43}L${x + 15} ${y + 36}Z`, W) + tx(x - 4 + w / 2, y + 27, s, 19) + "</g>";

/* gente da história, só o busto */
const pessoa = o => (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, pa("M-46 74C-46 38 -26 30 0 30S46 38 46 74Z", o.roupa) + (o.avental ? pa("M-22 32H22L28 74H-28Z", o.avental) : "") + (o.tras || "") + r(-9, 14, 18, 24, o.sombra, 8) + `<ellipse cx="0" cy="0" rx="22.500" ry="25.500" fill="${o.pele}"/>` + (o.barba || "") + (o.cabelo || "") + ci(-8, -1, 2.6, TI) + ci(8, -1, 2.6, TI) + (o.boca || li("M-7 11Q0 17 7 11", TI, 2.6)) + (o.extra || ""));
const touca = pa("M-24 -20C-42 -28 -30 -52 -14 -46C-6 -60 12 -60 16 -46C34 -50 40 -26 24 -20Z", W) + r(-24, -24, 48, 9, "#e6e8f4", 4);
const longo = c => pa("M-31 -4C-34 -42 34 -42 31 -4C36 14 30 24 26 28H-26C-30 24 -36 14 -31 -4Z", c), curto = c => pa("M-24 -2C-28 -34 28 -40 25 -2C18 -10 10 -17 -4 -16C-14 -15 -20 -10 -24 -2Z", c);
const ana = pessoa({ roupa: W, avental: "#e4573d", tras: longo("#33202a"), pele: "#bf7b50", sombra: "#a8663f", extra: touca });
const barba = c => pa("M-22 6C-20 34 20 34 22 6C14 12 8 10 0 10S-14 12 -22 6Z", c);
const homem = (boca, extra = "") => pessoa({ roupa: "#1d8c79", pele: "#efb58b", sombra: "#d99f76", barba: barba("#5b3423"), cabelo: curto("#5b3423"), boca, extra });
const beto = homem(li("M-6 18Q0 14 6 18", W, 2.6), li("M-13 -10L-5 -8M13 -12L5 -9", TI, 2.4)), betoFeliz = homem(li("M-6 16Q0 21 6 16", W, 2.6));
const aluna1 = pessoa({ roupa: "#4b5bd6", tras: longo("#7a3b22"), pele: "#f0bd97", sombra: "#dba57e", cabelo: curto("#7a3b22") });
const aluna2 = pessoa({ roupa: "#1d8c79", tras: longo("#1f1a2b"), pele: "#9a5f3b", sombra: "#824d2d", cabelo: curto("#1f1a2b") });
const jovem = pessoa({ roupa: "#4b5bd6", pele: "#9a5f3b", sombra: "#824d2d", cabelo: pa("M-25 -6C-30 -38 30 -38 25 -6Z", "#e4573d") + r(-4, -11, 38, 7, "#b83c26", 3) });
const padeiro = pessoa({ roupa: W, avental: "#4b5bd6", pele: "#efb58b", sombra: "#d99f76", extra: touca });
const velho = pessoa({ roupa: "#8a6fb8", pele: "#f0c4a4", sombra: "#d8a888", barba: barba("#e9ebf5"), cabelo: pa("M-26 4C-32 -14 -22 -20 -18 -14C-20 -6 -22 0 -22 6ZM26 4C32 -14 22 -20 18 -14C20 -6 22 0 22 6Z", "#e9ebf5"), boca: li("M-5 18Q0 21 5 18", TI, 2.4), extra: ci(-8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) + ci(8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) });

/* coisas */
const papel = (x, y, rot = 0, s = 1, velha = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, pa("M-52 -70H30L52 -48V70H-52Z", velha ? "#f1dfb4" : W, borda) + pa("M30 -70L52 -48H30Z", TI) + tx(-6, -34, "LEI", 24) + li("M-34 -14H34M-34 4H34M-34 22H34M-34 40H10", velha ? "#c2a769" : "#aeb4d3", 5));
const etiqueta = (x, y) => g(`translate(${x} ${y}) rotate(8)`, li("M-52 -4C-64 -14 -70 -8 -78 -2") + pa("M-52 -4L-36 -25H56V17H-36Z", CO, borda) + ci(-38, -4, 4, W) + tx(12, 2, "saiu hoje", 16));
const pao = (x, y, s = 1) => g(`translate(${x} ${y}) rotate(-12) scale(${s})`, `<ellipse cx="0" cy="0" rx="38" ry="18" fill="${PAO}" ${borda}/>` + li("M-18 -8L-10 6M-3 -10L5 6M12 -9L20 5", "#ffe2ab", 4));
const loja = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, r(-32, -14, 64, 46, W, 3, borda) + pa("M-38 -34H38V-16H-38Z", CO, borda) + li("M-13 -34V-16M13 -34V-16") + [-20, 0, 20].map(a => ci(a, 6, 6, "#efb58b") + pa(`M${a - 9} 31C${a - 9} 12 ${a + 9} 12 ${a + 9} 31Z`, "#4b5bd6")).join(""));
const porta = (x, y) => r(x - 48, y - 92, 96, 166, W, 8, borda) + r(x - 38, y - 82, 76, 156, "#aee9da", 4);
const relogio = (x, y) => "<g>" + ci(x, y, 34, W, borda) + li(`M${x} ${y - 27}V${y - 24}M${x} ${y + 24}V${y + 27}M${x - 27} ${y}H${x - 24}M${x + 24} ${y}H${x + 27}`) + li(`M${x} ${y}V${y - 20}M${x} ${y}L${x - 7} ${y + 13}`, "#8a1c05", 4) + "</g>";
const folhinha = (x, y) => "<g>" + r(x - 32, y - 32, 64, 66, W, 8, borda) + pa(`M${x - 32} ${y - 14}V${y - 24}Q${x - 32} ${y - 32} ${x - 24} ${y - 32}H${x + 24}Q${x + 32} ${y - 32} ${x + 32} ${y - 24}V${y - 14}Z`, "#e4573d", borda) + tx(x, y + 16, "HOJE", 17) + "</g>";
const painel = (y, h) => r(10, y, 340, h, CLARO, 18);
const fila = (y, desenho, nome, ex, nota, x = 200) => "<g>" + painel(y, 106) + desenho + tx(x, y + 34, nome, 19, "start") + tx(x, y + 58, ex, 15.5, "start", "leve") + mao(x, y + 86, nota, "z", "start") + "</g>";
const frase = s => `<p class="frase">${s}</p>`;
const v = s => `<tspan style="fill:#8a1c05">${s}</tspan>`, z = s => `<tspan style="fill:#222f9c">${s}</tspan>`;
const fundo = x => svg(160, 176, r(0, 0, 160, 176, "#ffe7a8") + x);

/* ---------- peças para as outras aulas ---------- */
const AM = "#ffcb3d", LI = "#b9adff", CZ = "#e6e8f4", VD = "#1d8c79", AZ = "#4b5bd6", VM = "#e4573d", fio = (d, c = TI, l = 4) => li(d, c, l);
const lado = (y, h, x = 10, w = 340) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" opacity=".45"/>`;
const halo = `<circle cx="180" cy="170" r="118" fill="#fff" opacity=".4"/>`;
const caio = pessoa({ roupa: AZ, pele: "#e8b48c", sombra: "#d39c74", cabelo: curto("#2b2230"), extra: ci(-8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) + ci(8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) + li("M-1 -1H1", TI, 2) });
const caioTriste = pessoa({ roupa: AZ, pele: "#e8b48c", sombra: "#d39c74", cabelo: curto("#2b2230"), boca: li("M-7 14Q0 9 7 14", TI, 2.6), extra: ci(-8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) + ci(8, -1, 7, "none", `stroke="${TI}" stroke-width="2"`) + li("M-1 -1H1", TI, 2) });
const betoPadeiro = homem(li("M-6 16Q0 21 6 16", W, 2.6), touca);
const golpista = pessoa({ roupa: "#2b2f55", tras: pa("M-36 34C-44 -52 44 -52 36 34Z", "#2b2f55"), pele: "#e0b99a", sombra: "#c79f80", extra: pa("M-25 -8H25V6C12 10 6 6 0 3C-6 6 -12 10 -25 6Z", TI) + ci(-9, -1, 3.4, W) + ci(9, -1, 3.4, W), boca: li("M-8 14Q2 19 9 11", TI, 2.6) });
const sombra = (x, y, s = 1, t = "?") => g(`translate(${x} ${y}) scale(${s})`, pa("M-46 74C-46 38 -26 30 0 30S46 38 46 74Z", "#59608c") + r(-9, 14, 18, 24, "#59608c", 8) + `<ellipse cx="0" cy="0" rx="23" ry="26" fill="#59608c"/>` + `<text x="0" y="12" font-size="32" text-anchor="middle" style="fill:#fff">${t}</text>`);
const doc = (x, y, t, s = 1, rot = 0, f = 22, sub = "") => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, pa("M-52 -70H30L52 -48V70H-52Z", W, borda) + pa("M30 -70L52 -48H30Z", TI) + tx(0, -28, t, f) + (sub ? tx(0, -8, sub, 15, "middle", "leve") : "") + li("M-34 14H34M-34 30H34M-34 46H10", "#aeb4d3", 5));
const cad = (x, y, s = 1, c = AM) => g(`translate(${x} ${y}) scale(${s})`, li("M-13 -4V-16a13 13 0 0 1 26 0V-4", TI, 6) + r(-22, -6, 44, 34, c, 8, borda) + ci(0, 8, 4.5, TI) + li("M0 9V17", TI, 4));
const escudo = (x, y, s = 1, c = W) => g(`translate(${x} ${y}) scale(${s})`, pa("M0 -60L52 -42V0C52 32 28 54 0 64C-28 54 -52 32 -52 0V-42Z", c, borda));
const certo = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, ci(0, 0, 14, VD, borda) + li("M-6 0L-1 5L7 -5", W, 3.6));
const errado = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, ci(0, 0, 14, VM, borda) + li("M-5 -5L5 5M5 -5L-5 5", W, 3.6));
const tela = (x, y, w, h, dentro = "") => "<g>" + r(x, y, w, h, W, 10, borda) + pa(`M${x} ${y + 20}V${y + 10}Q${x} ${y} ${x + 10} ${y}H${x + w - 10}Q${x + w} ${y} ${x + w} ${y + 10}V${y + 20}Z`, TI) + [0, 1, 2].map(i => ci(x + 13 + i * 11, y + 10, 3.2, [CO, AM, VE][i])).join("") + dentro + "</g>";
const banco = (x, y, s = 1, c = W) => g(`translate(${x} ${y}) scale(${s})`, pa("M-36 -30V32C-36 48 36 48 36 32V-30Z", c, borda) + `<ellipse cx="0" cy="-30" rx="36" ry="12" fill="${LI}" ${borda}/>` + li("M-36 -8C-36 6 36 6 36 -8M-36 14C-36 28 36 28 36 14"));
const crach = (x, y, s = 1, t = "crachá", c = W) => g(`translate(${x} ${y}) scale(${s})`, li("M-12 -32L0 -50L12 -32", TI, 3) + r(-34, -32, 68, 64, c, 9, borda) + r(-9, -28, 18, 6, TI, 3) + tx(0, 5, t, 16) + li("M-18 18H18", "#aeb4d3", 5));
const cart = (x, y, s = 1, quem = betoFeliz) => g(`translate(${x} ${y}) scale(${s})`, r(-54, -34, 108, 68, W, 9, borda) + r(-46, -26, 40, 52, "#d9e0ff", 5) + quem(-26, -4, .4) + li("M6 -16H42M6 0H42M6 16H30", "#aeb4d3", 5));
const fone = (x, y, s = 1, t = "app") => g(`translate(${x} ${y}) scale(${s})`, r(-29, -52, 58, 104, TI, 12) + r(-24, -42, 48, 80, "#d9e0ff", 5) + ci(0, 45, 3.5, W) + tx(0, 6, t, 17));
const agenda = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, r(-40, -38, 80, 78, W, 9, borda) + pa("M-40 -18V-29Q-40 -38 -31 -38H31Q40 -38 40 -29V-18Z", VM, borda) + li("M-20 -46V-32M20 -46V-32", TI, 5) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => r(-30 + (i % 4) * 16, -6 + (i >> 2) * 18, 11, 11, i === 2 ? AM : "#d9dced", 3)).join(""));
const pc = (x, y, s = 1, c = "#d9e0ff") => g(`translate(${x} ${y}) scale(${s})`, r(-26, -22, 52, 36, W, 6, borda) + r(-20, -16, 40, 24, c, 3) + li("M0 14V24M-14 24H14", TI, 4));
const caixa = (x, y, t, c, w = 110) => "<g>" + r(x - w / 2, y - 21, w, 42, c, 10, borda) + tx(x, y + 1, t, 18) + [0, 1, 2, 3].map(i => ci(x - 18 + i * 12, y + 12, 3, i % 2 ? TI : VD)).join("") + "</g>";
const rot = (x, y, s = 1, t = "roteador") => g(`translate(${x} ${y}) scale(${s})`, li("M-34 -20V-50M34 -20V-50", TI, 5) + ci(-34, -52, 5, VM) + ci(34, -52, 5, VM) + r(-56, -22, 112, 44, AM, 12, borda) + tx(0, 2, t, 18) + [0, 1, 2, 3].map(i => ci(-18 + i * 12, 13, 3, i % 2 ? TI : VD)).join(""));
const nuvem = (x, y, t = "internet", s = 1) => g(`translate(${x} ${y}) scale(${s})`, pa("M-40 30C-66 30 -66 -4 -40 -6C-38 -36 2 -42 12 -18C36 -30 60 -8 48 8C64 14 58 30 42 30Z", W, borda) + tx(-1, 18, t, 17));
const wifi = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, li("M-24 -10Q0 -34 24 -10M-14 2Q0 -12 14 2", TI, 5) + ci(0, 13, 5, TI));
const env = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, r(-36, -24, 72, 48, W, 6, borda) + li("M-34 -21L0 6L34 -21"));
const lupa = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, li("M12 12L30 30", TI, 9) + ci(0, 0, 18, "#d9f4ff", `stroke="${TI}" stroke-width="5"`));
const caderno = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, r(-24, -30, 48, 60, AM, 6, borda) + li("M-14 -30V30", TI, 3) + li("M-6 -14H16M-6 0H16M-6 14H8", TI, 3));
const ficha = (x, y, s = 1, quem = ana, t = "") => g(`translate(${x} ${y}) scale(${s})`, r(-78, -50, 156, 100, W, 12, borda) + r(-66, -38, 54, 72, "#d9e0ff", 7) + quem(-39, -6, .56) + (t ? tx(33, -20, t, 16) : li("M0 -26H60", TI, 7)) + li("M0 -2H60M0 16H60M0 34H36", "#aeb4d3", 6));
const digital = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, li("M-20 14C-24 -30 24 -30 20 14M-12 20C-16 -16 16 -16 12 20M-4 24C-6 -4 6 -4 4 24", TI, 4));
const olho = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, pa("M-34 0Q0 -34 34 0Q0 34 -34 0Z", W, borda) + ci(0, 0, 11, AZ) + ci(0, 0, 5, TI));
const bolo = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, r(-44, -8, 88, 40, "#f5d6a8", 8, borda) + pa("M-44 4V-8Q-44 -18 -34 -18H34Q44 -18 44 -8V4Q33 16 22 4Q11 16 0 4Q-11 16 -22 4Q-33 16 -44 4Z", CO, borda) + li("M0 -20V-36", TI, 4) + ci(0, -40, 5, VM) + li("M-56 34H56", TI, 5));
const preco = (x, y, t, c = AM) => g(`translate(${x} ${y})`, pa("M-46 0L-32 -20H46V20H-32Z", c, borda) + ci(-32, 0, 4, W) + tx(9, 6, t, 17));
const cartao = (x, y, w, h, a, b = "", c = W, f = 18) => "<g>" + r(x, y, w, h, c, 12, borda) + tx(x + w / 2, y + (b ? h / 2 - 3 : h / 2 + 6), a, f) + (b ? tx(x + w / 2, y + h / 2 + 17, b, 15, "middle", "leve") : "") + "</g>";
const linha = (y, h, desenho, a, b, x = 122) => "<g>" + lado(y, h) + desenho + tx(x, y + h / 2 - 5, a, 18, "start") + tx(x, y + h / 2 + 17, b, 15.5, "start", "leve") + "</g>";
const item = (y, desenho, nome, ex, nota, x = 178) => "<g>" + lado(y, 106) + desenho + tx(x, y + 34, nome, 19, "start") + tx(x, y + 59, ex, 15.5, "start", "leve") + mao(x, y + 87, nota, "z", "start") + "</g>";
const porta2 = (x, y, n, c = W) => "<g>" + r(x - 48, y - 92, 96, 166, W, 8, borda) + r(x - 38, y - 82, 76, 156, c, 4) + ci(x + 26, y + 2, 5, TI) + tx(x, y - 34, n, 34) + "</g>";
const cru = (...l) => `<div class="bcod">${cod(...l)}</div>`;
const apaga = x => `<g opacity=".32">${x}</g>`;

/* ---------- Segurança 1 ---------- */
const acesso = { cor: "seg", sei: ["confidencialidade", "integridade", "disponibilidade", "autenticação", "autorização", "dois fatores", "RBAC", "menor privilégio"],
 capa: svg(360, 300, halo + r(120, 60, 120, 240, W, 10, borda) + r(134, 74, 92, 226, VE, 5) + cad(180, 172, 1.35) + balao(236, 74, 100, "quem é?") + ana(66, 226) + caio(294, 226)),
 passos: {
  1: svg(360, 352, item(6, doc(70, 60, "clientes", .62, 0, 21) + olho(126, 74, .8), v("C") + "onfidencialidade", "um curioso viu", "só vê quem pode", 170) + item(122, bolo(62, 178, .7) + preco(124, 160, "R$ ?"), v("I") + "ntegridade", "trocaram o preço", "só muda quem pode") + item(238, tela(30, 254, 124, 76, tx(92, 306, "fora do ar", 17)) + errado(152, 256), v("D") + "isponibilidade", "o site caiu", "funciona na hora")),
  2: svg(360, 160, bolo(100, 90, 1.15) + preco(196, 56, "R$ 0,01", CO) + golpista(292, 84)),
  3: svg(360, 332, betoFeliz(50, 150, .95) + porta2(168, 146, "1", LI) + porta2(298, 146, "2", VE) + li("M8 221H352", TI, 5) + seta("M92 176H112") + seta("M220 176H240") + mao(168, 40, "quem é você?") + mao(298, 40, "o que pode?", "z") + tx(168, 252, "autenticação", 17) + tx(298, 252, "autorização", 17) + mao(180, 304, "primeiro quem, depois o quê")),
  4: svg(360, 204, g("translate(20 12) scale(.9)", porta2(70, 100, "1", LI) + porta2(290, 100, "2", CO)) + certo(110, 26, 1.1) + errado(312, 26, 1.1) + caioTriste(180, 96, .95) + tx(83, 188, "senha certa", 15.5) + tx(281, 188, "apagar venda", 15.5)),
  5: svg(360, 368, item(4, cartao(28, 34, 118, 46, "••••", "", W, 28), "algo que você sabe", "senha, PIN", "está na cabeça", 172) + item(114, fone(62, 168, .78, "482") + g("translate(122 170) rotate(-8)", r(-28, -19, 56, 38, AM, 6, borda) + li("M-28 -7H28", TI, 6)), "algo que você tem", "celular, cartão, token", "está na mão", 172) + item(224, digital(56, 276, 1.2) + caio(124, 270, .72), "algo que você é", "digital, rosto, voz", "está no corpo", 172) + mao(180, 358, "dois tipos juntos: dois fatores")),
  6: svg(360, 150, cartao(16, 30, 146, 76, "senha ••••", "você sabe") + tx(180, 78, "+", 30) + cartao(198, 30, 146, 76, "PIN ••••", "você sabe") + mao(180, 138, "de que tipo é cada um?")),
  7: svg(360, 360, ana(48, 48, .62) + seta("M86 58H108") + cartao(114, 36, 92, 46, "dona", "", LI) + seta("M212 58H234") + cartao(240, 36, 108, 46, "tudo", "", VE) + betoFeliz(48, 144, .62) + seta("M86 154H108") + cartao(114, 132, 92, 46, "caixa", "", LI) + seta("M212 154H234") + cartao(240, 132, 108, 46, "vender", "", VE) + mao(48, 214, "pessoa") + mao(160, 214, "função") + mao(294, 214, "permissão") + lado(232, 122) + [["entrou", "cria", VE], ["mudou", "ajusta", AM], ["saiu", "corta", CO]].map(([a, b, k], i) => cartao(24 + i * 108, 250, 94, 46, a, "", k) + mao(71 + i * 108, 328, b, "z")).join("")),
  8: svg(360, 176, betoFeliz(86, 60, .85) + bloco(46, 118, 80, "caixa", CO, "", 0, 42, 18) + seta("M150 82H206") + betoPadeiro(274, 66, .85) + bloco(224, 122, 100, "padeiro", VE, "", 0, 42, 18) + mao(178, 60, "mudou"))
 } };

/* ---------- Segurança 2 ---------- */
const oauth = { cor: "seg", sei: ["OAuth 2.0", "token de acesso", "refresh token", "OpenID Connect", "ID token"],
 capa: svg(360, 300, halo + ana(84, 226) + fone(270, 188, 1.6, "app") + crach(176, 150, 1.25) + seta("M124 204C142 232 186 240 214 222")),
 passos: {
  1: svg(360, 345, agenda(68, 74, 1.05) + cad(104, 106, .7) + fone(296, 80, 1.05, "app") + ana(180, 268) + seta("M284 142C276 178 252 204 226 224", "z") + mao(272, 196, "1 pediu", "z", "start") + seta("M134 224C104 206 82 176 74 132") + mao(84, 196, "2 deixo", "", "end") + li("M120 82H256", "#8d84cf", 3) + mao(180, 40, "3 usa o crachá") + `<g class="cracha">${crach(148, 92, .82)}</g>`),
  2: svg(360, 170, ana(80, 88) + fone(290, 88, 1.2, "app") + seta("M136 96H238") + tx(186, 78, "?", 40)),
  3: svg(360, 345, crach(80, 76, 1.05) + tx(80, 136, "vale pouco tempo", 15.5) + seta("M130 80H222") + apaga(crach(280, 76, 1.05)) + errado(312, 44, 1.2) + tx(280, 136, "venceu", 15.5) + seta("M284 148C288 186 280 208 264 218") + "<g>" + pa("M106 194H254V212a11 11 0 0 0 0 22V252H106V234a11 11 0 0 0 0 -22Z", AM, borda) + tx(180, 219, "vale-troca", 18) + tx(180, 240, "refresh token", 15.5, "middle", "leve") + "</g>" + seta("M98 224C54 216 50 184 62 150", "z") + mao(180, 292, "pega um crachá novo") + mao(180, 322, "sem pedir a senha outra vez", "z")),
  4: svg(360, 345, mao(180, 26, "uma camada por cima") + seta("M180 34V54") + r(20, 62, 320, 106, AM, 16, borda) + cart(88, 115, .92) + tx(152, 108, "OpenID Connect", 20, "start") + tx(152, 134, "quem é a pessoa", 16, "start", "leve") + r(20, 178, 320, 106, W, 16, borda) + crach(80, 240, .82, "crachá", LI) + tx(152, 224, "OAuth 2.0", 20, "start") + tx(152, 250, "o que o app pode", 16, "start", "leve") + seta("M180 318V294", "z") + mao(180, 338, "a base continua embaixo", "z")),
  5: svg(360, 345, lado(6, 334, 8, 168) + lado(6, 334, 184, 168) + crach(92, 78) + tx(92, 136, "token de acesso", 17) + seta("M92 150V176") + cartao(20, 184, 144, 58, "autorização", "o que pode", VE) + mao(92, 280, "OAuth 2.0") + mao(92, 312, "crachá") + cart(268, 80) + tx(268, 136, "ID token", 17) + seta("M268 150V176") + cartao(196, 184, 144, 58, "autenticação", "quem é", AM) + mao(268, 280, "OpenID Connect", "z") + mao(268, 312, "carteirinha", "z")),
  6: svg(360, 170, tela(18, 14, 222, 128, tx(129, 66, "Padaria da Ana", 17) + r(32, 82, 194, 42, AM, 10, borda) + tx(129, 109, "Entrar com a conta", 17)) + betoFeliz(300, 92, .95))
 } };

/* ---------- Ataques ---------- */
const injecao = { cor: "seg", sei: ["SQL injection", "consulta parametrizada", "XSS", "script no navegador"],
 capa: svg(360, 300, halo + tela(92, 60, 180, 142, tx(182, 106, "Entrar", 20) + r(110, 118, 144, 30, CZ, 7) + r(110, 156, 144, 30, CZ, 7) + tx(120, 139, "ana'--", 17, "start") + tx(120, 178, "••••", 20, "start")) + golpista(70, 226) + banco(290, 232, 1.15)),
 passos: {
  1: svg(360, 190, ana(50, 100, .85) + tela(102, 24, 142, 130, tx(173, 66, "Entrar", 17) + r(114, 76, 118, 30, AM, 7) + tx(173, 97, "ana", 17) + r(114, 114, 118, 30, LI, 7) + tx(173, 135, "1234", 17)) + seta("M250 90H274") + banco(316, 92, .9)) + cru(["<i>SELECT</i> * <i>FROM</i> clientes"], ["<i>WHERE</i>"], ["nome='ana' <i>AND</i> senha='1234'", "on"]),
  2: svg(360, 178, golpista(62, 62, .95) + tela(130, 20, 206, 86, r(144, 52, 178, 40, CO, 8, borda) + tx(233, 79, "ana'--", 21)) + mao(150, 160, "a aspa fecha") + mao(280, 160, "-- para a leitura", "z") + seta("M196 142L224 100") + seta("M284 142L262 100", "z")) + `<div class="bcod"><div class="cod"><span><i>SELECT</i> * <i>FROM</i> clientes</span><span><i>WHERE</i></span><span class="on">nome='ana'<u>--</u><em>' AND senha='x'</em></span></div></div>`,
  3: svg(360, 130, golpista(120, 56, .95) + banco(250, 66, 1)) + cru(["nome='rui'-- ' AND senha='9'"]),
  4: svg(360, 345, cartao(24, 10, 312, 56, "nome = ? e senha = ?", "", W, 20) + mao(180, 98, "a pergunta vai pronta") + seta("M180 108V134") + r(66, 144, 228, 78, "#e7fbf5", 14, `stroke="${VD}" stroke-width="6"`) + tx(180, 191, "ana'--", 24) + cad(294, 150, .9) + mao(180, 252, "aqui dentro é só texto", "z") + banco(92, 298, .72) + balao(150, 272, 178, "não achei ninguém")),
  5: svg(360, 352, golpista(52, 74, .85) + seta("M98 70H124") + tela(132, 16, 214, 118, tx(239, 60, "Site da Ana", 17) + r(146, 74, 186, 44, TI, 8) + `<text x="239" y="101" font-size="15.500" text-anchor="middle" style="fill:#fff;font-family:Consolas,monospace">adorei! &lt;script&gt;</text>`) + mao(76, 160, "deixa um recado") + seta("M222 142V174") + mao(234, 164, "o site mostra", "z", "start") + tela(132, 184, 214, 104, tx(239, 226, "navegador do Beto", 17) + r(156, 238, 166, 36, CO, 8, borda) + tx(239, 262, "roda o script", 17)) + beto(60, 226, .85) + mao(180, 330, "quem sofre é quem visita")),
  6: svg(360, 345, lado(6, 334, 8, 168) + lado(6, 334, 184, 168) + tx(92, 40, "SQL injection", 18) + seta("M92 52V80") + banco(92, 136, 1.05) + tx(92, 214, "quem lê é o banco", 15.5) + mao(92, 266, "defesa:") + mao(92, 292, "caixa separada") + tx(268, 40, "XSS", 18) + seta("M268 52V80") + tela(212, 90, 112, 86, tx(268, 146, "&lt;script&gt;", 16)) + tx(268, 214, "é o navegador", 15.5) + mao(268, 266, "defesa: mostrar", "z") + mao(268, 292, "como texto", "z")),
  7: svg(360, 180, tela(16, 14, 220, 136, bolo(64, 88, .62) + tx(164, 66, "★★★★★", 17) + r(108, 82, 114, 44, TI, 8) + `<text x="165" y="109" font-size="16" text-anchor="middle" style="fill:#fff;font-family:Consolas,monospace">&lt;script&gt;</text>`) + beto(296, 92, .95))
 } };

/* ---------- Proteção de dados 1 ---------- */
const dado = { cor: "dad", sei: ["direito fundamental", "dado pessoal", "dado sensível", "anonimizado", "pseudonimizado", "quando a LGPD não vale"],
 capa: svg(360, 300, halo + escudo(180, 130, 1.9, AM) + ficha(180, 126, .98, ana, "Ana") + cad(180, 216, 1.1, W) + beto(66, 226) + caio(294, 226)),
 passos: {
  1: svg(360, 345, doc(92, 82, "Constituição", 1, 0, 15.5, "artigo 5º") + mao(158, 28, "garante o direito", "", "start") + seta("M92 160V190") + doc(92, 266, "LGPD", 1, 0, 24) + mao(158, 326, "diz como cumprir", "", "start") + escudo(264, 158, 1.45, AM) + ana(264, 150, .95) + mao(264, 272, "protege a pessoa", "z") + mao(264, 296, "não a empresa", "z")),
  2: svg(360, 345, lado(6, 270, 8, 168) + lado(6, 270, 184, 168) + ana(92, 72, .9) + cartao(24, 148, 136, 38, "Ana Souza", "", AM, 17) + tx(92, 222, "identificada", 18) + mao(92, 252, "já sei quem é") + sombra(268, 66, .9) + cartao(192, 148, 66, 38, "rua 7", "", LI, 16) + cartao(264, 148, 82, 38, "padeira", "", LI, 16) + tx(268, 222, "identificável", 18) + mao(268, 252, "dá para achar", "z") + mao(180, 304, "os dois são dado pessoal") + mao(180, 332, "só vale para pessoa natural", "z")),
  3: svg(360, 170, loja(82, 78, 1.45) + tx(82, 152, "Pão da Ana Ltda.", 17) + balao(176, 50, 164, "vendi R$ 50 mil")),
  4: svg(360, 360, [["origem racial", "ou étnica", aluna1(46, 26, .42) + aluna2(82, 26, .42)], ["religião", "e opinião política", balao(38, 12, 56, "...")], ["sindicato", "e grupo religioso ou político", caio(36, 26, .38) + betoFeliz(64, 26, .38) + ana(94, 30, .38)], ["saúde", "e vida sexual", pa("M64 52C20 24 38 0 64 18C90 0 108 24 64 52Z", VM, borda)], ["genética", "e biometria", digital(64, 32, 1)]].map(([a, b, d], i) => linha(4 + i * 65, 60, g(`translate(0 ${2 + i * 65})`, d), a, b, 126)).join("") + mao(180, 350, "a lista está no artigo 5º", "z")),
  5: svg(360, 150, ficha(180, 78, 1.3, betoFeliz, "Beto")),
  6: svg(360, 360, ana(180, 64, .8) + cartao(16, 42, 112, 40, "Ana, 45 anos", "", W, 16) + seta("M148 124L112 148") + seta("M212 124L240 148") + sombra(86, 196, .66, "") + sombra(236, 196, .66, "X7") + caderno(318, 214, .9) + seta("M322 178C330 120 286 78 228 76", "z") + mao(292, 28, "a lista", "z") + mao(292, 50, "leva de volta", "z") + tx(86, 270, "alguém, 40+", 16, "middle", "leve") + tx(86, 294, "anonimizado", 18) + mao(86, 322, "não é mais") + mao(86, 344, "dado pessoal") + tx(252, 270, "cliente X7", 16, "middle", "leve") + tx(252, 294, "pseudonimizado", 18) + mao(252, 322, "ainda é", "z") + mao(252, 344, "dado pessoal", "z")),
  7: svg(360, 170, betoFeliz(64, 80, .9) + seta("M116 84H158") + sombra(212, 80, .9, "31") + caderno(312, 74, 1.1) + tx(312, 128, "a lista,", 15.5, "middle", "leve") + tx(312, 148, "guardada", 15.5, "middle", "leve")),
  8: svg(360, 352, item(6, fone(94, 60, .84, "agenda".slice(0, 0)) + agenda(94, 56, .5), "uso particular", "sem fim econômico", "a sua agenda") + item(122, g("translate(94 176)", r(-52, -36, 104, 72, W, 5, borda) + tx(0, -14, "JORNAL", 17) + r(-42, -4, 38, 30, LI, 3) + li("M8 2H42M8 13H42M8 24H30", "#aeb4d3", 5)), "jornalismo e arte", "só para esse fim", "uma reportagem") + item(238, escudo(94, 290, .68, AZ) + g("translate(94 290)", pa("M0 -20L6 -6L21 -6L9 4L14 19L0 10L-14 19L-9 4L-21 -6L-6 -6Z", AM)), "segurança pública", "defesa, investigação", "um inquérito"))
 },
 figs: { 5: [fundo(g("translate(80 88)", r(-60, -38, 120, 76, W, 9, borda) + tx(0, -8, "CPF", 26) + li("M-42 14H42", "#aeb4d3", 7))), fundo(g("translate(80 88)", r(-20, -52, 40, 104, W, 18, borda) + pa("M-18 0H18V32Q18 50 0 50Q-18 50 -18 32Z", VM) + r(-27, -60, 54, 14, AZ, 5, borda))), fundo(g("translate(80 88)", r(-58, -32, 116, 64, "#8fdcae", 8, borda) + ci(0, 0, 20, W, borda) + tx(0, 7, "R$", 19)))] } };

/* ---------- Proteção de dados 2 ---------- */
const principios = { cor: "dad", sei: ["finalidade", "adequação", "necessidade", "livre acesso", "transparência", "qualidade", "segurança", "prevenção", "não discriminação", "prestação de contas"],
 capa: svg(360, 300, halo + doc(180, 128, "10 regras", 1.55, 0, 19) + ana(66, 226) + betoFeliz(294, 226) + certo(252, 40, 1.5)),
 passos: {
  1: svg(360, 352, item(6, env(76, 60) + doc(134, 60, "nota", .45, 6, 30), "finalidade", "para quê?", "enviar a nota") + item(122, env(56, 176, .8) + tx(94, 184, "=", 30) + env(134, 176, .8), "adequação", "combina?", "bate com o avisado") + item(238, env(94, 292, 1.2) + certo(136, 264), "necessidade", "precisa mesmo?", "só o mínimo")),
  2: svg(360, 176, env(74, 74, 1.15) + tx(74, 130, "para a nota", 16) + seta("M130 74H204") + mao(166, 56, "sem avisar") + loja(280, 70, 1.05) + preco(286, 128, "OFERTA", CO)),
  3: svg(360, 190, g("translate(14 8)", r(0, 0, 226, 174, W, 12, borda) + [["endereço", VE], ["telefone", VE], ["salário", CO], ["nome dos pais", CO]].map(([a, k], i) => r(12, 12 + i * 39, 202, 32, k, 8) + tx(24, 34 + i * 39, a, 17, "start")).join("")) + bolo(300, 100, .95) + mao(300, 164, "só um bolo?")),
  4: svg(360, 352, item(6, ficha(78, 58, .72, ana) + lupa(134, 72, .8), "livre acesso", "meus dados, de graça", "eu consulto") + item(122, loja(56, 178, .85) + balao(106, 146, 56, "uso..."), "transparência", "como e por quem", "a empresa explica") + item(238, ficha(82, 290, .8, betoFeliz) + certo(144, 258), "qualidade", "dos dados", "certos e atualizados")),
  5: svg(360, 352, linha(4, 80, cad(66, 42, .95), "segurança", "contra acesso indevido e perda") + linha(91, 80, g("translate(66 134)", pa("M-26 14C-26 -30 26 -30 26 14Z", AM, borda) + r(-34, 12, 68, 11, TI, 5) + ci(0, -28, 5, VM)), "prevenção", "agir antes que o dano aconteça") + linha(178, 80, aluna2(46, 210, .5) + aluna1(90, 210, .5), "não discriminação", "não usar contra a pessoa") + linha(265, 80, doc(66, 304, "", .48) + certo(92, 284), "responsabilização", "provar que cumpre a lei")),
  6: svg(360, 170, loja(84, 82, 1.4) + seta("M152 84H208") + doc(270, 84, "relatório", .95, 3, 18) + certo(316, 30, 1.3)),
  7: svg(360, 360, cartao(10, 4, 340, 42, "boa-fé vale para todos", "", W, 17) + [["pedir", ["finalidade", "adequação", "necessidade"], AM, 54, 90], ["mostrar", ["livre acesso", "transparência", "qualidade"], LI, 152, 90], ["cuidar", ["segurança", "prevenção", "não discriminação", "prestação de contas"], CO, 250, 108]].map(([a, l, k, y, h]) => lado(y, h) + bloco(22, y + h / 2 - 27, 104, a, k, "", 0, 48, 19) + l.map((x, j) => tx(146, y + 27 + j * 23, x, 17, "start")).join("")).join(""))
 } };

/* ---------- Redes 1 ---------- */
const no = (x, y, X, Y) => fio(`M${x} ${y}L${X} ${Y}`);
const estrela = (x, y, a, b, s, t) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => no(x, y, x + i * a, y + j * b)).join("") + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => pc(x + i * a, y + j * b, s)).join("") + t;
/* peças das explicações de outro jeito */
const centro = (x, y, s = 1, c = AM) => g(`translate(${x} ${y}) scale(${s})`, r(-32, -20, 64, 40, c, 10, borda) + [0, 1, 2, 3].map(i => ci(-18 + i * 12, 0, 3.4, TI)).join(""));
const lugar = (x, y, w = 236, nomes = ["caixa", "cozinha"], s = 1) => g(`translate(${x} ${y}) scale(${s})`, r(-w / 2, 0, w, 150, W, 12, borda) + pa(`M${-w / 2 - 12} -12H${w / 2 + 12}V16H${-w / 2 - 12}Z`, CO, borda) + li(`M${-w / 4} -12V16M0 -12V16M${w / 4} -12V16`) + li(`M${-w / 4} 74H${w / 4}`, TI, 5) + pc(-w / 4, 64, 1.2) + pc(w / 4, 64, 1.2) + tx(-w / 4, 124, nomes[0], 17) + tx(w / 4, 124, nomes[1], 17));
const predio = (x, y, w, h, c) => r(x, y, w, h, c, 6, borda) + [0, 1, 2].map(a => [0, 1].map(b => r(x + w * (.2 + b * .37), y + h * (.13 + a * .28), w * .22, h * .16, "#fff3c4", 2, `stroke="${TI}" stroke-width="2"`)).join("")).join("");
const janela = (x, y) => r(x, y, 46, 40, "#fff3c4", 4, `stroke="${TI}" stroke-width="2"`);
const num = (x, y, t, c = AM, w = 60, f = 19) => r(x - w / 2, y - 18, w, 36, c, 9, borda) + tx(x, y + 7, t, f);
const carro = (x, y, c, t) => g(`translate(${x} ${y})`, pa("M-46 6C-46 -10 -36 -12 -28 -14L-18 -34H18L28 -14C36 -12 46 -10 46 6V22H-46Z", c, borda) + pa("M-15 -28H15L21 -13H-21Z", "#d9e0ff", `stroke="${TI}" stroke-width="2"`) + r(-38, 22, 16, 14, TI, 4) + r(22, 22, 16, 14, TI, 4) + ci(-34, -1, 5, "#fff3c4") + ci(34, -1, 5, "#fff3c4") + r(-22, 2, 44, 18, W, 4, `stroke="${TI}" stroke-width="2"`) + tx(0, 17, t, 15));
const carrinho = (x, y, c, vira = 1) => g(`translate(${x} ${y}) scale(${vira} 1)`, pa("M-26 8V-4H-14L-6 -16H10L18 -4H26V8Z", c, borda) + ci(-14, 9, 6, TI) + ci(14, 9, 6, TI));
const bate = (x, y) => pa(`M${x} ${y - 20}l5 12l13 -5l-6 12l12 6l-13 3l2 13l-11 -8l-10 9l1 -13l-14 -2l12 -7l-7 -12l13 5z`, VM);
const rua = (x, y, w, h = 30) => r(x, y, w, h, "#59608c", 6) + `<path d="M${x + 10} ${y + h / 2}H${x + w - 8}" stroke="#fff" stroke-width="2.5" stroke-dasharray="10 9"/>`;
const fones = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, li("M-27 2C-30 -42 30 -42 27 2", VM, 6) + r(-34, -8, 12, 24, VM, 5, borda) + r(22, -8, 12, 24, VM, 5, borda));
const gente3 = (y, f = [x => x, x => x, x => x]) => f[0](caio(60, y, .62)) + f[1](betoFeliz(180, y, .62)) + f[2](ana(300, y, .62));
const barramento = (x, y, w, s, alto) => fio(`M${x - w} ${y}H${x + w}`, TI, 7) + [-.72, 0, .72].map((a, i) => no(x + a * w, y, x + a * w, y + (i % 2 ? alto : -alto)) + pc(x + a * w, y + (i % 2 ? alto : -alto), s)).join("");
const anel5 = (x, y, R, quem) => { const p = [0, 1, 2, 3, 4].map(i => [x + R * Math.sin(i * 1.2566), y - R * Math.cos(i * 1.2566)].map(Math.round)); return p.map((a, i) => no(...a, ...p[(i + 1) % 5])).join("") + p.map(a => quem(...a)).join(""); };
const malha4 = (x, y, a, b, quem) => { const p = [[x - a, y - b], [x + a, y - b], [x - a, y + b], [x + a, y + b]]; return p.map((q, i) => p.slice(i + 1).map(z => no(...q, ...z)).join("")).join("") + p.map(q => quem(...q)).join(""); };
const cara = c => (x, y) => ci(x, y, 13, c, borda) + ci(x - 4, y - 2, 1.8, TI) + ci(x + 4, y - 2, 1.8, TI) + li(`M${x - 4} ${y + 4}Q${x} ${y + 7} ${x + 4} ${y + 4}`, TI, 2);
const letra = (y, l, nome, d, x = 200) => "<g>" + lado(y, 72) + num(48, y + 36, l, W, 44, 26) + tx(84, y + 32, nome, 18, "start") + tx(84, y + 54, d, 15.5, "start", "leve") + "</g>";

const rede = { cor: "red", sei: ["PAN", "LAN", "MAN", "WAN", "estrela", "anel", "barramento", "malha"],
 capa: svg(360, 300, halo + no(180, 168, 74, 92) + no(180, 168, 286, 92) + no(180, 168, 180, 252) + pc(74, 86, 1.6) + pc(286, 86, 1.6) + centro(180, 168, 1.5) + ana(66, 226) + caio(294, 226) + pc(180, 256, 1.4)),
 passos: {
  1: svg(360, 368, r(6, 6, 348, 330, LI, 20, borda) + tx(24, 44, "WAN: cidades e países", 18, "start") + nuvem(306, 40, "", .6) + r(26, 72, 308, 250, AM, 18, borda) + tx(44, 110, "MAN: uma cidade", 18, "start") + g("translate(282 104)", r(-26, -18, 18, 34, W, 2, borda) + r(-8, -26, 20, 42, W, 2, borda) + r(12, -10, 18, 26, W, 2, borda)) + r(46, 138, 268, 172, VE, 16, borda) + tx(64, 176, "LAN: um prédio", 18, "start") + loja(276, 174, .62) + r(66, 206, 228, 92, W, 14, borda) + tx(84, 258, "PAN: uma mesa", 18, "start") + fone(262, 252, .66, "") + mao(180, 360, "de dentro para fora, cresce", "z")),
  2: svg(360, 176, loja(78, 72, 1.35) + tx(78, 142, "Niterói", 17) + `<path d="M140 78H220" stroke="${TI}" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round"/>` + tx(180, 62, "?", 34) + loja(282, 72, 1.35) + tx(282, 142, "Campinas", 17)),
  3: svg(360, 180, caio(96, 96, 1.1) + fones(96, 92, 1.1) + wifi(182, 88, 1.3) + fone(262, 92, 1.25, "")),
  4: svg(360, 352, [[8, 6], [184, 6], [8, 180], [184, 180]].map(([x, y]) => lado(y, 166, x, 168)).join("") + estrela(92, 70, 50, 38, .6, r(74, 58, 36, 24, AM, 6, borda)) + tx(92, 158, "estrela", 17)
   + (() => { const p = [[268, 30], [318, 62], [300, 112], [236, 112], [218, 62]]; return p.map(([x, y], i) => no(x, y, ...p[(i + 1) % 5])).join("") + p.map(([x, y]) => pc(x, y, .6)).join(""); })() + tx(268, 158, "anel", 17)
   + fio("M24 246H160", TI, 6) + [[44, 214], [92, 278], [140, 214]].map(([x, y]) => no(x, 246, x, y) + pc(x, y, .6)).join("") + tx(92, 332, "barramento", 17)
   + (() => { const p = [[226, 210], [310, 210], [226, 282], [310, 282]]; return p.map(([x, y], i) => p.slice(i + 1).map(q => no(x, y, ...q)).join("")).join("") + p.map(([x, y]) => pc(x, y, .6)).join(""); })() + tx(268, 332, "malha", 17)),
  5: svg(360, 180, estrela(180, 90, 118, 52, .95, r(148, 70, 64, 40, AM, 10, borda) + [0, 1, 2, 3].map(i => ci(162 + i * 12, 90, 3.4, TI)).join(""))),
  6: svg(360, 190, barramento(180, 95, 160, 1.15, 52))
 },
 figs: { 5: [fundo(li("M80 30V86", TI, 5) + li("M66 58L94 70M94 58L66 70", VM, 6) + pc(80, 118, 1.5)), fundo(li("M80 88L24 30M80 88L136 30M80 88L24 146M80 88L136 146", TI, 5) + r(40, 64, 80, 48, AM, 10, borda) + [0, 1, 2, 3].map(i => ci(59 + i * 14, 88, 4, TI)).join(""))] },
 jeitos: {
  tamanho: [[svg(360, 330, "<g>" + lado(8, 150) + r(24, 26, 132, 124, AM, 6, borda) + janela(38, 40) + janela(96, 40) + janela(38, 96) + janela(96, 96) + ana(61, 56, .32) + caio(119, 112, .32) + "</g>" + li("M61 80V88H119V96", "#222f9c", 4) + tx(176, 60, "interfone", 20, "start") + tx(176, 84, "só fala dentro", 16, "start", "leve") + tx(176, 104, "do prédio", 16, "start", "leve") + mao(176, 138, "igual à LAN", "z", "start")
    + "<g>" + lado(168, 150) + predio(28, 216, 54, 72, AM) + predio(150, 204, 54, 84, LI) + tx(55, 309, "Niterói", 14) + tx(177, 309, "Campinas", 14) + "</g>" + li("M58 210C74 176 148 172 172 198", "#8a1c05", 4) + tx(222, 214, "telefone", 20, "start") + tx(222, 238, "liga prédios", 16, "start", "leve") + tx(222, 258, "distantes", 16, "start", "leve") + mao(222, 292, "igual à WAN", "", "start"))],
   [svg(360, 270, lado(10, 250) + lugar(180, 44) + mao(180, 234, "no mesmo prédio: LAN", "z")),
    svg(360, 270, lado(10, 250, 6, 170) + lado(10, 250, 184, 170) + lugar(91, 60, 200, ["caixa", "cozinha"], .72) + lugar(269, 60, 200, ["caixa", "cozinha"], .72) + tx(91, 200, "Niterói", 17) + tx(269, 200, "Campinas", 17) + mao(91, 238, "uma LAN", "z") + mao(269, 238, "outra LAN", "z")),
    svg(360, 290, lado(76, 204, 6, 170) + lado(76, 204, 184, 170) + lugar(91, 108, 200, ["caixa", "cozinha"], .72) + lugar(269, 108, 200, ["caixa", "cozinha"], .72) + mao(91, 256, "LAN", "z") + mao(269, 256, "LAN", "z") + li("M91 92C112 34 248 34 269 92", "#8a1c05", 6) + tx(180, 36, "WAN", 22))]],
  pan: [[svg(360, 330, letra(6, "P", "PAN: pessoal", "o que está perto de você") + letra(86, "L", "LAN: local", "um prédio") + letra(166, "M", "MAN: metropolitana", "uma cidade") + letra(246, "W", "WAN: wide, que é ampla", "cidades e países"))],
   [svg(360, 270, `<circle cx="180" cy="128" r="118" fill="#fff" opacity=".45"/>` + caio(180, 112, 1.1) + fones(180, 108, 1.1) + fone(98, 150, .8, "") + pc(264, 146, 1.1) + mao(180, 262, "tudo perto do Caio: PAN", "z")),
    svg(360, 270, lado(10, 250) + lugar(180, 44) + mao(180, 234, "a loja inteira: LAN", "z"))]],
  forma: [[svg(360, 340, [[["estrela", "todos falam com a chefe"], 4], [["anel", "passa para o vizinho"], 88], [["barramento", "todos no mesmo corredor"], 172], [["malha", "cada um fala com todos"], 256]].map(([[n, d], y], i) => linha(y, 78, g(`translate(66 ${y + 39}) scale(.62)`, [
      [[-46, -30], [46, -30], [-46, 30], [46, 30]].map(p => no(0, 0, ...p)).join("") + [[-46, -30], [46, -30], [-46, 30], [46, 30]].map(p => cara(W)(...p)).join("") + cara(AM)(0, 0),
      anel5(0, 4, 40, cara(W)),
      fio("M-66 0H66", TI, 7) + [[-46, -28], [0, 28], [46, -28]].map(([a, b]) => no(a, 0, a, b) + cara(W)(a, b)).join(""),
      malha4(0, 0, 46, 32, cara(W))][i]), n, d)).join(""))],
   [svg(360, 270, estrela(180, 118, 118, 70, 1.05, centro(180, 118, 1.15)) + mao(180, 252, "sem o centro, tudo para")),
    svg(360, 280, anel5(180, 128, 92, (x, y) => pc(x, y, 1)) + mao(180, 268, "um passa para o outro", "z")),
    svg(360, 250, barramento(180, 104, 160, 1.15, 56) + mao(180, 236, "um cabo só", "z")),
    svg(360, 270, malha4(180, 118, 112, 72, (x, y) => pc(x, y, 1.05)) + errado(180, 46, 1.1) + mao(180, 252, "um fio caiu? vai por outro", "z"))]]
 } };

const pecas = { cor: "red", sei: ["hub", "endereço MAC", "switch", "domínio de colisão", "endereço IP", "roteador", "repetidor", "ponte", "ponto de acesso", "gateway"],
 capa: svg(360, 300, halo + no(180, 172, 74, 96) + no(180, 172, 286, 84) + no(180, 172, 180, 240) + pc(74, 88, 1.5) + nuvem(280, 74, "internet", 1.05) + rot(180, 178, 1.15) + ana(66, 226) + caio(294, 226) + pc(180, 258, 1.3)),
 passos: {
  1: svg(360, 270, lado(6, 254) + caixa(180, 40, "hub", CO, 130) + seta("M140 68L84 118") + seta("M180 68V116") + seta("M220 68L276 118") + gente3(150) + mao(180, 238, "todos recebem")),
  2: svg(360, 280, lado(8, 264) + [[70, "caixa", "A1"], [180, "cozinha", "B2"], [290, "estoque", "C3"]].map(([x, n, m]) => pc(x, 70, 1.5) + tx(x, 134, n, 17) + num(x, 172, m, AM, 76)).join("") + mao(180, 226, "cada aparelho tem o seu") + mao(180, 252, "endereço MAC")),
  3: svg(360, 290, lado(6, 274) + caixa(180, 40, "switch", VE, 130) + seta("M220 68L276 118", "z") + apaga(caio(60, 150, .62)) + apaga(betoFeliz(180, 150, .62)) + ana(300, 150, .62) + num(60, 222, "A1", CZ, 52, 17) + num(180, 222, "B2", CZ, 52, 17) + num(300, 222, "C3", AM, 52, 17) + mao(180, 266, "é para o C3: só a Ana recebe", "z")),
  4: svg(360, 190, caio(58, 100, .8) + seta("M104 100H132") + r(142, 74, 76, 52, W, 12, borda) + tx(180, 112, "?", 32) + seta("M226 88L262 66", "z") + ana(306, 56, .62) + apaga(betoFeliz(306, 136, .62))),
  5: svg(360, 330, "<g>" + lado(6, 154) + caixa(76, 42, "hub", CO, 110) + "</g>" + rua(20, 92, 320, 34) + carrinho(106, 100, AM) + carrinho(256, 100, VE, -1) + bate(181, 104) + mao(240, 48, "um domínio só") + "<g>" + lado(170, 154) + caixa(76, 206, "switch", VE, 110) + "</g>" + [0, 1].map(a => [0, 1].map(b => rua(20 + b * 166, 242 + a * 38, 154, 28) + carrinho(60 + b * 166 + a * 50, 250 + a * 38, [AM, CO, LI, W][a * 2 + b])).join("")).join("") + mao(240, 212, "um por porta", "z")),
  6: svg(360, 190, estrela(180, 95, 118, 58, 1, caixa(180, 95, "hub", CO, 104))),
  7: svg(360, 340, loja(80, 82, 1.35) + tx(80, 152, "rede da loja", 17) + nuvem(280, 80, "internet", 1.25) + rot(180, 252, 1.2) + seta("M76 164C76 206 88 236 106 248") + seta("M254 248C274 232 284 190 284 128", "z") + mao(180, 318, "lê o endereço IP", "z")),
  8: svg(360, 166, loja(78, 76, 1.3) + tx(78, 146, "rede local", 17) + tx(180, 92, "?", 44) + nuvem(284, 74, "internet", 1.15) + tx(284, 146, "outra rede", 17)),
  9: svg(360, 352, linha(4, 80, g("translate(62 44)", li("M-44 0Q-36 -8 -28 0T-12 0", TI, 3) + r(-8, -13, 20, 26, CO, 5, borda) + li("M16 0Q24 -20 32 0T48 0", TI, 4)), "repetidor", "refaz o sinal, vai mais longe") + linha(91, 80, g("translate(62 134)", li("M-34 14Q0 -34 34 14", TI, 5) + li("M-46 14H46M-14 -4V14M14 -4V14", TI, 4) + r(-52, 6, 16, 16, VE, 3, borda) + r(36, 6, 16, 16, VE, 3, borda)), "ponte (bridge)", "junta duas redes locais") + linha(178, 80, wifi(62, 214, 1.1), "ponto de acesso", "liga aparelhos sem fio à rede") + linha(265, 80, g("translate(62 305)", ci(-32, 0, 15, LI, borda) + r(18, -15, 30, 30, AM, 4, borda) + li("M-14 0H14", TI, 5)), "gateway", "liga redes bem diferentes"))
 },
 figs: { 4: [fundo(caixa(80, 88, "hub", CO, 120)), fundo(caixa(80, 88, "switch", VE, 120))], 8: [fundo(caixa(80, 88, "switch", VE, 120)), fundo(rot(80, 104, 1.15))] },
 jeitos: {
  hub: [[svg(360, 300, lado(6, 288) + betoFeliz(180, 84, 1) + balao(222, 22, 112, "Ana, bolo!") + li("M126 74Q112 92 126 110M110 64Q90 92 110 120", "#8a1c05", 4) + li("M234 84Q248 98 234 116M250 76Q270 98 250 126", "#8a1c05", 4) + caio(80, 206, .72) + ana(280, 206, .72) + mao(180, 282, "os dois escutam"))],
   [svg(360, 270, lado(6, 254) + caixa(180, 40, "hub", CO, 130) + seta("M180 116V70") + apaga(caio(60, 150, .62)) + betoFeliz(180, 150, .62) + apaga(ana(300, 150, .62)) + mao(180, 238, "entra por uma porta")),
    svg(360, 270, lado(6, 254) + caixa(180, 40, "hub", CO, 130) + seta("M140 68L84 118") + seta("M220 68L276 118") + gente3(150) + mao(180, 238, "sai por todas as outras")),
    svg(360, 270, lado(6, 254) + caio(86, 104, 1.1) + ana(274, 104, 1.1) + errado(132, 66, 1.3) + certo(320, 66, 1.3) + mao(86, 226, "não é meu") + mao(274, 226, "é para mim", "z"))]],
  mac: [[svg(360, 250, lado(8, 234) + carro(70, 84, CO, "A1") + carro(180, 84, VE, "B2") + carro(290, 84, LI, "C3") + pc(70, 172, 1.1) + pc(180, 172, 1.1) + pc(290, 172, 1.1) + mao(180, 230, "placa no carro, MAC no aparelho", "z"))],
   [svg(360, 250, lado(8, 234) + pc(96, 104, 2.4) + seta("M168 112H206") + g("translate(272 108)", r(-54, -36, 108, 64, VE, 8, borda) + r(-40, -22, 30, 30, TI, 4) + li("M4 -18H38M4 -6H38M4 6H24", TI, 4) + li("M-40 28V40M-24 28V40M-8 28V40M8 28V40", TI, 5)) + mao(272, 184, "placa de rede", "z")),
    svg(360, 230, lado(8, 214) + g("translate(180 66)", r(-54, -36, 108, 64, VE, 8, borda) + r(-40, -22, 30, 30, TI, 4) + li("M4 -18H38M4 -6H38M4 6H24", TI, 4) + li("M-40 28V40M-24 28V40M-8 28V40M8 28V40", TI, 5)) + r(48, 130, 264, 44, AM, 10, borda) + tx(180, 160, "00:1A:2B:3C:4D:5E", 22) + mao(180, 206, "um exemplo de MAC", "z"))]],
  switch: [[svg(360, 300, lado(6, 288) + betoFeliz(92, 96, 1.15) + env(92, 214, 1.1) + num(92, 214, "B2", W, 46, 18) + seta("M150 214C190 214 196 152 214 152", "z") + [["A1", 60], ["B2", 152], ["C3", 244]].map(([t, y], i) => r(226, y - 36, 104, 72, i === 1 ? VE : W, 8, borda) + tx(278, y + 8, t, 24)).join("") + mao(100, 280, "só no B2", "z"))],
   [svg(360, 250, lado(8, 234) + betoFeliz(72, 100, .9) + seta("M120 96H146") + env(190, 96, 1) + num(190, 96, "A1", W, 46, 18) + seta("M234 96H248") + g("translate(298 96) scale(.8)", caixa(0, 0, "switch", VE, 104)) + mao(180, 210, "para quem? para o A1", "z")),
    svg(360, 290, lado(8, 274) + caixa(180, 42, "switch", VE, 130) + [["porta 1", "A1", AM], ["porta 2", "B2", W], ["porta 3", "C3", W]].map(([a, b, c], i) => r(70, 82 + i * 48, 220, 42, c, 8, borda) + tx(90, 110 + i * 48, a, 18, "start") + tx(270, 110 + i * 48, b, 18, "end")).join("") + mao(180, 262, "A1 está na porta 1", "z")),
    svg(360, 280, lado(6, 264) + caixa(180, 40, "switch", VE, 130) + seta("M140 68L84 118", "z") + caio(60, 150, .62) + apaga(betoFeliz(180, 150, .62)) + apaga(ana(300, 150, .62)) + num(60, 222, "A1", AM, 52, 17) + num(180, 222, "B2", CZ, 52, 17) + num(300, 222, "C3", CZ, 52, 17) + mao(180, 262, "só a porta 1", "z"))]],
  colisao: [[svg(360, 320, "<g>" + lado(6, 150) + r(24, 44, 312, 86, W, 8, borda) + "</g>" + tx(30, 32, "hub", 20, "start") + mao(330, 32, "uma sala só", "", "end") + caio(72, 82, .62) + betoFeliz(288, 82, .62) + balao(112, 58, 58, "bolo!") + g("translate(360 0) scale(-1 1)", pa("M112 92L100 106L130 96Z", W, borda) + r(108, 58, 58, 40, W, 14, borda)) + tx(223, 85, "pão!", 19) + bate(181, 82) + "<g>" + lado(164, 150) + r(24, 202, 148, 86, W, 8, borda) + r(188, 202, 148, 86, W, 8, borda) + "</g>" + tx(30, 190, "switch", 20, "start") + mao(330, 190, "cada um na sua", "z", "end") + caio(64, 240, .62) + betoFeliz(228, 240, .62) + balao(106, 216, 58, "bolo!") + balao(270, 216, 58, "pão!"))],
   [svg(360, 250, estrela(180, 100, 118, 62, 1, caixa(180, 100, "hub", CO, 104)) + `<rect x="14" y="8" width="332" height="190" rx="24" fill="none" stroke="#8a1c05" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>` + mao(180, 232, "tudo junto: 1 domínio")),
    svg(360, 262, g("translate(0 10)", estrela(180, 100, 118, 62, 1, caixa(180, 100, "switch", VE, 104)) + [[62, 38, "1"], [298, 38, "2"], [62, 162, "3"], [298, 162, "4"]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="42" fill="none" stroke="#222f9c" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>` + tx(x < 180 ? x + 60 : x - 60, y < 100 ? y - 10 : y + 26, n, 22)).join("")) + mao(180, 250, "um por porta: 4 domínios", "z"))]],
  roteador: [[svg(360, 320, "<g>" + lado(6, 146) + predio(30, 28, 86, 104, AM) + "</g>" + env(180, 78, 1) + num(180, 78, "Ana", W, 58, 17) + tx(232, 66, "dentro:", 17, "start") + tx(232, 90, "só o nome", 16, "start", "leve") + mao(232, 124, "é o MAC", "z", "start") + "<g>" + lado(164, 148) + r(30, 196, 158, 84, W, 8, borda) + "</g>" + tx(44, 222, "Ana Souza", 16, "start") + tx(44, 244, "rua 7, 120", 16, "start", "leve") + tx(44, 266, "Campinas", 16, "start", "leve") + tx(206, 222, "outra cidade:", 17, "start") + tx(206, 246, "endereço todo", 16, "start", "leve") + mao(206, 280, "é o IP", "", "start"))],
   [svg(360, 250, lado(8, 234) + pc(70, 76, 1.5) + pc(290, 76, 1.5) + fio("M112 76H248") + caixa(180, 76, "switch", VE, 104) + tx(70, 142, "caixa", 17) + tx(290, 142, "cozinha", 17) + mao(180, 206, "mesma rede: usa o MAC", "z")),
    svg(360, 270, pc(62, 90, 1.4) + tx(62, 150, "caixa", 17) + seta("M104 90H122") + g("translate(180 90)", caixa(0, 0, "switch", VE, 100)) + seta("M236 90H252") + g("translate(306 100) scale(.82)", rot(0, 0)) + mao(180, 218, "não é daqui: vai para o roteador")),
    svg(360, 280, rot(92, 130, 1.15) + seta("M164 116C196 96 206 86 222 78", "z") + nuvem(288, 66, "internet", 1.05) + num(180, 212, "IP 203.0.113.7", W, 180) + mao(180, 262, "o IP diz para onde ir", "z"))]]
 } };

/* ---------- Português 2 ---------- */
const oracoes = { cor: "por", sei: ["período simples e composto", "coordenadas", "substantiva", "adjetiva", "adverbial", "restritiva e explicativa"],
 capa: svg(360, 300, halo + ana(76, 118) + betoFeliz(284, 118) + loja(180, 118, 1.35) + li("M20 192H340", TI, 5) + li("M60 247H300", TI, 7) + bloco(28, 222, 112, "abriu", VE) + bloco(158, 222, 44, "e", W) + bloco(220, 222, 112, "vendeu", LI)),
 passos: {
  1: svg(360, 345, lado(6, 262, 8, 156) + lado(6, 262, 196, 156) + loja(86, 62) + ana(86, 128, .62) + tx(86, 200, `Ana ${v("abriu")}`, 18) + tx(86, 222, "a loja", 18) + tx(86, 254, "oração 1", 16, "middle", "leve") + bloco(160, 104, 40, "e", W) + ana(274, 84, .95) + pao(274, 148, .95) + tx(274, 200, v("vendeu"), 18) + tx(274, 222, "pão", 18) + tx(274, 254, "oração 2", 16, "middle", "leve") + mao(180, 302, "dois verbos, duas orações") + mao(180, 330, "juntas: período composto", "z")),
  2: svg(360, 130, loja(100, 58, 1.2) + ana(196, 62, .75) + relogio(284, 60)) + frase("Ana abriu a loja, mas Beto faltou e Caio atrasou."),
  3: svg(360, 352, [["e, nem", "soma", VE, "+"], ["mas, porém", "contraste", CO, "×"], ["ou... ou", "escolha", LI, "?"], ["portanto, logo", "conclusão", AM, "="], ["pois, porque", "explicação", W, "!"]].map(([a, b, k, s], i) => "<g>" + lado(4 + i * 69, 64) + bloco(20, 14 + i * 69, 146, a, k, "", 0, 40, 18) + seta(`M176 ${35 + i * 69}H198`, "z") + tx(210, 41 + i * 69, b, 18, "start") + ci(326, 35 + i * 69, 15, TI) + `<text x="326" y="${42 + i * 69}" font-size="20" text-anchor="middle" style="fill:#fff">${s}</text></g>`).join("")),
  4: svg(360, 140, aluna1(130, 66, .95) + papel(228, 70, 6, .8).replace("LEI", "PROVA").replace('font-size="24"', 'font-size="18"')) + frase("Estudei muito, <mark>portanto</mark> estou pronto."),
  5: svg(360, 345, ana(66, 62, .85) + bloco(126, 34, 200, "Ana disse", AM) + tx(226, 112, "principal", 16, "middle", "leve") + li("M160 92V178M300 92V178", TI, 4) + mao(230, 146, "disse o quê?") + seta("M230 154V176") + bloco(112, 184, 232, "que a loja abriu", LI) + tx(228, 264, "subordinada", 16, "middle", "leve") + loja(56, 214, .95) + mao(180, 314, "sozinha, ela não se sustenta", "z")),
  6: svg(360, 352, item(6, bloco(40, 34, 96, "isso", VE), "substantiva", `Disse ${v("que abriu")}`, "disse isso") + item(122, bloco(40, 150, 96, "a qual", LI), "adjetiva", `A loja ${v("que abriu")} lotou`, "a loja a qual abriu") + item(238, bloco(34, 266, 108, "quando", CO), "adverbial", `${v("Quando abriu")}, lotou`, "quando? se? por quê?", 164)),
  7: svg(360, 130, jovem(110, 58, .95) + balao(178, 28, 136, "que difícil!")) + frase("O aluno disse <mark>que a prova foi difícil</mark>."),
  8: svg(360, 345, [[6, "Os padeiros que madrugam vendem mais", 3, "só alguns: restritiva", ""], [178, "Os padeiros, que madrugam, vendem mais", 6, "todos: explicativa", "z"]].map(([y, t, n, m, k]) => "<g>" + lado(y, 162) + tx(180, y + 32, t, 16.5) + [0, 1, 2, 3, 4, 5].map(i => { const p = padeiro(46 + i * 54, y + 78, .5); return i < n ? p : apaga(p); }).join("") + mao(180, y + 146, m, k) + "</g>").join(""))
 } };

/* ---------- modelos: a aula escolhe o modelo e escreve o conteúdo; ninguém desenha de novo ----------
   Na aula: d: ["compara", [figura, nome, linha, nota], [...]]
   figura = nome desta lista, ou "=texto" para uma caixinha escrita. No fim, "+ok" ou "+x" põe o selo. */
const FIG = {
  ana: ana(0, -8, .72), beto: beto(0, -8, .72), betoFeliz: betoFeliz(0, -8, .72), padeiro: betoPadeiro(0, -8, .72), caio: caio(0, -8, .72), caioTriste: caioTriste(0, -8, .72), golpista: golpista(0, -8, .72), sombra: sombra(0, -8, .72),
  grupo: aluna2(-34, -2, .5) + aluna1(34, -2, .5) + betoFeliz(0, 4, .56), loja: loja(0, 0, 1.25), pc: pc(0, 0, 1.6), fone: fone(0, 0, .86, "app"), banco: banco(0, 0, 1),
  chave: g("rotate(-35)", li("M-6 0H40M28 0V13M40 0V11", TI, 9) + ci(-22, 0, 17, AM, borda) + ci(-22, 0, 6, W)), chaveiro: g("rotate(-35)", li("M-6 0H40M28 0V13M40 0V11", TI, 9) + ci(-22, 0, 17, AM, borda) + ci(-22, 0, 6, W)) + pa("M-40 20L-22 14L-6 24L-16 42H-38Z", VM, borda),
  pulseira: `<ellipse cx="0" cy="0" rx="42" ry="26" fill="none" stroke="${TI}" stroke-width="19"/><ellipse cx="0" cy="0" rx="42" ry="26" fill="none" stroke="${CO}" stroke-width="12"/>` + r(-19, 14, 38, 24, W, 6, borda) + tx(0, 31, "hoje", 14),
  ingresso: pa("M-50 -28H50V-9a9 9 0 0 0 0 18V28H-50V9a9 9 0 0 0 0 -18Z", AM, borda) + li("M22 -18V18", TI, 3) + tx(-12, 6, "sala 3", 17),
  extintor: r(-19, -18, 38, 58, VM, 12, borda) + r(-9, -31, 18, 13, TI, 3) + li("M-22 -36H16M9 -26C34 -30 32 -6 30 10", TI, 5) + r(-11, -2, 22, 20, W, 3),
  quadro: li("M-28 -26L0 -44L28 -26", TI, 3) + r(-44, -28, 88, 62, AM, 5, borda) + r(-33, -17, 66, 40, AZ, 2) + pa("M-33 23L-12 0L4 14L14 6L33 23Z", VE) + ci(18, -7, 6, W),
  prego: li("M0 -14V36", TI, 8) + li("M-18 -18H18", TI, 10) + li("M-46 40H46", "#aeb4d3", 4), env: env(0, 0, 1.1), doc: doc(0, 0, "", .64), crach: crach(0, 8, 1.05), cart: cart(0, 0, .85),
  agenda: agenda(0, 0, .95), caderno: caderno(0, 0, 1.3), lupa: lupa(-6, -6, 1.4), olho: olho(0, 0, 1.2), bolo: bolo(0, 4, .95), wifi: wifi(0, 6, 1.7), digital: digital(0, 0, 1.6), cad: cad(0, 0, 1.5), cadaberto: g("scale(1.05)", li("M-15 -4V-22A15 15 0 0 1 14 -28", TI, 7) + r(-24, -5, 48, 38, AM, 8, borda) + ci(0, 11, 5, TI) + li("M0 13V21", TI, 5)), escudo: escudo(0, 0, .75, AM), certo: certo(0, 0, 2.1), errado: errado(0, 0, 2.1),
  predio: pa("M-50 -14L0 -44L50 -14Z", W, borda) + r(-46, -14, 92, 9, AM, 2, borda) + [-34, -12, 12, 34].map(x => r(x - 6, -5, 12, 34, W, 1, borda)).join("") + r(-50, 29, 100, 12, AM, 2, borda) + ci(0, -26, 5, AZ), switch: caixa(0, 0, "", VE), roteador: rot(0, 12, .95, ""), carro: carro(0, 0, AM, ""), voz: balao(-26, -26, 60, "") + li("M-12 -10V2M-2 -16V8M8 -12V4M18 -8V0", VM, 4),
  chaveusb: g("rotate(-20)", r(-34, -17, 52, 34, AZ, 9, borda) + r(18, -10, 24, 20, W, 2, borda) + ci(-10, 0, 8, AM, borda) + li("M26 -4H34M26 4H34", TI, 3)),
  pao: pao(0, 0, 1), relogio: relogio(0, 0), aluna: aluna1(0, -8, .72), aluna1: aluna1(0, -8, .72), jovem: jovem(0, -8, .72), velho: velho(0, -8, .72),
  cafe: pa("M-30 -14H24V14Q24 34 4 34H-10Q-30 34 -30 14Z", W, borda) + li("M24 -6Q46 -6 44 8Q42 20 24 18", TI, 5) + li("M-14 -40Q-20 -32 -14 -24M4 -40Q-2 -32 4 -24", TI, 4),
  remedio: r(-26, -22, 52, 60, W, 8, borda) + r(-30, -38, 60, 18, VM, 5, borda) + li("M0 -6V22M-14 8H14", VM, 9),
  dinheiro: r(-48, -26, 96, 52, VE, 8, borda) + ci(0, 0, 17, W, borda) + tx(0, 7, "R$", 17), calendario: r(-38, -34, 76, 74, W, 8, borda) + pa("M-38 -12V-26Q-38 -34 -30 -34H30Q38 -34 38 -26V-12Z", VM, borda) + li("M-20 -42V-28M20 -42V-28", TI, 5) + [-20, 0, 20].map(x => [4, 22].map(y => r(x - 5, y - 5, 10, 10, "#aeb4d3", 2)).join("")).join(""),
  onibus: r(-54, -34, 108, 58, AM, 12, borda) + [-42, -12, 18].map(x => r(x, -24, 24, 22, "#dff2fd", 4, borda)).join("") + ci(-28, 26, 11, TI) + ci(28, 26, 11, TI) + ci(-28, 26, 4, W) + ci(28, 26, 4, W),
  livro: pa("M0 -26Q-22 -40 -50 -30V30Q-22 20 0 34Q22 20 50 30V-30Q22 -40 0 -26Z", W, borda) + li("M0 -26V34M-38 -14Q-24 -18 -12 -12M-38 2Q-24 -2 -12 4M38 -14Q24 -18 12 -12M38 2Q24 -2 12 4", TI, 3),
  porta: r(-30, -44, 60, 88, CO, 4, borda) + r(-20, -34, 40, 28, W, 3, borda) + ci(18, 10, 5, AM, borda), muro: [0, 1, 2, 3].map(k => (k % 2 ? [[-50, 24], [-26, 48], [22, 28]] : [[-50, 48], [-2, 52]]).map(([x, w]) => r(x, -40 + k * 20, w, 20, CO, 1, borda)).join("")).join(""),
  servidor: [0, 1, 2].map(k => r(-38, -42 + k * 28, 76, 26, "#4a5290", 5, borda) + ci(24, -29 + k * 28, 5, k === 1 ? AM : VE) + li(`M-26 ${-29 + k * 28}H6`, W, 4)).join(""), pacote: r(-34, -28, 68, 60, AM, 5, borda) + r(-9, -28, 18, 60, "#fff8", 0) + li("M-34 -8H34", TI, 3),
  camera: r(-46, -22, 66, 38, W, 8, borda) + r(20, -14, 16, 22, TI, 4) + li("M-14 16V34H-36", TI, 6) + ci(-30, -4, 5, VM), robo: r(-30, -22, 60, 50, CZ, 12, borda) + ci(-12, 0, 6, AZ) + ci(12, 0, 6, AZ) + li("M-12 16H12M0 -22V-36", TI, 4) + ci(0, -40, 6, VM, borda),
  aluna2: aluna2(0, -8, .72), betoPadeiro: betoPadeiro(0, -8, .72),
  impressora: r(-26, -42, 52, 26, W, 3, borda) + r(-46, -20, 92, 42, CZ, 8, borda) + r(-28, 8, 56, 34, W, 3, borda) + li("M-16 20H16M-16 30H6", "#aeb4d3", 4) + ci(34, -8, 4, VE),
  fones: li("M-36 8V-4Q-36 -40 0 -40Q36 -40 36 -4V8", TI, 7) + r(-46, 0, 20, 36, VM, 8, borda) + r(26, 0, 20, 36, VM, 8, borda),
  casa: r(-34, -8, 68, 46, W, 2, borda) + pa("M-46 -6L0 -44L46 -6Z", CO, borda) + r(-9, 10, 18, 28, AM, 2, borda),
  escola: r(-52, -10, 104, 48, AM, 3, borda) + pa("M-22 -10L0 -30L22 -10Z", CO, borda) + li("M0 -30V-46", TI, 3) + pa("M0 -46H18L12 -40L18 -34H0Z", VM) + r(-9, 12, 18, 26, W, 2, borda) + [-40, -22, 22, 40].map(x => r(x - 6, 2, 12, 14, "#dff2fd", 2, borda)).join(""),
  hospital: r(-40, -40, 80, 78, W, 4, borda) + li("M0 -30V-8M-11 -19H11", VM, 8) + r(-9, 14, 18, 24, "#dff2fd", 2, borda) + [-26, 26].map(x => r(x - 6, 2, 12, 14, "#dff2fd", 2, borda)).join(""),
  balanca: li("M0 -38V34M-24 36H24M-42 -26H42", TI, 5) + li("M-42 -26L-56 6M-42 -26L-28 6M42 -26L28 6M42 -26L56 6", TI, 3) + pa("M-60 6H-24Q-28 22 -42 22Q-56 22 -60 6ZM24 6H60Q56 22 42 22Q28 22 24 6Z", AM, borda),
  lixeira: pa("M-26 -20H26L20 40H-20Z", CZ, borda) + r(-34, -32, 68, 13, CZ, 4, borda) + li("M-8 -8L-6 28M8 -8L6 28", TI, 4), megafone: pa("M-34 -12H-8L30 -36V36L-8 12H-34Z", LI, borda) + li("M-22 12L-16 34M42 -14L52 -20M44 0H56M42 14L52 20", TI, 5),
  tela: tela(-50, -36, 100, 72, li("M-32 4H32M-32 18H12", "#aeb4d3", 6)), coracao: pa("M0 36C-62 -4 -36 -46 0 -18C36 -46 62 -4 0 36Z", VM, borda)
};
const fig = (nome, x, y, s = 1) => { const [n, selo] = nome.split(/\+(?=ok$|x$)/), w = Math.max(64, n.length * 10.5 + 14); if (n[0] !== "=" && !FIG[n]) throw Error(`figura desconhecida: ${n}. Existem: ${Object.keys(FIG).join(" ")}`);
  return g(`translate(${x} ${y}) scale(${s})`, (n[0] === "=" ? r(-w / 2, -25, w, 50, W, 12, borda) + tx(0, 7, n.slice(1), 19) : FIG[n]) + (selo ? (selo === "ok" ? certo : errado)(n[0] === "=" ? w / 2 - 2 : 36, n[0] === "=" ? -26 : -34, 1.1) : "")); };
const quebra = (t, max) => t.split(" ").reduce((l, p) => { if (l.length && (l[l.length - 1] + " " + p).length <= max) l[l.length - 1] += " " + p; else l.push(p); return l; }, []);
const linhas = (x, y, t, max, f, k) => quebra(t, max).map((l, i) => tx(x, y + i * (f + 4), l, f, "middle", k)).join("");
const MODELOS = {
  /* duas coisas lado a lado */
  compara: (...c) => { const n = Math.max(...c.map(([, , d = ""]) => quebra(d, 20).length)); return svg(360, 196 + n * 20, c.map(([f, nome, d = "", nota = ""], i) => { const x = 92 + i * 176; return "<g>" + lado(6, 184 + n * 20, 8 + i * 176, 168) + fig(f, x, 70) + tx(x, 146, nome, nome.length > 16 ? 15.5 : 17) + linhas(x, 170, d, 20, 15.5, "leve") + mao(x, 166 + n * 20 + 8, nota, i ? "z" : "") + "</g>"; }).join("")); },
  /* nome e explicação, uma fileira por item */
  lista: (...c) => { const h = c.length > 4 ? 64 : 78; return svg(360, c.length * (h + 8) + 4, c.map(([f, nome, d], i) => linha(4 + i * (h + 8), h, fig(f, 66, 4 + i * (h + 8) + h / 2, f[0] === "=" ? Math.min(.86, 100 / (f.length * 10.5 + 4)) : .62), nome, d, 128)).join("")); },
  /* uma coisa leva a outra: 2 ou 3 figuras com seta */
  caminho: (c, nota = "") => { const t = c.length, xs = t === 2 ? [94, 266] : [64, 180, 296], max = t === 2 ? 18 : 13, n = Math.max(...c.map(x => quebra(x[1], max).length)), s = c.map(([f]) => f[0] === "=" ? Math.min(1, (t === 2 ? 108 : 74) / Math.max(64, f.replace(/\+(ok|x)$/, "").length * 10.5 + 4)) : t === 2 ? 1.05 : .74), m = c.map(([f], i) => f[0] === "=" ? Math.max(64, f.replace(/\+(ok|x)$/, "").length * 10.5 + 4) * s[i] / 2 : t === 2 ? 50 : 36);
    return svg(360, 152 + n * 20 + (nota ? 30 : 0), lado(6, 140 + n * 20 + (nota ? 30 : 0)) + c.map(([f, l], i) => "<g>" + fig(f, xs[i], 72, s[i]) + linhas(xs[i], 142, l, max, 15.5) + "</g>" + (i < t - 1 ? seta(`M${xs[i] + m[i] + 9} 72H${xs[i + 1] - m[i + 1] - 12}`, i ? "z" : "") : "")).join("") + mao(180, 146 + n * 20 + 16, nota, "z")); },
  /* antes e depois */
  muda: (a, b) => svg(360, 268, [[a, 6, "antes", ""], [b, 154, "depois", "z"]].map(([[f, nome, d], y, q, k]) => "<g>" + lado(y, 106) + fig(f, 74, y + 54, f[0] === "=" ? Math.min(1, 112 / (f.length * 10.5 + 4)) : .86) + mao(144, y + 30, q, k, "start") + tx(144, y + 58, nome, 18, "start") + tx(144, y + 82, d, 15.5, "start", "leve") + "</g>").join("") + seta("M180 116V148")),
  /* frases com a parte importante marcada: <mark> */
  frases: (...c) => `<div class="fs">${c.map(([f, nota = ""], i) => `<div style="--i:${i * 4}"><p>${f}</p>${nota ? `<span>${nota}</span>` : ""}</div>`).join("")}</div>`
};
/* ---------- 2ª semana: só capas e desenhos que os modelos não fazem ---------- */
const telef = (x, y, s = 1) => g(`translate(${x} ${y}) scale(${s})`, pa("M-30 26L-22 0H22L30 26Z", VM, borda) + ci(0, 13, 9, W, borda) + pa("M-36 -8C-36 -28 36 -28 36 -8V0H20V-9H-20V0H-36Z", VM, borda));
const pct = (x, y, t, c = AM, w = 34) => r(x - w / 2, y - 14, w, 28, c, 6, borda) + tx(x, y + 6, t, 17);
const andar = (x, y, w, n, t, c, h = 36) => r(x, y, w, h, c, 8, borda) + (n ? tx(x + 20, y + h / 2 + 6, n, 18) : "") + tx(n ? x + 36 : x + w / 2, y + h / 2 + 6, t, 16, n ? "start" : "middle");
const ponto = (x, y, t, sob, c = AM) => ci(x, y, 11, c, borda) + tx(x, y - 24, t, 18) + tx(x, y + 36, sob, 15.5, "middle", "leve");
const viagem = { cor: "red", sei: ["comutação de circuitos", "comutação de pacotes", "célula do ATM", "cliente", "servidor", "P2P"],
 capa: svg(360, 300, halo + fio("M84 176C130 90 230 90 276 176", TI, 5) + pct(118, 122, "1", AM) + pct(180, 104, "2", CO) + pct(242, 122, "3", VE) + ana(66, 226) + betoFeliz(294, 226)),
 passos: {
  1: svg(360, 250, lado(6, 238) + [[120, 78], [120, 172], [240, 78], [240, 172]].map(([x, y]) => apaga(centro(x, y, .7, W))).join("") + apaga(no(70, 125, 120, 78) + no(120, 172, 240, 172) + no(240, 172, 296, 125)) + fio("M62 125L120 78H240L298 125", "#222f9c", 8) + centro(120, 78, .7) + centro(240, 78, .7) + telef(50, 128, .85) + telef(310, 128, .85) + tx(50, 176, "Ana", 17) + tx(310, 176, "Beto", 17) + mao(180, 46, "caminho reservado", "z") + mao(180, 222, "ninguém mais usa")),
  2: svg(360, 260, lado(6, 248) + no(62, 125, 120, 72) + no(120, 72, 240, 72) + no(240, 72, 298, 125) + no(62, 125, 120, 178) + no(120, 178, 240, 178) + no(240, 178, 298, 125) + no(120, 72, 240, 178) + centro(120, 72, .7) + centro(240, 72, .7) + centro(120, 178, .7) + centro(240, 178, .7) + pc(46, 122, 1.2) + pc(314, 122, 1.2) + pct(180, 72, "1") + pct(166, 114, "2", CO) + pct(180, 178, "3", VE) + mao(180, 40, "cada um acha o seu caminho", "z") + mao(180, 234, "na chegada, juntam-se")),
  3: svg(360, 170, ana(70, 88) + telef(290, 92, 1.3) + seta("M126 96H232") + mao(180, 78, "só para ela")),
  4: svg(360, 250, "<g>" + lado(6, 114) + tx(26, 36, "pacotes", 18, "start") + r(26, 54, 54, 40, AM, 8, borda) + r(92, 54, 130, 40, CO, 8, borda) + r(234, 54, 84, 40, VE, 8, borda) + mao(336, 36, "tamanhos variados", "", "end") + "</g><g>" + lado(128, 114) + tx(26, 158, "células", 18, "start") + [0, 1, 2, 3].map(i => r(26 + i * 76, 176, 64, 40, LI, 8, borda) + tx(58 + i * 76, 202, "53", 18)).join("") + mao(336, 158, "sempre 53 bytes", "z", "end") + "</g>"),
  5: svg(360, 210, lado(6, 198) + fone(72, 88, 1.2, "") + tx(72, 176, "cliente", 18) + banco(288, 84, 1.15) + tx(288, 176, "servidor", 18) + seta("M118 70H236") + mao(180, 52, "quero a página") + seta("M236 112H118", "z") + mao(178, 138, "aqui está", "z")),
  6: svg(360, 170, betoFeliz(60, 86) + fone(140, 88, 1.05, "") + seta("M182 88H232") + tela(240, 40, 108, 84, bolo(294, 100, .5))),
  7: svg(360, 260, lado(6, 248) + pc(70, 74, 1.6) + pc(290, 74, 1.6) + pc(180, 178, 1.6) + seta("M118 62H242") + seta("M242 86H118", "z") + seta("M84 120L136 166") + seta("M150 146L104 106", "z") + seta("M276 120L224 166", "z") + seta("M210 146L256 106") + mao(180, 240, "todos pedem e todos entregam", "z")),
  8: svg(360, 170, caio(62, 90, .9) + betoFeliz(180, 90, .9) + aluna1(298, 90, .9) + seta("M106 74H136") + seta("M136 104H106", "z") + seta("M224 74H254") + seta("M254 104H224", "z"))
 } };
const umlogin = { cor: "seg", sei: ["login único, o SSO", "provedor de identidade", "provedor de serviço", "SAML e XML", "JWT e JSON", "logout global"],
 capa: svg(360, 300, halo + g("translate(180 150) scale(1.9)", FIG.chave) + [["vendas", 76, 60], ["estoque", 180, 34], ["e-mail", 284, 60]].map(([t, x, y]) => cartao(x - 46, y, 92, 42, t, "", W, 17)).join("") + ana(66, 226)),
 passos: {
  1: svg(360, 270, lado(6, 258) + ana(64, 118, .95) + tx(64, 210, "uma senha", 17) + seta("M112 118H148") + cad(180, 112, 1.3) + [["vendas", 52], ["estoque", 118], ["e-mail", 184]].map(([t, y]) => seta(`M212 118L236 ${y}`, "z") + cartao(246, y - 22, 92, 44, t, "", W, 17)).join("") + mao(180, 242, "digitou só uma vez", "z")),
  3: svg(360, 180, ana(52, 92, .9) + seta("M92 80H118") + tela(124, 36, 112, 92, tx(180, 84, "Entrar", 17) + r(138, 94, 84, 24, LI, 6) + tx(180, 113, "••••", 17)) + seta("M242 80H266", "z") + cartao(274, 56, 74, 46, "estoque", "", W, 16)),
  4: svg(360, 250, lado(6, 238) + cad(56, 100, 1.3) + tx(56, 168, "confere", 17) + seta("M90 102H114") + doc(180, 100, "", 1.05) + `<text x="180" y="84" font-size="15.500" text-anchor="middle" style="font-family:Consolas,monospace">&lt;nome&gt;</text>` + seta("M236 102H258", "z") + cartao(266, 78, 74, 48, "estoque", "", W, 16) + tx(303, 168, "confia", 17) + tx(180, 204, "asserção", 18) + mao(180, 230, "o provedor afirma: é a Ana", "z")),
  6: svg(360, 160, cad(60, 74, 1.3) + seta("M98 78H128") + doc(186, 78, "?", .85, 0, 40) + seta("M236 78H264") + cartao(268, 54, 82, 48, "estoque", "", W, 17)),
  8: svg(360, 176, pc(120, 74, 2.3) + ["vendas", "estoque", "e-mail"].map((t, i) => cartao(208, 14 + i * 50, 92, 40, t, "", W, 16) + certo(300, 18 + i * 50, .8)).join(""))
 } };
const camadas = { cor: "red", sei: ["as 7 camadas do OSI", "hub na 1", "switch na 2", "roteador na 3", "TCP e UDP na 4", "as 4 do TCP/IP"],
 capa: svg(360, 300, halo + [["7", CO], ["6", CO], ["5", CO], ["4", AM], ["3", VE], ["2", VE], ["1", VE]].map(([n, c], i) => r(130, 32 + i * 34, 100, 30, c, 7, borda) + tx(180, 54 + i * 34, n, 18)).join("") + ana(58, 226) + caio(302, 226)),
 passos: {
  1: svg(360, 300, lado(6, 288) + tx(76, 38, "Ana", 18) + tx(284, 38, "Beto", 18) + [["programa", CO], ["endereço", AM], ["cabo", VE]].map(([t, c], i) => andar(20, 56 + i * 58, 112, "", t, c, 44) + andar(228, 56 + i * 58, 112, "", t, c, 44)).join("") + seta("M150 74V190") + seta("M210 190V74", "z") + li("M76 216V244H284V222", TI, 5) + mao(118, 270, "desce") + mao(244, 270, "sobe", "z")),
  2: svg(360, 372, lado(4, 364) + [["7", "aplicação", "atende o programa", CO], ["6", "apresentação", "formato, criptografia", CO], ["5", "sessão", "controla a conversa", CO], ["4", "transporte", "programa a programa", AM], ["3", "rede", "caminho, pelo IP", VE], ["2", "enlace", "rede local, pelo MAC", VE], ["1", "física", "sinal no cabo ou no ar", VE]].map(([n, t, d, c], i) => "<g>" + andar(18, 14 + i * 50, 152, n, t, c, 42) + tx(180, 41 + i * 50, d, 15.5, "start", "leve") + "</g>").join("")),
  3: svg(360, 160, pc(70, 74, 1.7) + pc(290, 74, 1.7) + li("M118 96H242", TI, 8) + li("M150 74l10 -16l10 26l10 -30l10 26l10 -10", VM, 4)),
  5: svg(360, 170, rot(196, 86, 1.05, "?") + cartao(10, 62, 88, 44, "IP 203...", "", W, 16) + seta("M104 86H132") + seta("M250 74L286 48", "z") + nuvem(306, 50, "", .7) + seta("M250 96L286 122", "z") + loja(312, 126, .8)),
  6: svg(360, 372, lado(4, 364, 6, 168) + lado(4, 364, 186, 168) + tx(90, 32, "OSI", 19) + tx(270, 32, "TCP/IP", 19) + [["7", "aplicação", CO], ["6", "apresentação", CO], ["5", "sessão", CO], ["4", "transporte", AM], ["3", "rede", LI], ["2", "enlace", VE], ["1", "física", VE]].map(([n, t, c], i) => andar(14, 46 + i * 45, 152, n, t, c, 38)).join("") + andar(194, 46, 152, "", "aplicação", CO, 128) + andar(194, 181, 152, "", "transporte", AM, 38) + andar(194, 226, 152, "", "internet", LI, 38) + andar(194, 271, 152, "", "enlace", VE, 83)),
  8: svg(360, 170, tela(30, 26, 176, 116, `<text x="118" y="72" font-size="17" text-anchor="middle" style="font-family:Consolas,monospace">http://</text>` + bolo(118, 112, .7)) + ana(286, 90))
 } };
const fator2 = { cor: "seg", sei: ["MFA e 2FA", "push", "token de hardware", "phishing", "FIDO2 e WebAuthn", "biometria", "modelo biométrico"],
 capa: svg(360, 300, halo + fone(180, 146, 1.7, "") + certo(180, 146, 1.7) + golpista(66, 226) + ana(294, 226)),
 passos: {
  3: svg(360, 170, fone(110, 86, 1.35, "") + r(150, 34, 176, 92, W, 14, borda) + tx(238, 66, "É você entrando?", 17) + r(166, 80, 70, 32, VE, 8, borda) + tx(201, 102, "sim", 17) + r(244, 80, 66, 32, CO, 8, borda) + tx(277, 102, "não", 17)),
  5: svg(360, 170, tela(20, 22, 180, 116, tx(110, 74, "Banco", 21) + r(40, 88, 140, 32, LI, 8) + tx(110, 111, "••••", 20)) + golpista(284, 92)),
  8: svg(360, 170, caio(76, 88) + seta("M128 92H164") + r(176, 30, 116, 112, TI, 16) + r(188, 42, 92, 88, "#d9e0ff", 8) + digital(234, 86, 1.5))
 } };
const conectivos = { cor: "por", sei: ["contraste", "concessão", "causa", "consequência", "conclusão", "finalidade", "condição", "coesão"],
 capa: svg(360, 300, halo + cartao(20, 56, 116, 54, "choveu", "", W, 21) + cartao(224, 56, 116, 54, "abrimos", "", W, 21) + li("M138 83H222", TI, 6) + r(148, 62, 64, 42, VE, 12, borda) + tx(180, 90, "mas", 21) + ana(66, 226) + beto(294, 226)), passos: {} };
const bases = { cor: "dad", sei: ["as dez hipóteses legais", "o sim que vale", "revogar", "legítimo interesse", "a lista dos sensíveis"],
 capa: svg(360, 300, halo + ficha(180, 104, 1, betoFeliz, "Beto") + cad(180, 178, 1.1) + ana(66, 226) + balao(112, 190, 86, "posso?") + betoFeliz(294, 226)),
 passos: {
  2: svg(360, 176, ana(60, 92, .95) + bolo(150, 100, .8) + seta("M206 96H242") + r(256, 54, 84, 76, AM, 4, borda) + pa("M246 56L298 14L350 56Z", CO, borda) + r(286, 88, 24, 42, W, 3, borda)),
  4: svg(360, 176, tela(20, 14, 214, 144, tx(127, 60, "Pão da Ana", 18) + r(34, 76, 186, 66, LI, 8) + tx(127, 104, "Continuou aqui?", 16) + tx(127, 128, "Então aceitou tudo.", 16)) + beto(294, 92)),
  8: svg(360, 176, predio(24, 40, 96, 108, AM) + tx(72, 32, "banco", 18) + seta("M130 96H176") + doc(230, 92, "exame", .9, 0, 20) + ana(318, 98, .8))
 } };
const verbos = { cor: "por", sei: ["pretérito perfeito", "pretérito imperfeito", "mais-que-perfeito", "futuro do pretérito", "indicativo", "subjuntivo", "futuro do subjuntivo"],
 capa: svg(360, 300, halo + li("M34 96H326", TI, 6) + ponto(76, 96, "vendera", "antes") + ponto(180, 96, "vendeu", "ontem", CO) + ponto(284, 96, "venderá", "amanhã", VE) + ana(180, 226)),
 passos: {
  1: svg(360, 290, "<g>" + lado(6, 134) + li("M30 78H330", TI, 5) + ci(130, 78, 13, VM, borda) + tx(130, 46, "vendeu", 20) + tx(296, 106, "hoje", 16) + li("M296 68V88", TI, 5) + mao(130, 122, "um ponto: acabou") + "</g><g>" + lado(148, 134) + li("M30 222H330", TI, 5) + r(66, 208, 150, 28, VE, 14, borda) + tx(141, 190, "vendia", 20) + tx(296, 250, "hoje", 16) + li("M296 212V232", TI, 5) + mao(141, 266, "um trecho: durava", "z") + "</g>"),
  2: svg(360, 210, lado(6, 198) + li("M24 100H336", TI, 5) + ponto(78, 100, "saíra", "tinha saído", VE) + ponto(190, 100, "chegou", "depois", CO) + ponto(298, 100, "hoje", "", W) + tx(78, 52, "1", 17) + tx(190, 52, "2", 17) + mao(180, 182, "do mais antigo para o mais novo", "z"))
 } };

/* aulas em que só a capa é própria: [cor, o que você reconhece, figuras do meio, pessoa da esquerda, pessoa da direita]; os passos usam os modelos */
const capas = {
 pontos: ["por", ["vírgula proibida", "par de vírgulas", "dois-pontos", "travessão", "aposto"], ["=,", "=:", "=—"], "ana", "caio"],
 concorda: ["por", ["núcleo do sujeito", "sujeito depois do verbo", "haver de existir", "fazer de tempo"], ["=o pão", "=os pães"], "ana", "betoFeliz"],
 crase: ["por", ["o par de cada palavra", "a + a = à", "teste do “ao”", "crase proibida", "expressões fixas"], ["=a", "=a", "=à"], "ana", "betoFeliz"],
 pronomes: ["por", ["próclise", "ênclise", "palavras-ímã", "acento", "hífen"], ["=se foi", "=foi-se"], "caio", "ana"],
 leitura: ["por", ["está no texto", "infere-se", "item que aumenta", "causa inventada", "tipos de texto"], ["lupa"], "ana", "caio"],
 reescrita: ["por", ["gramática e sentido", "trocas que servem", "sinônimo", "sentido figurado", "formal e informal"], ["=lendo", "=ao ler"], "ana", "betoFeliz"],
 oficio: ["por", ["clareza", "impessoalidade", "padrão ofício", "vocativo", "Respeitosamente", "Atenciosamente"], ["doc"], "ana", "beto"],
 direitos: ["dad", ["acesso", "correção", "portabilidade", "eliminação", "revisão"], ["doc"], "ana", "beto"],
 papeis: ["dad", ["controlador", "operador", "encarregado", "relatório de impacto"], ["=decide", "=faz", "=atende"], "ana", "caio"],
 incidente: ["dad", ["medidas de segurança", "governança", "risco ou dano relevante", "3 dias úteis"], ["extintor"], "caioTriste", "ana"],
 publico: ["dad", ["finalidade pública", "uso compartilhado", "adequação", "cláusulas-padrão"], ["predio"], "beto", "ana"],
 anpd: ["dad", ["agência", "Conselho Diretor", "CNPD", "sanções", "2% e R$ 50 milhões"], ["escudo"], "ana", "golpista"],
 crianca: ["dad", ["melhor interesse", "acesso provável", "consentimento de um dos pais"], ["grupo"], "ana", "beto"],
 padrao: ["dad", ["proteção por padrão", "perfilamento", "caixa de recompensa", "uso compulsivo"], ["fone"], "caio", "golpista"],
 idade: ["dad", ["aferição", "verificação", "autodeclaração", "sinal de idade", "supervisão parental"], ["digital"], "beto", "ana"],
 jogos: ["dad", ["conta vinculada", "retirada sem ordem judicial", "relatório semestral", "até 10%"], ["voz"], "caioTriste", "ana"],
 marco: ["dad", ["neutralidade", "conexão 1 ano", "aplicação 6 meses", "Ligue 180"], ["wifi"], "beto", "ana"],
 plataformas: ["dad", ["ordem judicial", "notificação", "falha sistêmica", "risco sistêmico"], ["fone"], "golpista", "ana"],
 fabrica: ["seg", ["SDL", "CLASP", "modelagem de ameaças", "OWASP Top 10"], ["escudo"], "caio", "ana"],
 conteiner: ["seg", ["contêiner", "kernel compartilhado", "pod", "kubelet"], ["=app"], "caio", "betoFeliz"],
 pistas: ["seg", ["OSINT", "fonte aberta", "esteganografia", "bit menos significativo"], ["lupa"], "caio", "golpista"],
 prova: ["seg", ["vestígio", "isolar", "hash", "cadeia de custódia"], ["pc"], "caio", "golpista"],
 iso: ["seg", ["SGSI", "27001 exige", "27002 orienta", "declaração de aplicabilidade"], ["doc"], "ana", "caio"],
 controles: ["seg", ["seis funções", "18 controles", "IG1 IG2 IG3", "varredura"], ["agenda"], "ana", "caio"],
 ondas: ["red", ["Ethernet", "CSMA/CD e CSMA/CA", "802.11", "Bluetooth"], ["wifi"], "beto", "ana"],
 endereco: ["red", ["IPv4 32 bits", "IPv6 128 bits", "ARP", "ICMP e ping"], ["env"], "caio", "ana"],
 entrega: ["red", ["TCP confiável", "UDP rápido", "SYN SYN-ACK ACK", "SCTP"], ["carro"], "ana", "beto"],
 cadeado: ["red", ["HTTP 80", "HTTPS 443", "TLS", "chave assimétrica e simétrica"], ["cad"], "ana", "golpista"],
 nomes: ["red", ["DNS", "DHCP", "UDP", "cache"], ["agenda"], "beto", "ana"],
 correio: ["red", ["SMTP envia", "IMAP sincroniza", "POP3 baixa", "FTP 20 e 21", "SSH 22"], ["env"], "ana", "beto"],
 rotas: ["red", ["OSPF dentro", "BGP entre redes", "AS", "Tor em três saltos"], ["roteador"], "beto", "sombra"],
 nuvem: ["red", ["IaaS", "PaaS", "SaaS", "responsabilidade compartilhada"], ["loja"], "ana", "betoPadeiro"],
 nuvem2: ["red", ["pública", "privada", "híbrida", "comunitária", "elasticidade", "blocos e objetos"], ["banco"], "betoPadeiro", "ana"],
 muralha: ["seg", ["firewall", "WAF", "IDS avisa", "IPS bloqueia"], ["escudo"], "betoPadeiro", "golpista"],
 vigia: ["seg", ["assinatura", "heurística", "EDR e XDR", "SIEM e SOAR"], ["lupa"], "caio", "ana"],
 tunel: ["seg", ["NAT", "proxy", "VPN", "IPsec túnel e transporte", "DNSSEC"], ["cad"], "ana", "beto"],
 isca: ["seg", ["SPF", "DKIM", "DMARC", "spear phishing", "whaling", "zero-day"], ["env"], "golpista", "ana"],
 wifiseg: ["seg", ["WEP", "WPA2 com AES", "WPA3 com SAE", "802.1X", "RADIUS"], ["wifi"], "beto", "golpista"],
 enxurrada: ["seg", ["DoS e DDoS", "botnet", "SYN flood", "UDP flood", "disponibilidade"], ["grupo"], "golpista", "caioTriste"],
 disfarce: ["seg", ["sniffer", "traffic shaping", "spoofing", "MAC flooding", "DNS poisoning"], ["sombra"], "golpista", "ana"],
 transborda: ["seg", ["buffer", "pilha", "endereço de retorno", "conferir o tamanho"], ["=copo"], "caioTriste", "golpista"],
 manual: ["seg", ["tática", "técnica", "procedimento", "APT"], ["caderno"], "caio", "golpista"],
 pais: ["seg", ["PNCiber 2023", "E-Ciber 2025", "CNCiber", "4 eixos"], ["escudo"], "ana", "caio"],
 governo: ["seg", ["PNSI 2025", "GSI coordena", "PPSI", "diagnóstico e plano"], ["predio"], "ana", "caio"],
/*capas*/
};
const pronta = ([cor, sei, meio, a, b]) => ({ cor, sei, passos: {}, capa: svg(360, 300, halo + meio.map((f, i) => { const n = meio.length, l = f[0] === "=" ? Math.max(64, f.length * 10.5 + 4) : 90; return fig(f, 180 + (i - (n - 1) / 2) * 112, n === 1 ? 128 : 96 - (i % 2) * 20, Math.min(n === 1 ? 1.7 : 1.1, (n === 1 ? 250 : 106) / l)); }).join("") + GENTE[a](66, 226) + (b ? GENTE[b](294, 226) : "")) });
const GENTE = { jovem, velho, ana, beto, betoFeliz, betoPadeiro, caio, caioTriste, golpista, sombra, aluna1, aluna2 };
/* a situação contada em cenas, antes da pergunta (arquivo/mockup-situacao.html) */
bases.historia = [
 svg(360, 250, r(24, 96, 150, 150, AZ, 26) + li("M10 26H350", TI, 6) + li("M60 26V52M130 26V52", TI, 4) + ci(60, 62, 11, "none", borda) + ci(130, 62, 11, "none", borda) + betoFeliz(98, 156, 1.2) + "<g>" + ci(162, 142, 5, W, borda) + ci(180, 126, 8, W, borda) + `<ellipse cx="264" cy="102" rx="82" ry="54" fill="#fff" ${borda}/>` + bolo(264, 110, .95) + "</g>" + fone(170, 200, .85, "site")),
 svg(360, 262, tela(16, 8, 328, 246, tx(180, 58, "Padaria da Ana", 21) + [80, 180, 280].map((x, k) => bolo(x, 118, .72) + tx(x, 164, ["R$ 60", "R$ 75", "R$ 90"][k], 16)).join("") + r(28, 180, 304, 62, AM, 10, borda) + tx(180, 206, "Se continuar no site, você aceita", 16.5) + tx(180, 229, "que usemos seus dados para tudo.", 16.5))),
 svg(360, 214, [[8, "no site"], [126, "logo depois"], [244, "1 mês depois"]].map(([x, t]) => r(x, 34, 108, 134, W, 14, borda) + mao(x + 54, 22, t)).join("") + r(20, 50, 84, 100, CZ, 8) + bolo(62, 84, .5) + r(20, 112, 84, 38, AM, 7, borda) + tx(62, 137, "aviso", 17) + betoFeliz(180, 82, .72) + bolo(180, 146, .52) + env(298, 92, 1.05) + ci(334, 68, 11, VM, borda) + tx(334, 74, "1", 15) + tx(298, 146, "oferta!", 17) + tx(62, 196, "apareceu", 16) + tx(180, 196, "escolheu o bolo", 15) + tx(298, 196, "propaganda", 16)),
 svg(360, 250, tela(20, 8, 320, 234, tx(180, 62, "Padaria da Ana", 20) + tx(180, 104, "Posso mandar ofertas de bolo", 18) + tx(180, 128, "para o seu e-mail?", 18) + r(44, 156, 128, 54, W, 12, borda) + tx(108, 190, "Quero", 19) + r(188, 156, 128, 54, W, 12, borda) + tx(252, 190, "Não quero", 19)))
];
return { CAPA: c => pronta(["", [], ...c]).capa, ...Object.fromEntries(Object.entries(capas).map(([k, c]) => [k, pronta(c)])), MODELOS, PECAS: { r, ci, li, pa, tx, g, mao, borda, tela, bolo, fone, env, certo, errado, beto, betoFeliz, ana, caio, figura: fig, quebra, pessoas: { ana, beto, betoFeliz, betoPadeiro, caio, caioTriste, golpista, sombra, aluna1, aluna2, jovem, velho }, cor: { TI, W, AM, LI, VE, CO, CZ, AZ, VM, VD, CLARO } }, viagem, umlogin, conectivos, bases, camadas, fator2, verbos, acesso, oauth, injecao, dado, principios, rede, pecas, oracoes, palavras: { cor: "por", sei: ["substantivo", "adjetivo", "artigo", "numeral", "pronome", "verbo", "advérbio", "preposição", "conjunção", "interjeição"],
  capa: svg(360, 300, ci(180, 170, 118, CLARO) + papel(164, 124, -5, 1.15) + etiqueta(290, 112) + ana(72, 226) + beto(300, 226) + bloco(118, 232, 56, "lei") + bloco(182, 232, 72, "nova", VE)),
  passos: {
    1: svg(360, 345, papel(124, 104, -4) + etiqueta(258, 76) + bloco(14, 238, 46, "A", W, "", 1) + bloco(68, 238, 70, "lei", W, "substantivo") + bloco(166, 238, 84, "nova", VE, "adjetivo") + bloco(268, 238, 78, "saiu.", W, "", 1) + seta("M103 232C100 214 104 200 110 186") + mao(50, 210, "dá o nome") + seta("M208 232C222 202 250 164 262 112", "z") + mao(292, 188, "diz como é", "z")),
    2: `<div class="sopc">${svg(360, 190, papel(116, 96, -9, 1, 1) + papel(150, 90, 5, 1, 1) + beto(256, 106, 1.1))}</div>` + frase("As leis <mark>antigas</mark> confundiram Beto."),
    3: svg(360, 352, fila(6, bloco(24, 38, 44, "o", VE, "", 0, 42) + pao(128, 60), "artigo", "o, a, um, uma", "apresenta o nome", 182)
      + fila(122, bloco(20, 154, 58, "dois", VE, "", 0, 42) + pao(134, 156, .82) + pao(142, 192, .82), "numeral", "dois, terceiro, metade", "conta ou ordena", 182)
      + fila(238, bloco(20, 270, 58, "meu", VE, "", 0, 42) + betoFeliz(134, 283, .72) + pao(134, 326, .62), "pronome", "ele, isso, meu, que", "troca ou acompanha", 176)),
    4: svg(360, 345, porta(76, 104) + betoFeliz(76, 104) + r(10, 177, 340, 5, TI, 2) + relogio(222, 72) + folhinha(310, 72) + bloco(10, 238, 66, "Beto", W, "", 1) + bloco(84, 238, 92, "chegou", W, "verbo") + bloco(188, 238, 70, "cedo", VE, "advérbio") + bloco(274, 238, 76, "hoje.", VE, "advérbio") + seta("M223 232V116", "z") + mao(216, 210, "como?", "z", "end") + seta("M311 232V116", "z") + mao(304, 164, "quando?", "z", "end")),
    5: svg(360, 352, "<g>" + painel(6, 164) + loja(82, 50, .9) + tx(82, 110, `a loja ${v("cheia")}`, 18) + seta("M150 56H178") + loja(226, 50, .78) + loja(292, 50, .78) + tx(258, 110, `as lojas ${v("cheias")}`, 18) + mao(180, 150, "mudou junto: adjetivo") + "</g><g>" + painel(182, 164) + ana(82, 226, .62) + tx(82, 294, `ela fala ${z("alto")}`, 18) + seta("M150 232H178", "z") + ana(226, 226, .62) + aluna2(292, 226, .62) + tx(258, 294, `elas falam ${z("alto")}`, 18) + mao(180, 332, "ficou igual: advérbio", "z") + "</g>"),
    6: svg(360, 150, aluna1(132, 76) + aluna2(228, 76)) + frase("As alunas terminaram <mark>rápido</mark>."),
    7: svg(360, 352, fila(6, bloco(18, 38, 44, "lei", W, "", 0, 42, 18) + bloco(68, 38, 38, "de", VE, "", 0, 42, 18) + bloco(112, 38, 74, "dados", W, "", 0, 42, 18), "preposição", "de, em, com, para", "liga palavras")
      + fila(122, bloco(18, 154, 40, "li", W, "", 0, 42, 18) + bloco(64, 154, 32, "e", VE, "", 0, 42, 18) + bloco(102, 154, 84, "entendi", W, "", 0, 42, 18), "conjunção", "e, mas, porque", "liga ideias")
      + fila(238, ana(66, 292, .7) + balao(122, 250, 64, "ufa!"), "interjeição", "ufa! oba!", "mostra emoção")),
    8: svg(360, 352, "<g>" + painel(6, 166) + jovem(76, 58, .72) + mao(130, 52, "aqui dá nome:", "", "start") + mao(130, 78, "substantivo", "", "start") + bloco(56, 114, 36, "O", W, "", 1, 42, 18) + bloco(100, 114, 78, "jovem", VE, "", 0, 42, 18) + bloco(186, 114, 92, "chegou.", W, "", 1, 42, 18) + "</g><g>" + painel(182, 166) + padeiro(76, 236, .72) + mao(130, 228, "aqui diz como é:", "z", "start") + mao(130, 254, "adjetivo", "z", "start") + bloco(20, 290, 36, "O", W, "", 1, 42, 18) + bloco(62, 290, 88, "padeiro", W, "", 0, 42, 18) + bloco(156, 290, 78, "jovem", VE, "", 0, 42, 18) + bloco(240, 290, 92, "chegou.", W, "", 1, 42, 18) + "</g>"),
    9: svg(360, 160, r(70, 60, 220, 14, "#8f5a2c", 4, borda) + r(70, 84, 220, 14, "#8f5a2c", 4, borda) + velho(180, 62) + r(56, 124, 248, 16, "#a86c37", 4, borda) + li("M82 142V158M278 142V158", TI, 6)) + frase("O <mark>velho</mark> sentou no banco.")
  }
} };
})();
