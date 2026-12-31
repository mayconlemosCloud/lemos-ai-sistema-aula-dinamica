/* Histórias animadas que rodam sozinhas. Movimento: GSAP (gsap.min.js, licença gratuita).
   HISTORIAS[id da aula] = { antes: { [passo]: [cenas] }, depois: { [passo da pergunta]: [cenas] } }
   cena = { fala, desenho, move(tl, q) }. Quase sempre vem pronta de ATOS: ATOS.conversa({ fala, fundo, ... }).
   fala = legenda (e voz, se ligada). Uma coisa de cada vez: 1) só a frase, no meio da tela; 2) ela desce e o desenho
   aparece e se move; 3) pausa com tudo parado. O ritmo de todas as histórias está em RITMO (segundos). */
const RITMO = { frase: 1.2, letra: .065, desce: .6, movimento: .75, pausa: 1.8 };   // movimento: 1 = velocidade original
const HISTORIAS = {};
const MOVES = {
  surge: (tl, e, em, o = {}) => tl.from(e, { scale: 0, transformOrigin: "50% 50%", duration: .45, ease: "back.out(1.8)", ...o }, em),
  entra: (tl, e, em, o = {}) => tl.from(e, { x: 80, opacity: 0, duration: .55, ease: "power2.out", ...o }, em),
  balanca: (e, o = {}) => gsap.to(e, { y: -3, duration: .35, yoyo: true, repeat: -1, ease: "sine.inOut", ...o }),
  toca: (tl, dedo, em) => tl.to(dedo, { scale: .84, transformOrigin: "50% 0%", duration: .14, yoyo: true, repeat: 1 }, em),
  espera: (tl, s) => tl.to({}, { duration: s })
};

