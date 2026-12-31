import type { CoverSpec } from "../covers";
import { pronta } from "../covers";
import { halo, item, lado, linha } from "../layouts";
import { predio } from "../network";
import {
  agenda,
  bolo,
  cad,
  caderno,
  cartao,
  certo,
  digital,
  doc,
  env,
  escudo,
  ficha,
  fone,
  lupa,
  preco,
  tela,
} from "../objects";
import { AM, AZ, CO, CZ, LI, TI, VE, VM, W } from "../palette";
import { aluna1, aluna2, ana, beto, betoFeliz, caio, sombra } from "../people";
import { balao, bloco, borda, ci, g, li, mao, pa, r, seta, svg, tx } from "../shapes";
import { fundo, loja } from "../things";
import type { Scene } from "../../types";

/* Desenhos grandes. SCENES[id da aula] = { cor, capa, sei, passos: {nº do passo: desenho}, figs, jeitos } */
/* aulas em que só a capa é própria: [cor, o que você reconhece, figuras do meio, pessoa da esquerda, pessoa da direita] */
const covers: Record<string, CoverSpec> = {
  direitos: ["dad", ["acesso", "correção", "portabilidade", "eliminação", "revisão"], ["doc"], "ana", "beto"],
  papeis: [
    "dad",
    ["controlador", "operador", "encarregado", "relatório de impacto"],
    ["=decide", "=faz", "=atende"],
    "ana",
    "caio",
  ],
  incidente: [
    "dad",
    ["medidas de segurança", "governança", "risco ou dano relevante", "3 dias úteis"],
    ["extintor"],
    "caioTriste",
    "ana",
  ],
  publico: [
    "dad",
    ["finalidade pública", "uso compartilhado", "adequação", "cláusulas-padrão"],
    ["predio"],
    "beto",
    "ana",
  ],
  anpd: [
    "dad",
    ["agência", "Conselho Diretor", "CNPD", "sanções", "2% e R$ 50 milhões"],
    ["escudo"],
    "ana",
    "golpista",
  ],
  crianca: ["dad", ["melhor interesse", "acesso provável", "consentimento de um dos pais"], ["grupo"], "ana", "beto"],
  padrao: [
    "dad",
    ["proteção por padrão", "perfilamento", "caixa de recompensa", "uso compulsivo"],
    ["fone"],
    "caio",
    "golpista",
  ],
  idade: [
    "dad",
    ["aferição", "verificação", "autodeclaração", "sinal de idade", "supervisão parental"],
    ["digital"],
    "beto",
    "ana",
  ],
  jogos: [
    "dad",
    ["conta vinculada", "retirada sem ordem judicial", "relatório semestral", "até 10%"],
    ["voz"],
    "caioTriste",
    "ana",
  ],
  marco: ["dad", ["neutralidade", "conexão 1 ano", "aplicação 6 meses", "Ligue 180"], ["wifi"], "beto", "ana"],
  plataformas: [
    "dad",
    ["ordem judicial", "notificação", "falha sistêmica", "risco sistêmico"],
    ["fone"],
    "golpista",
    "ana",
  ],
};
const bases = {
  cor: "dad" as const,
  sei: ["as dez hipóteses legais", "o sim que vale", "revogar", "legítimo interesse", "a lista dos sensíveis"],
  capa: svg(
    360,
    300,
    halo +
      ficha(180, 104, 1, betoFeliz, "Beto") +
      cad(180, 178, 1.1) +
      ana(66, 226) +
      balao(112, 190, 86, "posso?") +
      betoFeliz(294, 226),
  ),
  passos: {
    2: svg(
      360,
      176,
      ana(60, 92, 0.95) +
        bolo(150, 100, 0.8) +
        seta("M206 96H242") +
        r(256, 54, 84, 76, AM, 4, borda) +
        pa("M246 56L298 14L350 56Z", CO, borda) +
        r(286, 88, 24, 42, W, 3, borda),
    ),
    4: svg(
      360,
      176,
      tela(
        20,
        14,
        214,
        144,
        tx(127, 60, "Pão da Ana", 18) +
          r(34, 76, 186, 66, LI, 8) +
          tx(127, 104, "Continuou aqui?", 16) +
          tx(127, 128, "Então aceitou tudo.", 16),
      ) + beto(294, 92),
    ),
    8: svg(
      360,
      176,
      predio(24, 40, 96, 108, AM) +
        tx(72, 32, "banco", 18) +
        seta("M130 96H176") +
        doc(230, 92, "exame", 0.9, 0, 20) +
        ana(318, 98, 0.8),
    ),
  },
};
/* a situação contada em cenas, antes da pergunta (arquivo/mockup-situacao.html) */
const basesStory = [
  svg(
    360,
    250,
    r(24, 96, 150, 150, AZ, 26) +
      li("M10 26H350", TI, 6) +
      li("M60 26V52M130 26V52", TI, 4) +
      ci(60, 62, 11, "none", borda) +
      ci(130, 62, 11, "none", borda) +
      betoFeliz(98, 156, 1.2) +
      "<g>" +
      ci(162, 142, 5, W, borda) +
      ci(180, 126, 8, W, borda) +
      `<ellipse cx="264" cy="102" rx="82" ry="54" fill="#fff" ${borda}/>` +
      bolo(264, 110, 0.95) +
      "</g>" +
      fone(170, 200, 0.85, "site"),
  ),
  svg(
    360,
    262,
    tela(
      16,
      8,
      328,
      246,
      tx(180, 58, "Padaria da Ana", 21) +
        [80, 180, 280].map((x, k) => bolo(x, 118, 0.72) + tx(x, 164, ["R$ 60", "R$ 75", "R$ 90"][k], 16)).join("") +
        r(28, 180, 304, 62, AM, 10, borda) +
        tx(180, 206, "Se continuar no site, você aceita", 16.5) +
        tx(180, 229, "que usemos seus dados para tudo.", 16.5),
    ),
  ),
  svg(
    360,
    214,
    (
      [
        [8, "no site"],
        [126, "logo depois"],
        [244, "1 mês depois"],
      ] as const
    )
      .map(([x, t]) => r(x, 34, 108, 134, W, 14, borda) + mao(x + 54, 22, t))
      .join("") +
      r(20, 50, 84, 100, CZ, 8) +
      bolo(62, 84, 0.5) +
      r(20, 112, 84, 38, AM, 7, borda) +
      tx(62, 137, "aviso", 17) +
      betoFeliz(180, 82, 0.72) +
      bolo(180, 146, 0.52) +
      env(298, 92, 1.05) +
      ci(334, 68, 11, VM, borda) +
      tx(334, 74, "1", 15) +
      tx(298, 146, "oferta!", 17) +
      tx(62, 196, "apareceu", 16) +
      tx(180, 196, "escolheu o bolo", 15) +
      tx(298, 196, "propaganda", 16),
  ),
  svg(
    360,
    250,
    tela(
      20,
      8,
      320,
      234,
      tx(180, 62, "Padaria da Ana", 20) +
        tx(180, 104, "Posso mandar ofertas de bolo", 18) +
        tx(180, 128, "para o seu e-mail?", 18) +
        r(44, 156, 128, 54, W, 12, borda) +
        tx(108, 190, "Quero", 19) +
        r(188, 156, 128, 54, W, 12, borda) +
        tx(252, 190, "Não quero", 19),
    ),
  ),
];
export const scenes: Record<string, Scene> = {
  ...Object.fromEntries(Object.entries(covers).map(([k, c]) => [k, pronta(c)])),
  dado: {
    cor: "dad",
    sei: [
      "direito fundamental",
      "dado pessoal",
      "dado sensível",
      "anonimizado",
      "pseudonimizado",
      "quando a LGPD não vale",
    ],
    capa: svg(
      360,
      300,
      halo +
        escudo(180, 130, 1.9, AM) +
        ficha(180, 126, 0.98, ana, "Ana") +
        cad(180, 216, 1.1, W) +
        beto(66, 226) +
        caio(294, 226),
    ),
    passos: {
      1: svg(
        360,
        345,
        doc(92, 82, "Constituição", 1, 0, 15.5, "artigo 5º") +
          mao(158, 28, "garante o direito", "", "start") +
          seta("M92 160V190") +
          doc(92, 266, "LGPD", 1, 0, 24) +
          mao(158, 326, "diz como cumprir", "", "start") +
          escudo(264, 158, 1.45, AM) +
          ana(264, 150, 0.95) +
          mao(264, 272, "protege a pessoa", "z") +
          mao(264, 296, "não a empresa", "z"),
      ),
      2: svg(
        360,
        345,
        lado(6, 270, 8, 168) +
          lado(6, 270, 184, 168) +
          ana(92, 72, 0.9) +
          cartao(24, 148, 136, 38, "Ana Souza", "", AM, 17) +
          tx(92, 222, "identificada", 18) +
          mao(92, 252, "já sei quem é") +
          sombra(268, 66, 0.9) +
          cartao(192, 148, 66, 38, "rua 7", "", LI, 16) +
          cartao(264, 148, 82, 38, "padeira", "", LI, 16) +
          tx(268, 222, "identificável", 18) +
          mao(268, 252, "dá para achar", "z") +
          mao(180, 304, "os dois são dado pessoal") +
          mao(180, 332, "só vale para pessoa natural", "z"),
      ),
      3: svg(
        360,
        170,
        loja(82, 78, 1.45) + tx(82, 152, "Pão da Ana Ltda.", 17) + balao(176, 50, 164, "vendi R$ 50 mil"),
      ),
      4: svg(
        360,
        360,
        [
          ["origem racial", "ou étnica", aluna1(46, 26, 0.42) + aluna2(82, 26, 0.42)],
          ["religião", "e opinião política", balao(38, 12, 56, "...")],
          [
            "sindicato",
            "e grupo religioso ou político",
            caio(36, 26, 0.38) + betoFeliz(64, 26, 0.38) + ana(94, 30, 0.38),
          ],
          ["saúde", "e vida sexual", pa("M64 52C20 24 38 0 64 18C90 0 108 24 64 52Z", VM, borda)],
          ["genética", "e biometria", digital(64, 32, 1)],
        ]
          .map(([a, b, d], i) => linha(4 + i * 65, 60, g(`translate(0 ${2 + i * 65})`, d), a, b, 126))
          .join("") + mao(180, 350, "a lista está no artigo 5º", "z"),
      ),
      5: svg(360, 150, ficha(180, 78, 1.3, betoFeliz, "Beto")),
      6: svg(
        360,
        360,
        ana(180, 64, 0.8) +
          cartao(16, 42, 112, 40, "Ana, 45 anos", "", W, 16) +
          seta("M148 124L112 148") +
          seta("M212 124L240 148") +
          sombra(86, 196, 0.66, "") +
          sombra(236, 196, 0.66, "X7") +
          caderno(318, 214, 0.9) +
          seta("M322 178C330 120 286 78 228 76", "z") +
          mao(292, 28, "a lista", "z") +
          mao(292, 50, "leva de volta", "z") +
          tx(86, 270, "alguém, 40+", 16, "middle", "leve") +
          tx(86, 294, "anonimizado", 18) +
          mao(86, 322, "não é mais") +
          mao(86, 344, "dado pessoal") +
          tx(252, 270, "cliente X7", 16, "middle", "leve") +
          tx(252, 294, "pseudonimizado", 18) +
          mao(252, 322, "ainda é", "z") +
          mao(252, 344, "dado pessoal", "z"),
      ),
      7: svg(
        360,
        170,
        betoFeliz(64, 80, 0.9) +
          seta("M116 84H158") +
          sombra(212, 80, 0.9, "31") +
          caderno(312, 74, 1.1) +
          tx(312, 128, "a lista,", 15.5, "middle", "leve") +
          tx(312, 148, "guardada", 15.5, "middle", "leve"),
      ),
      8: svg(
        360,
        352,
        item(
          6,
          fone(94, 60, 0.84, "agenda".slice(0, 0)) + agenda(94, 56, 0.5),
          "uso particular",
          "sem fim econômico",
          "a sua agenda",
        ) +
          item(
            122,
            g(
              "translate(94 176)",
              r(-52, -36, 104, 72, W, 5, borda) +
                tx(0, -14, "JORNAL", 17) +
                r(-42, -4, 38, 30, LI, 3) +
                li("M8 2H42M8 13H42M8 24H30", "#aeb4d3", 5),
            ),
            "jornalismo e arte",
            "só para esse fim",
            "uma reportagem",
          ) +
          item(
            238,
            escudo(94, 290, 0.68, AZ) +
              g("translate(94 290)", pa("M0 -20L6 -6L21 -6L9 4L14 19L0 10L-14 19L-9 4L-21 -6L-6 -6Z", AM)),
            "segurança pública",
            "defesa, investigação",
            "um inquérito",
          ),
      ),
    },
    figs: {
      5: [
        fundo(
          g(
            "translate(80 88)",
            r(-60, -38, 120, 76, W, 9, borda) + tx(0, -8, "CPF", 26) + li("M-42 14H42", "#aeb4d3", 7),
          ),
        ),
        fundo(
          g(
            "translate(80 88)",
            r(-20, -52, 40, 104, W, 18, borda) +
              pa("M-18 0H18V32Q18 50 0 50Q-18 50 -18 32Z", VM) +
              r(-27, -60, 54, 14, AZ, 5, borda),
          ),
        ),
        fundo(
          g(
            "translate(80 88)",
            r(-58, -32, 116, 64, "#8fdcae", 8, borda) + ci(0, 0, 20, W, borda) + tx(0, 7, "R$", 19),
          ),
        ),
      ],
    },
  },
  principios: {
    cor: "dad",
    sei: [
      "finalidade",
      "adequação",
      "necessidade",
      "livre acesso",
      "transparência",
      "qualidade",
      "segurança",
      "prevenção",
      "não discriminação",
      "prestação de contas",
    ],
    capa: svg(
      360,
      300,
      halo + doc(180, 128, "10 regras", 1.55, 0, 19) + ana(66, 226) + betoFeliz(294, 226) + certo(252, 40, 1.5),
    ),
    passos: {
      1: svg(
        360,
        352,
        item(6, env(76, 60) + doc(134, 60, "nota", 0.45, 6, 30), "finalidade", "para quê?", "enviar a nota") +
          item(
            122,
            env(56, 176, 0.8) + tx(94, 184, "=", 30) + env(134, 176, 0.8),
            "adequação",
            "combina?",
            "bate com o avisado",
          ) +
          item(238, env(94, 292, 1.2) + certo(136, 264), "necessidade", "precisa mesmo?", "só o mínimo"),
      ),
      2: svg(
        360,
        176,
        env(74, 74, 1.15) +
          tx(74, 130, "para a nota", 16) +
          seta("M130 74H204") +
          mao(166, 56, "sem avisar") +
          loja(280, 70, 1.05) +
          preco(286, 128, "OFERTA", CO),
      ),
      3: svg(
        360,
        190,
        g(
          "translate(14 8)",
          r(0, 0, 226, 174, W, 12, borda) +
            [
              ["endereço", VE],
              ["telefone", VE],
              ["salário", CO],
              ["nome dos pais", CO],
            ]
              .map(([a, k], i) => r(12, 12 + i * 39, 202, 32, k, 8) + tx(24, 34 + i * 39, a, 17, "start"))
              .join(""),
        ) +
          bolo(300, 100, 0.95) +
          mao(300, 164, "só um bolo?"),
      ),
      4: svg(
        360,
        352,
        item(
          6,
          ficha(78, 58, 0.72, ana) + lupa(134, 72, 0.8),
          "livre acesso",
          "meus dados, de graça",
          "eu consulto",
        ) +
          item(
            122,
            loja(56, 178, 0.85) + balao(106, 146, 56, "uso..."),
            "transparência",
            "como e por quem",
            "a empresa explica",
          ) +
          item(
            238,
            ficha(82, 290, 0.8, betoFeliz) + certo(144, 258),
            "qualidade",
            "dos dados",
            "certos e atualizados",
          ),
      ),
      5: svg(
        360,
        352,
        linha(4, 80, cad(66, 42, 0.95), "segurança", "contra acesso indevido e perda") +
          linha(
            91,
            80,
            g(
              "translate(66 134)",
              pa("M-26 14C-26 -30 26 -30 26 14Z", AM, borda) + r(-34, 12, 68, 11, TI, 5) + ci(0, -28, 5, VM),
            ),
            "prevenção",
            "agir antes que o dano aconteça",
          ) +
          linha(
            178,
            80,
            aluna2(46, 210, 0.5) + aluna1(90, 210, 0.5),
            "não discriminação",
            "não usar contra a pessoa",
          ) +
          linha(265, 80, doc(66, 304, "", 0.48) + certo(92, 284), "responsabilização", "provar que cumpre a lei"),
      ),
      6: svg(
        360,
        170,
        loja(84, 82, 1.4) + seta("M152 84H208") + doc(270, 84, "relatório", 0.95, 3, 18) + certo(316, 30, 1.3),
      ),
      7: svg(
        360,
        360,
        cartao(10, 4, 340, 42, "boa-fé vale para todos", "", W, 17) +
          (
            [
              ["pedir", ["finalidade", "adequação", "necessidade"], AM, 54, 90],
              ["mostrar", ["livre acesso", "transparência", "qualidade"], LI, 152, 90],
              ["cuidar", ["segurança", "prevenção", "não discriminação", "prestação de contas"], CO, 250, 108],
            ] as const
          )
            .map(
              ([a, l, k, y, h]) =>
                lado(y, h) +
                bloco(22, y + h / 2 - 27, 104, a, k, "", 0, 48, 19) +
                l.map((x, j) => tx(146, y + 27 + j * 23, x, 17, "start")).join(""),
            )
            .join(""),
      ),
    },
  },
  bases: { ...bases, historia: basesStory },
};
