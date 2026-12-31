import type { CoverSpec } from "../covers";
import { pronta } from "../covers";
import { apaga, fila, frase, halo, item, lado, painel, ponto, v, z } from "../layouts";
import { cartao } from "../objects";
import { AM, CLARO, CO, LI, TI, VE, VM, W } from "../palette";
import { aluna1, aluna2, ana, beto, betoFeliz, jovem, padeiro, velho } from "../people";
import { balao, bloco, borda, ci, li, mao, r, seta, svg, tx } from "../shapes";
import { etiqueta, folhinha, loja, pao, papel, porta, relogio } from "../things";
import type { Scene } from "../../types";

/* Desenhos grandes. SCENES[id da aula] = { cor, capa, sei, passos: {nº do passo: desenho}, figs, jeitos } */
/* aulas em que só a capa é própria: [cor, o que você reconhece, figuras do meio, pessoa da esquerda, pessoa da direita] */
const covers: Record<string, CoverSpec> = {
  pontos: [
    "por",
    ["vírgula proibida", "par de vírgulas", "dois-pontos", "travessão", "aposto"],
    ["=,", "=:", "=—"],
    "ana",
    "caio",
  ],
  concorda: [
    "por",
    ["núcleo do sujeito", "sujeito depois do verbo", "haver de existir", "fazer de tempo"],
    ["=o pão", "=os pães"],
    "ana",
    "betoFeliz",
  ],
  crase: [
    "por",
    ["o par de cada palavra", "a + a = à", "teste do “ao”", "crase proibida", "expressões fixas"],
    ["=a", "=a", "=à"],
    "ana",
    "betoFeliz",
  ],
  pronomes: [
    "por",
    ["próclise", "ênclise", "palavras-ímã", "acento", "hífen"],
    ["=se foi", "=foi-se"],
    "caio",
    "ana",
  ],
  leitura: [
    "por",
    ["está no texto", "infere-se", "item que aumenta", "causa inventada", "tipos de texto"],
    ["lupa"],
    "ana",
    "caio",
  ],
  reescrita: [
    "por",
    ["gramática e sentido", "trocas que servem", "sinônimo", "sentido figurado", "formal e informal"],
    ["=lendo", "=ao ler"],
    "ana",
    "betoFeliz",
  ],
  oficio: [
    "por",
    ["clareza", "impessoalidade", "padrão ofício", "vocativo", "Respeitosamente", "Atenciosamente"],
    ["doc"],
    "ana",
    "beto",
  ],
};
export const scenes: Record<string, Scene> = {
  ...Object.fromEntries(Object.entries(covers).map(([k, c]) => [k, pronta(c)])),
  oracoes: {
    cor: "por",
    sei: [
      "período simples e composto",
      "coordenadas",
      "substantiva",
      "adjetiva",
      "adverbial",
      "restritiva e explicativa",
    ],
    capa: svg(
      360,
      300,
      halo +
        ana(76, 118) +
        betoFeliz(284, 118) +
        loja(180, 118, 1.35) +
        li("M20 192H340", TI, 5) +
        li("M60 247H300", TI, 7) +
        bloco(28, 222, 112, "abriu", VE) +
        bloco(158, 222, 44, "e", W) +
        bloco(220, 222, 112, "vendeu", LI),
    ),
    passos: {
      1: svg(
        360,
        345,
        lado(6, 262, 8, 156) +
          lado(6, 262, 196, 156) +
          loja(86, 62) +
          ana(86, 128, 0.62) +
          tx(86, 200, `Ana ${v("abriu")}`, 18) +
          tx(86, 222, "a loja", 18) +
          tx(86, 254, "oração 1", 16, "middle", "leve") +
          bloco(160, 104, 40, "e", W) +
          ana(274, 84, 0.95) +
          pao(274, 148, 0.95) +
          tx(274, 200, v("vendeu"), 18) +
          tx(274, 222, "pão", 18) +
          tx(274, 254, "oração 2", 16, "middle", "leve") +
          mao(180, 302, "dois verbos, duas orações") +
          mao(180, 330, "juntas: período composto", "z"),
      ),
      2:
        svg(360, 130, loja(100, 58, 1.2) + ana(196, 62, 0.75) + relogio(284, 60)) +
        frase("Ana abriu a loja, mas Beto faltou e Caio atrasou."),
      3: svg(
        360,
        352,
        [
          ["e, nem", "soma", VE, "+"],
          ["mas, porém", "contraste", CO, "×"],
          ["ou... ou", "escolha", LI, "?"],
          ["portanto, logo", "conclusão", AM, "="],
          ["pois, porque", "explicação", W, "!"],
        ]
          .map(
            ([a, b, k, s], i) =>
              "<g>" +
              lado(4 + i * 69, 64) +
              bloco(20, 14 + i * 69, 146, a, k, "", 0, 40, 18) +
              seta(`M176 ${35 + i * 69}H198`, "z") +
              tx(210, 41 + i * 69, b, 18, "start") +
              ci(326, 35 + i * 69, 15, TI) +
              `<text x="326" y="${42 + i * 69}" font-size="20" text-anchor="middle" style="fill:#fff">${s}</text></g>`,
          )
          .join(""),
      ),
      4:
        svg(
          360,
          140,
          aluna1(130, 66, 0.95) +
            papel(228, 70, 6, 0.8).replace("LEI", "PROVA").replace('font-size="24"', 'font-size="18"'),
        ) + frase("Estudei muito, <mark>portanto</mark> estou pronto."),
      5: svg(
        360,
        345,
        ana(66, 62, 0.85) +
          bloco(126, 34, 200, "Ana disse", AM) +
          tx(226, 112, "principal", 16, "middle", "leve") +
          li("M160 92V178M300 92V178", TI, 4) +
          mao(230, 146, "disse o quê?") +
          seta("M230 154V176") +
          bloco(112, 184, 232, "que a loja abriu", LI) +
          tx(228, 264, "subordinada", 16, "middle", "leve") +
          loja(56, 214, 0.95) +
          mao(180, 314, "sozinha, ela não se sustenta", "z"),
      ),
      6: svg(
        360,
        352,
        item(6, bloco(40, 34, 96, "isso", VE), "substantiva", `Disse ${v("que abriu")}`, "disse isso") +
          item(
            122,
            bloco(40, 150, 96, "a qual", LI),
            "adjetiva",
            `A loja ${v("que abriu")} lotou`,
            "a loja a qual abriu",
          ) +
          item(
            238,
            bloco(34, 266, 108, "quando", CO),
            "adverbial",
            `${v("Quando abriu")}, lotou`,
            "quando? se? por quê?",
            164,
          ),
      ),
      7:
        svg(360, 130, jovem(110, 58, 0.95) + balao(178, 28, 136, "que difícil!")) +
        frase("O aluno disse <mark>que a prova foi difícil</mark>."),
      8: svg(
        360,
        345,
        (
          [
            [6, "Os padeiros que madrugam vendem mais", 3, "só alguns: restritiva", ""],
            [178, "Os padeiros, que madrugam, vendem mais", 6, "todos: explicativa", "z"],
          ] as const
        )
          .map(
            ([y, t, n, m, k]) =>
              "<g>" +
              lado(y, 162) +
              tx(180, y + 32, t, 16.5) +
              [0, 1, 2, 3, 4, 5]
                .map(i => {
                  const p = padeiro(46 + i * 54, y + 78, 0.5);
                  return i < n ? p : apaga(p);
                })
                .join("") +
              mao(180, y + 146, m, k) +
              "</g>",
          )
          .join(""),
      ),
    },
  },
  conectivos: {
    cor: "por",
    sei: ["contraste", "concessão", "causa", "consequência", "conclusão", "finalidade", "condição", "coesão"],
    capa: svg(
      360,
      300,
      halo +
        cartao(20, 56, 116, 54, "choveu", "", W, 21) +
        cartao(224, 56, 116, 54, "abrimos", "", W, 21) +
        li("M138 83H222", TI, 6) +
        r(148, 62, 64, 42, VE, 12, borda) +
        tx(180, 90, "mas", 21) +
        ana(66, 226) +
        beto(294, 226),
    ),
    passos: {},
  },
  verbos: {
    cor: "por",
    sei: [
      "pretérito perfeito",
      "pretérito imperfeito",
      "mais-que-perfeito",
      "futuro do pretérito",
      "indicativo",
      "subjuntivo",
      "futuro do subjuntivo",
    ],
    capa: svg(
      360,
      300,
      halo +
        li("M34 96H326", TI, 6) +
        ponto(76, 96, "vendera", "antes") +
        ponto(180, 96, "vendeu", "ontem", CO) +
        ponto(284, 96, "venderá", "amanhã", VE) +
        ana(180, 226),
    ),
    passos: {
      1: svg(
        360,
        290,
        "<g>" +
          lado(6, 134) +
          li("M30 78H330", TI, 5) +
          ci(130, 78, 13, VM, borda) +
          tx(130, 46, "vendeu", 20) +
          tx(296, 106, "hoje", 16) +
          li("M296 68V88", TI, 5) +
          mao(130, 122, "um ponto: acabou") +
          "</g><g>" +
          lado(148, 134) +
          li("M30 222H330", TI, 5) +
          r(66, 208, 150, 28, VE, 14, borda) +
          tx(141, 190, "vendia", 20) +
          tx(296, 250, "hoje", 16) +
          li("M296 212V232", TI, 5) +
          mao(141, 266, "um trecho: durava", "z") +
          "</g>",
      ),
      2: svg(
        360,
        210,
        lado(6, 198) +
          li("M24 100H336", TI, 5) +
          ponto(78, 100, "saíra", "tinha saído", VE) +
          ponto(190, 100, "chegou", "depois", CO) +
          ponto(298, 100, "hoje", "", W) +
          tx(78, 52, "1", 17) +
          tx(190, 52, "2", 17) +
          mao(180, 182, "do mais antigo para o mais novo", "z"),
      ),
    },
  },
  palavras: {
    cor: "por",
    sei: [
      "substantivo",
      "adjetivo",
      "artigo",
      "numeral",
      "pronome",
      "verbo",
      "advérbio",
      "preposição",
      "conjunção",
      "interjeição",
    ],
    capa: svg(
      360,
      300,
      ci(180, 170, 118, CLARO) +
        papel(164, 124, -5, 1.15) +
        etiqueta(290, 112) +
        ana(72, 226) +
        beto(300, 226) +
        bloco(118, 232, 56, "lei") +
        bloco(182, 232, 72, "nova", VE),
    ),
    passos: {
      1: svg(
        360,
        345,
        papel(124, 104, -4) +
          etiqueta(258, 76) +
          bloco(14, 238, 46, "A", W, "", 1) +
          bloco(68, 238, 70, "lei", W, "substantivo") +
          bloco(166, 238, 84, "nova", VE, "adjetivo") +
          bloco(268, 238, 78, "saiu.", W, "", 1) +
          seta("M103 232C100 214 104 200 110 186") +
          mao(50, 210, "dá o nome") +
          seta("M208 232C222 202 250 164 262 112", "z") +
          mao(292, 188, "diz como é", "z"),
      ),
      2:
        `<div class="sopc">${svg(360, 190, papel(116, 96, -9, 1, 1) + papel(150, 90, 5, 1, 1) + beto(256, 106, 1.1))}</div>` +
        frase("As leis <mark>antigas</mark> confundiram Beto."),
      3: svg(
        360,
        352,
        fila(
          6,
          bloco(24, 38, 44, "o", VE, "", 0, 42) + pao(128, 60),
          "artigo",
          "o, a, um, uma",
          "apresenta o nome",
          182,
        ) +
          fila(
            122,
            bloco(20, 154, 58, "dois", VE, "", 0, 42) + pao(134, 156, 0.82) + pao(142, 192, 0.82),
            "numeral",
            "dois, terceiro, metade",
            "conta ou ordena",
            182,
          ) +
          fila(
            238,
            bloco(20, 270, 58, "meu", VE, "", 0, 42) + betoFeliz(134, 283, 0.72) + pao(134, 326, 0.62),
            "pronome",
            "ele, isso, meu, que",
            "troca ou acompanha",
            176,
          ),
      ),
      4: svg(
        360,
        345,
        porta(76, 104) +
          betoFeliz(76, 104) +
          r(10, 177, 340, 5, TI, 2) +
          relogio(222, 72) +
          folhinha(310, 72) +
          bloco(10, 238, 66, "Beto", W, "", 1) +
          bloco(84, 238, 92, "chegou", W, "verbo") +
          bloco(188, 238, 70, "cedo", VE, "advérbio") +
          bloco(274, 238, 76, "hoje.", VE, "advérbio") +
          seta("M223 232V116", "z") +
          mao(216, 210, "como?", "z", "end") +
          seta("M311 232V116", "z") +
          mao(304, 164, "quando?", "z", "end"),
      ),
      5: svg(
        360,
        352,
        "<g>" +
          painel(6, 164) +
          loja(82, 50, 0.9) +
          tx(82, 110, `a loja ${v("cheia")}`, 18) +
          seta("M150 56H178") +
          loja(226, 50, 0.78) +
          loja(292, 50, 0.78) +
          tx(258, 110, `as lojas ${v("cheias")}`, 18) +
          mao(180, 150, "mudou junto: adjetivo") +
          "</g><g>" +
          painel(182, 164) +
          ana(82, 226, 0.62) +
          tx(82, 294, `ela fala ${z("alto")}`, 18) +
          seta("M150 232H178", "z") +
          ana(226, 226, 0.62) +
          aluna2(292, 226, 0.62) +
          tx(258, 294, `elas falam ${z("alto")}`, 18) +
          mao(180, 332, "ficou igual: advérbio", "z") +
          "</g>",
      ),
      6: svg(360, 150, aluna1(132, 76) + aluna2(228, 76)) + frase("As alunas terminaram <mark>rápido</mark>."),
      7: svg(
        360,
        352,
        fila(
          6,
          bloco(18, 38, 44, "lei", W, "", 0, 42, 18) +
            bloco(68, 38, 38, "de", VE, "", 0, 42, 18) +
            bloco(112, 38, 74, "dados", W, "", 0, 42, 18),
          "preposição",
          "de, em, com, para",
          "liga palavras",
        ) +
          fila(
            122,
            bloco(18, 154, 40, "li", W, "", 0, 42, 18) +
              bloco(64, 154, 32, "e", VE, "", 0, 42, 18) +
              bloco(102, 154, 84, "entendi", W, "", 0, 42, 18),
            "conjunção",
            "e, mas, porque",
            "liga ideias",
          ) +
          fila(238, ana(66, 292, 0.7) + balao(122, 250, 64, "ufa!"), "interjeição", "ufa! oba!", "mostra emoção"),
      ),
      8: svg(
        360,
        352,
        "<g>" +
          painel(6, 166) +
          jovem(76, 58, 0.72) +
          mao(130, 52, "aqui dá nome:", "", "start") +
          mao(130, 78, "substantivo", "", "start") +
          bloco(56, 114, 36, "O", W, "", 1, 42, 18) +
          bloco(100, 114, 78, "jovem", VE, "", 0, 42, 18) +
          bloco(186, 114, 92, "chegou.", W, "", 1, 42, 18) +
          "</g><g>" +
          painel(182, 166) +
          padeiro(76, 236, 0.72) +
          mao(130, 228, "aqui diz como é:", "z", "start") +
          mao(130, 254, "adjetivo", "z", "start") +
          bloco(20, 290, 36, "O", W, "", 1, 42, 18) +
          bloco(62, 290, 88, "padeiro", W, "", 0, 42, 18) +
          bloco(156, 290, 78, "jovem", VE, "", 0, 42, 18) +
          bloco(240, 290, 92, "chegou.", W, "", 1, 42, 18) +
          "</g>",
      ),
      9:
        svg(
          360,
          160,
          r(70, 60, 220, 14, "#8f5a2c", 4, borda) +
            r(70, 84, 220, 14, "#8f5a2c", 4, borda) +
            velho(180, 62) +
            r(56, 124, 248, 16, "#a86c37", 4, borda) +
            li("M82 142V158M278 142V158", TI, 6),
        ) + frase("O <mark>velho</mark> sentou no banco."),
    },
  },
};