const ATOS = (() => {
const { r, ci, li, pa, tx, g, mao, borda, tela, bolo, fone, env, certo, errado, pessoas, figura, quebra, cor: C } = CENAS.PECAS, M = MOVES;
const p = (c, x) => `<g class="${c}">${x}</g>`;
let n = 0; const novo = () => "ato" + n++;   // nome único para os recortes
const erro = t => { throw Error(t); };
const linhas = (t, max, lim, onde) => { const l = quebra(String(t), max); if (l.length > lim || l.some(x => x.length > max)) erro(`${onde}: “${t}” não cabe (até ${lim} linhas de ${max} letras)`); return l; };
const curto = (t, max, onde) => String(t).length > max ? erro(`${onde}: “${t}” passa de ${max} letras`) : t;
const gente = (nome, x, y, s) => (pessoas[nome] || erro("pessoa desconhecida: " + nome))(x, y, s);
const dedo = p("dedo", pa("M-9 6a9 9 0 0 1 18 0V34L30 40Q38 44 36 54L30 86H-14L-30 52Q-32 42 -22 42L-9 50Z", "#efb58b", borda));
const balao = (x, y, w, ls, lado) => { const h = ls.length * 22 + 20; return pa(`M${x + 18} ${y}H${x + w - 18}Q${x + w} ${y} ${x + w} ${y + 18}V${y + h - 18}Q${x + w} ${y + h} ${x + w - 18} ${y + h}H${lado + 26}L${lado} ${y + h + 18}L${lado + 4} ${y + h}H${x + 18}Q${x} ${y + h} ${x} ${y + h - 18}V${y + 18}Q${x} ${y} ${x + 18} ${y}Z`, C.W, borda) + ls.map((t, k) => tx(x + w / 2, y + 26 + k * 22, t, 17)).join(""); };

/* lugares */
const predios = [[0, 60], [44, 90], [92, 50], [130, 104], [186, 72], [236, 96], [286, 58], [330, 84]].map(([x, h], k) => r(x, 150 - h, 38, h, k % 2 ? "#8fc9ef" : "#a9d8f5") + [0, 1].map(a => r(x + 9 + a * 13, 160 - h, 7, 9, C.W)).join("")).join("");
const parede = (c, chao, x) => r(8, 6, 344, 240, c, 22) + pa("M8 196H352V224Q352 246 330 246H30Q8 246 8 224Z", chao) + x;
const janela = (x, y, w, h) => r(x, y, w, h, "#dff2fd", 10, borda) + li(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, C.TI, 3);
const LUGAR = {
  nenhum: () => "",
  onibus: () => { const id = novo(); return r(8, 6, 344, 240, C.CLARO, 22) + `<clipPath id="${id}"><rect x="24" y="36" width="312" height="114" rx="14"/></clipPath><g clip-path="url(#${id})">` + r(24, 36, 312, 114, "#dff2fd") + p("rua", predios + g("translate(372 0)", predios)) + "</g>" + r(24, 36, 312, 114, "none", 14, borda) + li("M8 22H352", C.TI, 6) + [70, 110, 290].map(x => p("alca", li(`M${x} 22V46`, C.TI, 4) + ci(x, 56, 10, "none", borda))).join(""); },
  rua: () => r(8, 6, 344, 240, "#dff2fd", 22) + g("translate(8 46) scale(.94 1)", predios) + pa("M8 196H352V224Q352 246 330 246H30Q8 246 8 224Z", "#8d94b8") + li("M36 222H76M116 222H156M196 222H236M276 222H316", C.W, 5),
  padaria: () => parede("#ffe7a8", "#c98a45", li("M30 60H150M210 60H330", C.TI, 6) + [52, 92, 130, 232, 272, 310].map((x, k) => g(`translate(${x} 48) scale(.42)`, k % 2 ? bolo(0, -4) : `<ellipse cx="0" cy="4" rx="38" ry="18" fill="#d9924a" ${borda}/>` + li("M-18 -4L-10 10M-3 -6L5 10M12 -5L20 9", "#ffe2ab", 4))).join("")),
  casa: () => parede("#ffe9df", "#d9a07c", janela(40, 34, 92, 70) + r(238, 36, 74, 54, C.AM, 5, borda) + pa("M244 84L264 58L280 74L290 64L306 84Z", C.VE)),
  escritorio: () => parede("#e6e8f4", "#aeb4d3", janela(36, 32, 110, 72) + li("M214 74H326", C.TI, 6) + [226, 244, 262, 286, 304].map((x, k) => r(x, 36, 15, 36, [C.VM, C.AM, C.AZ, C.VE, C.CO][k], 2, borda)).join("")),
  escola: () => parede("#fff3d1", "#d9a45c", r(56, 28, 248, 84, "#1d6b5c", 8, `stroke="#8a5a2b" stroke-width="7"`) + li("M82 58H170M82 80H138", "#ffffff88", 4)),
  sala: () => parede("#fff3d1", "#d9a45c", ""),
  orgao: () => parede("#e9edff", "#aeb4d3", pa("M64 74L180 22L296 74Z", C.W, borda) + r(72, 74, 216, 14, C.AM, 2, borda) + [92, 140, 208, 256].map(x => r(x, 88, 16, 108, C.W, 2, borda)).join("")),
  servidores: () => parede("#3a4175", "#262b55", [34, 104, 200, 270].map(x => r(x, 30, 56, 160, "#1a1f45", 6, `stroke="#6f78b5" stroke-width="3"`) + [0, 1, 2, 3, 4].map(k => r(x + 8, 42 + k * 28, 40, 18, "#4a5290", 3) + p("luz", ci(x + 40, 51 + k * 28, 3.4, k % 2 ? C.AM : C.VE))).join("")).join(""))
};
const lugar = nome => (LUGAR[nome || "nenhum"] || erro("lugar desconhecido: " + nome))();
const vive = q => { const a = q(".rua"), b = q(".alca"), c = q(".luz"); if (a.length) gsap.to(a, { x: -372, duration: 9, repeat: -1, ease: "none" }); if (b.length) gsap.fromTo(b, { rotation: -7 }, { rotation: 7, transformOrigin: "50% 0%", duration: .8, yoyo: true, repeat: -1, ease: "sine.inOut" }); if (c.length) gsap.to(c, { opacity: .25, duration: .5, stagger: { each: .13, repeat: -1, yoyo: true } }); };
const ato = (o, desenho, move) => { if (!o.fala) erro("cena sem fala"); curto(o.fala.replace(/<[^>]*>/g, ""), 80, "fala"); return { fala: o.fala, desenho: lugar(o.fundo === "escola" && o.suporte === "quadro" ? "sala" : o.fundo) + desenho, move(tl, q) { vive(q); move(tl, q); } }; };

/* miolo do celular */
const visor = (titulo, corpo, frente = "") => { const id = novo(); return r(84, 4, 192, 262, C.TI, 24) + `<clipPath id="${id}"><rect x="93" y="16" width="174" height="250" rx="14"/></clipPath><g clip-path="url(#${id})">` + r(93, 16, 174, 250, C.W) + p("pagina", corpo) + r(93, 16, 174, 34, C.VE) + tx(180, 39, curto(titulo, 19, "título do celular"), 17) + frente + "</g>"; };
const sobe = (tl, q, alvo) => q(alvo);

return {
  /* uma ou duas pessoas falando. diz: [["esq", "texto"], ["dir", "texto"]], um balão por pessoa. muda: { esq: "caioTriste" } troca o rosto no fim */
  conversa(o) {
    const so = !(o.esq && o.dir), lado = { esq: so ? 180 : 84, dir: so ? 180 : 276 }, ds = o.diz || [];
    return ato(o, ["esq", "dir"].filter(l => o[l]).map(l => p(l, gente(o[l], lado[l], 174, 1.12)) + (o.muda?.[l] ? p("m" + l, gente(o.muda[l], lado[l], 174, 1.12)) : "")).join("") +
      ds.map(([l, t], k) => p("diz" + k, so ? balao(62, 14, 236, linhas(t, 25, 2, "balão"), 172) : balao(l === "esq" ? 12 : 180, 14, 168, linhas(t, 18, 2, "balão"), l === "esq" ? 74 : 268))).join(""),
      (tl, q) => { if (o.esq) tl.from(q(".esq"), { x: so ? 0 : -130, y: so ? 110 : 0, duration: .5, ease: "power2.out" }, 0); if (o.dir) tl.from(q(".dir"), { x: so ? 0 : 130, y: so ? 110 : 0, duration: .5, ease: "power2.out" }, 0);
        for (const l in o.muda || {}) tl.set(q(".m" + l), { opacity: 0 }, 0);
        let t = .6; ds.forEach(([, s], k) => { M.surge(tl, q(".diz" + k), t, { transformOrigin: "50% 100%" }); t += 1 + s.length * .045; }); tl.to({}, { duration: Math.max(.1, t - tl.duration()) });
        for (const l in o.muda || {}) tl.set(q("." + l), { opacity: 0 }, t).set(q(".m" + l), { opacity: 1 }, t).from(q(".m" + l), { y: -5, duration: .35, ease: "bounce.out" }, t); });
  },
  /* uma pessoa pensando em algo. ideia: figura ou "=texto" */
  pensa(o) {
    return ato(o, (o.fundo === "onibus" ? r(60, 128, 116, 130, C.AZ, 24) : "") + p("quem", gente(o.quem, 116, 168, 1.16)) + p("b1", ci(172, 136, 5, C.W, borda)) + p("b2", ci(188, 122, 8, C.W, borda)) + p("ideia", `<ellipse cx="262" cy="86" rx="76" ry="52" fill="#fff" ${borda}/>` + figura(o.ideia, 262, 88, o.ideia[0] === "=" ? Math.min(1, 118 / (o.ideia.length * 10.5 + 4)) : .78)),
      (tl, q) => { M.balanca(q(".quem"), o.fundo === "onibus" ? {} : { duration: 1.2 }); M.surge(tl, q(".b1"), .7); M.surge(tl, q(".b2"), .9); M.surge(tl, q(".ideia"), 1.1, { duration: .6 }); M.espera(tl, 1.2); });
  },
  /* celular na mão. Use UM miolo: itens [[figura, texto]] (até 4) | texto "..." | campos [[nome, valor]] (até 3).
     Opcionais: aviso "texto" no pé, botoes ["Sim", "Não"], toque: nº do item ou do botão, ou "aviso" */
  celular(o) {
    let corpo = "", frente = "", alvos = [], y = 58, rola = 0;
    if (o.itens) { corpo = o.itens.map(([f, t], k) => { alvos.push([103, 58 + k * 86, 154, 78]); return p("peca", r(103, 58 + k * 86, 154, 78, C.CZ, 12) + figura(f, 146, 97 + k * 86, f[0] === "=" ? Math.min(.8, 72 / (f.length * 10.5 + 4)) : .62) + linhas(t, 8, 2, "item do celular").map((l, j, a) => tx(218, 103 + k * 86 + (j - (a.length - 1) / 2) * 20, l, 16)).join("")); }).join(""); if (o.itens.length > 4) erro("celular: até 4 itens"); }
    if (o.campos) { corpo = o.campos.map(([a, b], k) => p("peca", tx(105, 72 + k * 56, curto(a, 18, "campo"), 15, "start", "leve") + r(103, 78 + k * 56, 154, 32, C.CZ, 8, borda) + p("valor", tx(113, 100 + k * 56, curto(b, 16, "valor do campo"), 16, "start")))).join(""); y = 62 + o.campos.length * 56; if (o.campos.length > 3) erro("celular: até 3 campos"); }
    if (o.texto) { const l = linhas(o.texto, 18, 5, "texto do celular"); corpo = p("peca", l.map((t, k) => tx(180, 80 + k * 22, t, 17)).join("")); y = 80 + l.length * 22; }
    if (o.botoes) { if (o.itens) erro("celular: botões não combinam com itens"); if (y + o.botoes.length * 48 > 252) erro("celular: não cabem os botões; encurte o texto"); corpo += o.botoes.map((b, k) => { alvos[k] = [105, y + k * 48, 150, 40]; return p("peca", r(105, y + k * 48, 150, 40, C.W, 12, borda) + tx(180, y + 26 + k * 48, curto(b, 15, "botão"), 17)); }).join(""); }
    if (o.aviso) { const l = linhas(o.aviso, 21, 3, "aviso do celular"), h = 16 + l.length * 20; frente = p("aviso", r(97, 252 - h, 166, h, C.AM, 12, borda) + l.map((t, k) => tx(180, 275 - h + k * 20, t, 15)).join("")); }
    const toque = o.toque === "aviso" ? [97, 190, 166, 60] : o.toque != null ? alvos[o.toque] || erro("celular: toque não existe") : null, tem = !!toque;
    if (o.itens && tem && o.toque !== "aviso" && o.toque > 0) rola = 86 * o.toque - 6;
    if (tem && o.toque !== "aviso") corpo += p("sel", r(...toque, o.botoes ? C.VE : "none", 12, `stroke="${C.VD}" stroke-width="4"`) + (o.botoes ? tx(180, toque[1] + 26, o.botoes[o.toque], 17) : "") + certo(toque[0] + toque[2] - 8, toque[1] + 6, .9));
    const ax = tem ? toque[0] + toque[2] * .84 : 0, ay = tem ? toque[1] + toque[3] * .82 - rola : 0;
    return ato(o, p("cel", visor(o.titulo, corpo, frente) + (tem ? p("mao", g(`translate(${ax} ${ay})`, dedo)) : "")),
      (tl, q) => { tl.from(q(".cel"), { y: 250, duration: .6, ease: "power3.out" }, 0); q(".peca").forEach((e, k) => M.surge(tl, e, .6 + k * .3)); q(".valor").forEach((e, k) => tl.from(e, { opacity: 0, duration: .3 }, 1.1 + k * .5));
        let t = tl.duration() + .3; if (o.aviso) { tl.from(q(".aviso"), { y: 110, duration: .6, ease: "back.out(1.3)" }, t); t += 1.2 + o.aviso.length * .04; }
        if (tem) { tl.from(q(".mao"), { x: 140, y: 60, opacity: 0, duration: .55, ease: "power2.out" }, t); t += .7; if (rola) { tl.to(q(".mao"), { y: -50, duration: .6, ease: "power2.inOut" }, t).to(q(".pagina"), { y: -rola, duration: .65, ease: "power2.out" }, t + .05).to(q(".mao"), { y: 0, duration: .35 }, t + .7); t += 1.15; } M.toca(tl, q(".dedo"), t); if (o.toque !== "aviso") tl.from(q(".sel"), { opacity: 0, duration: .15 }, t + .15); }
        M.espera(tl, 1.2); });
  },
  /* tela de computador, papel ou quadro com até 5 linhas. linhas: ["texto", ["texto", "ok"], ["texto", "x"], ["texto", "on"]] */
  lista(o) {
    const s = o.suporte || "tela", ls = o.linhas.map(l => [].concat(l)); if (ls.length > 5) erro("lista: até 5 linhas");
    const base = s === "tela" ? tela(26, 10, 308, 214) + li("M180 226V240M140 241H220", C.TI, 6) : s === "papel" ? r(46, 8, 268, 234, C.W, 6, borda) : s === "quadro" ? r(22, 10, 316, 226, "#1d6b5c", 10, `stroke="#8a5a2b" stroke-width="8"`) : erro("suporte desconhecido: " + s), branco = s === "quadro", xi = s === "papel" ? 62 : 44, max = s === "papel" ? 26 : 30;
    const cor = x => branco ? x.replace(/<text /g, '<text style="fill:#fff" ') : x;
    return ato(o, base + (o.titulo ? cor(tx(180, 52, curto(o.titulo, 26, "título da lista"), 19)) : "") + ls.map(([t, m], k) => { const y = 88 + k * 31; return p("linha", (m === "on" ? r(xi - 8, y - 21, 376 - 2 * xi, 29, C.AM, 7) : "") + (m === "on" ? tx(xi, y, curto(t, max, "linha"), 16.5, "start") : cor(tx(xi, y, curto(t, max, "linha"), 16.5, "start"))) + (m === "ok" || m === "x" ? p("selo", (m === "ok" ? certo : errado)(360 - xi - 8, y - 6, .8)) : "")); }).join(""),
      (tl, q) => { q(".linha").forEach((e, k) => tl.from(e, { x: -20, opacity: 0, duration: .35 }, .3 + k * .65)); const t = tl.duration() + .3; q(".selo").forEach((e, k) => M.surge(tl, e, t + k * .45)); M.espera(tl, 1.2); });
  },
  /* de 1 a 4 figuras com nome embaixo, uma por vez. figs: [[figura ou "=texto", nome]]. Aceita +ok e +x */
  mostra(o) {
    const t = o.figs.length; if (!t || t > 4) erro("mostra: de 1 a 4 figuras"); const w = 344 / t, s = [1.5, 1.2, .9, .72][t - 1], max = [30, 17, 12, 9][t - 1];
    return ato(o, o.figs.map(([f, nome = ""], k) => { const x = 8 + w * (k + .5), l = linhas(nome, max, 2, "nome da figura"); return p("peca", r(x - w / 2 + 6, 44, w - 12, 164, "#ffffffcc", 16) + figura(f, x, 102, f[0] === "=" ? Math.min(s, (w - 22) / (f.replace(/\+(ok|x)$/, "").length * 10.5 + 4)) : s) + l.map((u, j) => tx(x, 180 + j * 19, u, 15.5)).join("")); }).join(""),
      (tl, q) => { q(".peca").forEach((e, k) => M.surge(tl, e, .3 + k * .8)); M.espera(tl, 1.3); });
  },
  /* algo viaja de um lado ao outro. de, meio (opcional) e para: [figura, nome]. coisa: figura ou "=texto".
     vira: o que a coisa vira ao passar pelo meio. barra: true para no meio. volta: o que volta no fim */
  passa(o) {
    const xs = o.meio ? [60, 180, 300] : [74, 286], ps = [o.de, o.meio, o.para].filter(Boolean), s = o.meio ? .82 : 1.05, max = o.meio ? 12 : 16, meio = xs.length === 3 ? 180 : null;
    const co = (c, k) => p(k, figura(c, 0, 0, c[0] === "=" ? Math.min(.85, 104 / (c.length * 10.5 + 4)) : .55)); if (o.barra && !o.meio) erro("passa: barra precisa de meio");
    return ato(o, r(8, 92, 344, 146, "#ffffffe6", 16) + li(`M${xs[0]} 60H${xs[xs.length - 1]}`, "#8d94b8", 4) + ps.map(([f, nome], k) => figura(f, xs[k], 143, f[0] === "=" ? Math.min(s, 100 / (f.length * 10.5 + 4)) : s) + linhas(nome, max, 2, "nome em passa").slice(0, 2).map((u, j) => tx(xs[k], 208 + j * 19, u, 15.5)).join("")).join("") + co(o.coisa, "coisa") + (o.vira ? co(o.vira, "vira") : "") + (o.volta ? co(o.volta, "volta") : "") + (o.barra ? p("pare", errado(180, 28, 1.3)) : ""),
      (tl, q) => { const fimx = xs[xs.length - 1], ini = xs[0]; let t = .5; tl.set(q(".coisa,.vira,.volta"), { x: ini, y: 60 }, 0); if (o.vira) tl.set(q(".vira"), { x: meio ?? 180, opacity: 0 }, 0); if (o.volta) tl.set(q(".volta"), { x: fimx, opacity: 0 }, 0);
        tl.from(q(".coisa"), { opacity: 0, duration: .3 }, t); t += .7;
        if (o.meio || o.vira) { tl.to(q(".coisa"), { x: 180, duration: 1, ease: "power1.inOut" }, t); t += 1.1; if (o.barra) { tl.to(q(".coisa"), { x: 150, duration: .3, ease: "back.out(3)" }, t); M.surge(tl, q(".pare"), t); t = null; } else if (o.vira) { tl.set(q(".coisa"), { opacity: 0 }, t).set(q(".vira"), { opacity: 1 }, t).from(q(".vira"), { scale: .4, transformOrigin: "50% 50%", duration: .35, ease: "back.out(2)" }, t); t += .7; } }
        if (t !== null) { tl.to(q(o.vira ? ".vira" : ".coisa"), { x: fimx, duration: 1, ease: "power1.inOut" }, t); t += 1.3; if (o.volta) { tl.set(q(o.vira ? ".vira" : ".coisa"), { opacity: 0 }, t).set(q(".volta"), { opacity: 1 }, t).to(q(".volta"), { x: ini, duration: 1.2, ease: "power1.inOut" }, t + .2); } }
        M.espera(tl, 1.2); });
  },
  /* passa o tempo. marcos: [["1", "dia depois"], ["30", "dias depois"]] */
  tempo(o) {
    const ms = o.marcos; return ato(o, r(110, 34, 140, 190, C.W, 16, borda) + pa("M110 78V50Q110 34 126 34H234Q250 34 250 50V78Z", C.VM, borda) + li("M146 24V48M214 24V48", C.TI, 7) + ms.map(([a, b]) => p("dia", r(116, 84, 128, 132, C.W) + tx(180, 156, curto(a, 6, "marco"), a.length > 3 ? 38 : 66) + tx(180, 200, curto(b, 14, "marco"), 17))).join(""),
      (tl, q) => { q(".dia").forEach((e, k) => { if (k) tl.from(e, { y: -46, opacity: 0, duration: .32, ease: "power2.in" }, .8 + k * .8); if (k < ms.length - 1) tl.to(e, { y: 30, opacity: 0, duration: .3 }, .8 + (k + 1) * .8); }); M.espera(tl, 1.2); });
  },
  /* uma frase escrita palavra por palavra. *assim* marca. troca: "nova" risca o trecho marcado e escreve outro. suporte: "cartaz", "quadro", "bilhete" ou "mensagem" */
  frase(o) {
    const s = o.suporte || "cartaz", est = { cartaz: "background:#fff;border:3px solid #1a1f45;border-radius:14px", quadro: "background:#1d6b5c;color:#fff;border:8px solid #8a5a2b;border-radius:10px", bilhete: "background:#ffe58f;border-radius:4px;transform:rotate(-1.5deg)", mensagem: "background:#d5f8ee;border:3px solid #1a1f45;border-radius:22px 22px 22px 4px" }[s] || erro("suporte desconhecido: " + s);
    const limpo = o.texto.replace(/\*/g, ""); curto(limpo + (o.troca || ""), 80, "frase"); if (o.troca && !o.texto.includes("*")) erro("frase: troca precisa de um trecho *marcado*");
    let dentro = false; const html = o.texto.split(/(\*)/).map(x => x === "*" ? (dentro = !dentro, dentro ? '<span class="alvo">' : `</span>${o.troca ? `<span class="nova"> ${o.troca}</span>` : ""}`) : x.split(/(\s+)/).map(w => w.trim() ? `<span class="pal">${w}</span>` : w).join("")).join("");
    if (o.nota) curto(o.nota, 36, "nota da frase");
    return ato(o, `<foreignObject x="18" y="${o.nota ? 26 : 40}" width="324" height="${o.nota ? 160 : 170}"><div xmlns="http://www.w3.org/1999/xhtml" class="escrito" style="${est}">${`<p>${html}</p>`}</div></foreignObject>` + (o.nota ? p("nota", mao(180, 222, o.nota, "z")) : ""),
      (tl, q) => { q(".pal").forEach((e, k) => tl.from(e, { opacity: 0, y: 8, duration: .22 }, .4 + k * .17)); let t = tl.duration() + .4; if (o.texto.includes("*")) { tl.to(q(".alvo"), { backgroundColor: "#ffcb3d", color: "#1a1f45", duration: .3 }, t); t += .8; } if (o.troca) { tl.to(q(".alvo"), { textDecoration: "line-through", opacity: .45, duration: .3 }, t).from(q(".nova"), { opacity: 0, duration: .35 }, t + .4); t += .9; } if (o.nota) M.surge(tl, q(".nota"), t); M.espera(tl, 1.4); });
  }
};
})();

let VOZ = false;
function historia(palco, cenas, aoFim) {
  palco.innerHTML = `<svg class="filme" viewBox="0 0 360 250" role="img" aria-label="História animada">${cenas.map(c => `<g class="ato">${c.desenho}</g>`).join("")}</svg><p class="fala" aria-live="polite"></p>
  <div class="ctrl"><button data-c="pausa"></button><button data-c="inicio">↺ Ver de novo</button><button data-c="voz" hidden></button><i>${cenas.map(() => "<s><b></b></s>").join("")}</i></div>`;
  const atos = [...palco.querySelectorAll(".ato")], fala = palco.querySelector(".fala"), bs = Object.fromEntries([...palco.querySelectorAll("[data-c]")].map(b => [b.dataset.c, b])), trilho = [...palco.querySelectorAll(".ctrl b")];
  let i = -1, ctx, tl, falando = null, parado = false, vez = 0;
  /* só voz que já está no computador: o texto não sai daqui */
  const acha = () => (window.speechSynthesis?.getVoices() || []).find(v => /^pt.BR/i.test(v.lang) && v.localService);
  const rotulo = () => { bs.pausa.textContent = parado ? "▶ Continuar" : "❚❚ Pausar"; bs.voz.textContent = VOZ ? "Desligar a voz" : "Ouvir a história"; bs.voz.hidden = !acha(); };
  const cala = () => { falando = null; window.speechSynthesis?.cancel(); };
  function cena(k) {
    cala(); ctx?.revert(); i = k; const c = cenas[k], ato = atos[k], minha = ++vez;
    atos.forEach((a, j) => a.style.display = j === k ? "" : "none"); fala.innerHTML = c.fala; trilho.forEach((b, j) => b.style.transform = `scaleX(${j < k ? 1 : 0})`);
    ctx = gsap.context(() => {
      tl = gsap.timeline({ paused: parado, onComplete: () => { const segue = () => { if (minha !== vez) return; if (k + 1 < cenas.length) cena(k + 1); else { parado = true; bs.pausa.hidden = true; aoFim?.(); } }; if (falando) falando.aoFim = segue; else segue(); } });
      const filme = palco.querySelector(".filme").getBoundingClientRect(), f = fala.getBoundingClientRect(), le = RITMO.frase + fala.textContent.length * RITMO.letra;
      const mov = gsap.timeline(); c.move(mov, s => [...ato.querySelectorAll(s)]); mov.timeScale(RITMO.movimento);
      tl.from(fala, { opacity: 0, duration: .3 }, 0).fromTo(fala, { y: filme.top + filme.height / 2 - f.top - f.height / 2 }, { y: 0, duration: RITMO.desce, ease: "power2.inOut" }, le);
      tl.fromTo(ato, { opacity: 0 }, { opacity: 1, duration: .4 }, le + RITMO.desce * .6).add(mov, le + RITMO.desce);
      const dura = tl.duration() + RITMO.pausa;
      tl.to(trilho[k], { scaleX: 1, duration: dura, ease: "none" }, 0);
    }, ato);
    if (VOZ && !parado) { const u = new SpeechSynthesisUtterance(fala.textContent), f = { aoFim: null }; u.voice = acha(); u.lang = "pt-BR"; falando = f; u.onend = u.onerror = () => { if (falando === f) { falando = null; f.aoFim?.(); } }; speechSynthesis.speak(u); }
    rotulo();
  }
  const pausar = p => { parado = p; gsap.globalTimeline.paused(p); tl.paused(p); if (falando) p ? speechSynthesis.pause() : speechSynthesis.resume(); rotulo(); };
  let relogio; const comeca = () => { clearTimeout(relogio); gsap.globalTimeline.paused(false); parado = false; bs.pausa.hidden = false; cena(0); };
  const denovo = () => { if (api.aoRecomecar) api.aoRecomecar(); else comeca(); };
  bs.pausa.onclick = () => pausar(!parado); bs.inicio.onclick = denovo;
  bs.voz.onclick = () => { VOZ = !VOZ; if (VOZ) denovo(); else { const f = falando; cala(); f?.aoFim?.(); rotulo(); } };
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = rotulo;
  const api = { comeca, pausar, cena, fim: () => { clearTimeout(relogio); cala(); vez++; ctx?.revert(); ctx = null; i = -1; gsap.globalTimeline.paused(false); },
    ate: (k, t) => { cena(k); cala(); tl.pause(t, false); gsap.globalTimeline.paused(true); }, get tempo() { return tl.duration(); }, get cenas() { return cenas.length; },
    /* há um texto para ler ao lado: o desenho fica parado e só toca depois do tempo de leitura */
    depoisDeLer: texto => { api.congela(); relogio = setTimeout(comeca, 1000 * (RITMO.frase + texto.length * RITMO.letra)); },
    congela: () => { cena(cenas.length - 1); cala(); vez++; tl.pause(tl.duration() * .999, false); trilho.forEach(b => b.style.transform = "scaleX(1)"); bs.pausa.hidden = true; } };
  return api;
}
