import type { CoverSpec } from "../covers";
import { pronta } from "../covers";
import { andar, apaga, halo, lado, linha, pct, telef } from "../layouts";
import {
  anel5,
  barramento,
  bate,
  cara,
  carrinho,
  carro,
  centro,
  estrela,
  fones,
  gente3,
  janela,
  letra,
  lugar,
  malha4,
  no,
  num,
  predio,
  rua,
} from "../network";
import { banco, bolo, caixa, cartao, certo, env, errado, fone, nuvem, pc, rot, tela, wifi } from "../objects";
import { AM, CO, CZ, LI, TI, VE, VM, W } from "../palette";
import { aluna1, ana, betoFeliz, caio } from "../people";
import { balao, borda, ci, fio, g, li, mao, pa, r, seta, svg, tx } from "../shapes";
import { fundo, loja } from "../things";
import type { Scene } from "../../types";

/* Desenhos grandes. SCENES[id da aula] = { cor, capa, sei, passos: {nº do passo: desenho}, figs, jeitos } */
/* aulas em que só a capa é própria: [cor, o que você reconhece, figuras do meio, pessoa da esquerda, pessoa da direita] */
const covers: Record<string, CoverSpec> = {
  ondas: ["red", ["Ethernet", "CSMA/CD e CSMA/CA", "802.11", "Bluetooth"], ["wifi"], "beto", "ana"],
  endereco: ["red", ["IPv4 32 bits", "IPv6 128 bits", "ARP", "ICMP e ping"], ["env"], "caio", "ana"],
  entrega: ["red", ["TCP confiável", "UDP rápido", "SYN SYN-ACK ACK", "SCTP"], ["carro"], "ana", "beto"],
  cadeado: ["red", ["HTTP 80", "HTTPS 443", "TLS", "chave assimétrica e simétrica"], ["cad"], "ana", "golpista"],
  nomes: ["red", ["DNS", "DHCP", "UDP", "cache"], ["agenda"], "beto", "ana"],
  correio: ["red", ["SMTP envia", "IMAP sincroniza", "POP3 baixa", "FTP 20 e 21", "SSH 22"], ["env"], "ana", "beto"],
  rotas: ["red", ["OSPF dentro", "BGP entre redes", "AS", "Tor em três saltos"], ["roteador"], "beto", "sombra"],
  nuvem: ["red", ["IaaS", "PaaS", "SaaS", "responsabilidade compartilhada"], ["loja"], "ana", "betoPadeiro"],
  nuvem2: [
    "red",
    ["pública", "privada", "híbrida", "comunitária", "elasticidade", "blocos e objetos"],
    ["banco"],
    "betoPadeiro",
    "ana",
  ],
};
export const scenes: Record<string, Scene> = {
  ...Object.fromEntries(Object.entries(covers).map(([k, c]) => [k, pronta(c)])),
  rede: {
    cor: "red",
    sei: ["PAN", "LAN", "MAN", "WAN", "estrela", "anel", "barramento", "malha"],
    capa: svg(
      360,
      300,
      halo +
        no(180, 168, 74, 92) +
        no(180, 168, 286, 92) +
        no(180, 168, 180, 252) +
        pc(74, 86, 1.6) +
        pc(286, 86, 1.6) +
        centro(180, 168, 1.5) +
        ana(66, 226) +
        caio(294, 226) +
        pc(180, 256, 1.4),
    ),
    passos: {
      1: svg(
        360,
        368,
        r(6, 6, 348, 330, LI, 20, borda) +
          tx(24, 44, "WAN: cidades e países", 18, "start") +
          nuvem(306, 40, "", 0.6) +
          r(26, 72, 308, 250, AM, 18, borda) +
          tx(44, 110, "MAN: uma cidade", 18, "start") +
          g(
            "translate(282 104)",
            r(-26, -18, 18, 34, W, 2, borda) + r(-8, -26, 20, 42, W, 2, borda) + r(12, -10, 18, 26, W, 2, borda),
          ) +
          r(46, 138, 268, 172, VE, 16, borda) +
          tx(64, 176, "LAN: um prédio", 18, "start") +
          loja(276, 174, 0.62) +
          r(66, 206, 228, 92, W, 14, borda) +
          tx(84, 258, "PAN: uma mesa", 18, "start") +
          fone(262, 252, 0.66, "") +
          mao(180, 360, "de dentro para fora, cresce", "z"),
      ),
      2: svg(
        360,
        176,
        loja(78, 72, 1.35) +
          tx(78, 142, "Niterói", 17) +
          `<path d="M140 78H220" stroke="${TI}" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round"/>` +
          tx(180, 62, "?", 34) +
          loja(282, 72, 1.35) +
          tx(282, 142, "Campinas", 17),
      ),
      3: svg(360, 180, caio(96, 96, 1.1) + fones(96, 92, 1.1) + wifi(182, 88, 1.3) + fone(262, 92, 1.25, "")),
      4: svg(
        360,
        352,
        [
          [8, 6],
          [184, 6],
          [8, 180],
          [184, 180],
        ]
          .map(([x, y]) => lado(y, 166, x, 168))
          .join("") +
          estrela(92, 70, 50, 38, 0.6, r(74, 58, 36, 24, AM, 6, borda)) +
          tx(92, 158, "estrela", 17) +
          (() => {
            const p: [number, number][] = [
              [268, 30],
              [318, 62],
              [300, 112],
              [236, 112],
              [218, 62],
            ];
            return (
              p.map(([x, y], i) => no(x, y, ...p[(i + 1) % 5])).join("") + p.map(([x, y]) => pc(x, y, 0.6)).join("")
            );
          })() +
          tx(268, 158, "anel", 17) +
          fio("M24 246H160", TI, 6) +
          [
            [44, 214],
            [92, 278],
            [140, 214],
          ]
            .map(([x, y]) => no(x, 246, x, y) + pc(x, y, 0.6))
            .join("") +
          tx(92, 332, "barramento", 17) +
          (() => {
            const p: [number, number][] = [
              [226, 210],
              [310, 210],
              [226, 282],
              [310, 282],
            ];
            return (
              p
                .map(([x, y], i) =>
                  p
                    .slice(i + 1)
                    .map(q => no(x, y, ...q))
                    .join(""),
                )
                .join("") + p.map(([x, y]) => pc(x, y, 0.6)).join("")
            );
          })() +
          tx(268, 332, "malha", 17),
      ),
      5: svg(
        360,
        180,
        estrela(
          180,
          90,
          118,
          52,
          0.95,
          r(148, 70, 64, 40, AM, 10, borda) + [0, 1, 2, 3].map(i => ci(162 + i * 12, 90, 3.4, TI)).join(""),
        ),
      ),
      6: svg(360, 190, barramento(180, 95, 160, 1.15, 52)),
    },
    figs: {
      5: [
        fundo(li("M80 30V86", TI, 5) + li("M66 58L94 70M94 58L66 70", VM, 6) + pc(80, 118, 1.5)),
        fundo(
          li("M80 88L24 30M80 88L136 30M80 88L24 146M80 88L136 146", TI, 5) +
            r(40, 64, 80, 48, AM, 10, borda) +
            [0, 1, 2, 3].map(i => ci(59 + i * 14, 88, 4, TI)).join(""),
        ),
      ],
    },
    jeitos: {
      tamanho: [
        [
          svg(
            360,
            330,
            "<g>" +
              lado(8, 150) +
              r(24, 26, 132, 124, AM, 6, borda) +
              janela(38, 40) +
              janela(96, 40) +
              janela(38, 96) +
              janela(96, 96) +
              ana(61, 56, 0.32) +
              caio(119, 112, 0.32) +
              "</g>" +
              li("M61 80V88H119V96", "#222f9c", 4) +
              tx(176, 60, "interfone", 20, "start") +
              tx(176, 84, "só fala dentro", 16, "start", "leve") +
              tx(176, 104, "do prédio", 16, "start", "leve") +
              mao(176, 138, "igual à LAN", "z", "start") +
              "<g>" +
              lado(168, 150) +
              predio(28, 216, 54, 72, AM) +
              predio(150, 204, 54, 84, LI) +
              tx(55, 309, "Niterói", 14) +
              tx(177, 309, "Campinas", 14) +
              "</g>" +
              li("M58 210C74 176 148 172 172 198", "#8a1c05", 4) +
              tx(222, 214, "telefone", 20, "start") +
              tx(222, 238, "liga prédios", 16, "start", "leve") +
              tx(222, 258, "distantes", 16, "start", "leve") +
              mao(222, 292, "igual à WAN", "", "start"),
          ),
        ],
        [
          svg(360, 270, lado(10, 250) + lugar(180, 44) + mao(180, 234, "no mesmo prédio: LAN", "z")),
          svg(
            360,
            270,
            lado(10, 250, 6, 170) +
              lado(10, 250, 184, 170) +
              lugar(91, 60, 200, ["caixa", "cozinha"], 0.72) +
              lugar(269, 60, 200, ["caixa", "cozinha"], 0.72) +
              tx(91, 200, "Niterói", 17) +
              tx(269, 200, "Campinas", 17) +
              mao(91, 238, "uma LAN", "z") +
              mao(269, 238, "outra LAN", "z"),
          ),
          svg(
            360,
            290,
            lado(76, 204, 6, 170) +
              lado(76, 204, 184, 170) +
              lugar(91, 108, 200, ["caixa", "cozinha"], 0.72) +
              lugar(269, 108, 200, ["caixa", "cozinha"], 0.72) +
              mao(91, 256, "LAN", "z") +
              mao(269, 256, "LAN", "z") +
              li("M91 92C112 34 248 34 269 92", "#8a1c05", 6) +
              tx(180, 36, "WAN", 22),
          ),
        ],
      ],
      pan: [
        [
          svg(
            360,
            330,
            letra(6, "P", "PAN: pessoal", "o que está perto de você") +
              letra(86, "L", "LAN: local", "um prédio") +
              letra(166, "M", "MAN: metropolitana", "uma cidade") +
              letra(246, "W", "WAN: wide, que é ampla", "cidades e países"),
          ),
        ],
        [
          svg(
            360,
            270,
            `<circle cx="180" cy="128" r="118" fill="#fff" opacity=".45"/>` +
              caio(180, 112, 1.1) +
              fones(180, 108, 1.1) +
              fone(98, 150, 0.8, "") +
              pc(264, 146, 1.1) +
              mao(180, 262, "tudo perto do Caio: PAN", "z"),
          ),
          svg(360, 270, lado(10, 250) + lugar(180, 44) + mao(180, 234, "a loja inteira: LAN", "z")),
        ],
      ],
      forma: [
        [
          svg(
            360,
            340,
            (
              [
                [["estrela", "todos falam com a chefe"], 4],
                [["anel", "passa para o vizinho"], 88],
                [["barramento", "todos no mesmo corredor"], 172],
                [["malha", "cada um fala com todos"], 256],
              ] as const
            )
              .map(([[n, d], y], i) =>
                linha(
                  y,
                  78,
                  g(
                    `translate(66 ${y + 39}) scale(.62)`,
                    [
                      (
                        [
                          [-46, -30],
                          [46, -30],
                          [-46, 30],
                          [46, 30],
                        ] as [number, number][]
                      )
                        .map(p => no(0, 0, ...p))
                        .join("") +
                        (
                          [
                            [-46, -30],
                            [46, -30],
                            [-46, 30],
                            [46, 30],
                          ] as [number, number][]
                        )
                          .map(p => cara(W)(...p))
                          .join("") +
                        cara(AM)(0, 0),
                      anel5(0, 4, 40, cara(W)),
                      fio("M-66 0H66", TI, 7) +
                        [
                          [-46, -28],
                          [0, 28],
                          [46, -28],
                        ]
                          .map(([a, b]) => no(a, 0, a, b) + cara(W)(a, b))
                          .join(""),
                      malha4(0, 0, 46, 32, cara(W)),
                    ][i],
                  ),
                  n,
                  d,
                ),
              )
              .join(""),
          ),
        ],
        [
          svg(
            360,
            270,
            estrela(180, 118, 118, 70, 1.05, centro(180, 118, 1.15)) + mao(180, 252, "sem o centro, tudo para"),
          ),
          svg(360, 280, anel5(180, 128, 92, (x, y) => pc(x, y, 1)) + mao(180, 268, "um passa para o outro", "z")),
          svg(360, 250, barramento(180, 104, 160, 1.15, 56) + mao(180, 236, "um cabo só", "z")),
          svg(
            360,
            270,
            malha4(180, 118, 112, 72, (x, y) => pc(x, y, 1.05)) +
              errado(180, 46, 1.1) +
              mao(180, 252, "um fio caiu? vai por outro", "z"),
          ),
        ],
      ],
    },
  },
  pecas: {
    cor: "red",
    sei: [
      "hub",
      "endereço MAC",
      "switch",
      "domínio de colisão",
      "endereço IP",
      "roteador",
      "repetidor",
      "ponte",
      "ponto de acesso",
      "gateway",
    ],
    capa: svg(
      360,
      300,
      halo +
        no(180, 172, 74, 96) +
        no(180, 172, 286, 84) +
        no(180, 172, 180, 240) +
        pc(74, 88, 1.5) +
        nuvem(280, 74, "internet", 1.05) +
        rot(180, 178, 1.15) +
        ana(66, 226) +
        caio(294, 226) +
        pc(180, 258, 1.3),
    ),
    passos: {
      1: svg(
        360,
        270,
        lado(6, 254) +
          caixa(180, 40, "hub", CO, 130) +
          seta("M140 68L84 118") +
          seta("M180 68V116") +
          seta("M220 68L276 118") +
          gente3(150) +
          mao(180, 238, "todos recebem"),
      ),
      2: svg(
        360,
        280,
        lado(8, 264) +
          (
            [
              [70, "caixa", "A1"],
              [180, "cozinha", "B2"],
              [290, "estoque", "C3"],
            ] as const
          )
            .map(([x, n, m]) => pc(x, 70, 1.5) + tx(x, 134, n, 17) + num(x, 172, m, AM, 76))
            .join("") +
          mao(180, 226, "cada aparelho tem o seu") +
          mao(180, 252, "endereço MAC"),
      ),
      3: svg(
        360,
        290,
        lado(6, 274) +
          caixa(180, 40, "switch", VE, 130) +
          seta("M220 68L276 118", "z") +
          apaga(caio(60, 150, 0.62)) +
          apaga(betoFeliz(180, 150, 0.62)) +
          ana(300, 150, 0.62) +
          num(60, 222, "A1", CZ, 52, 17) +
          num(180, 222, "B2", CZ, 52, 17) +
          num(300, 222, "C3", AM, 52, 17) +
          mao(180, 266, "é para o C3: só a Ana recebe", "z"),
      ),
      4: svg(
        360,
        190,
        caio(58, 100, 0.8) +
          seta("M104 100H132") +
          r(142, 74, 76, 52, W, 12, borda) +
          tx(180, 112, "?", 32) +
          seta("M226 88L262 66", "z") +
          ana(306, 56, 0.62) +
          apaga(betoFeliz(306, 136, 0.62)),
      ),
      5: svg(
        360,
        330,
        "<g>" +
          lado(6, 154) +
          caixa(76, 42, "hub", CO, 110) +
          "</g>" +
          rua(20, 92, 320, 34) +
          carrinho(106, 100, AM) +
          carrinho(256, 100, VE, -1) +
          bate(181, 104) +
          mao(240, 48, "um domínio só") +
          "<g>" +
          lado(170, 154) +
          caixa(76, 206, "switch", VE, 110) +
          "</g>" +
          [0, 1]
            .map(a =>
              [0, 1]
                .map(
                  b =>
                    rua(20 + b * 166, 242 + a * 38, 154, 28) +
                    carrinho(60 + b * 166 + a * 50, 250 + a * 38, [AM, CO, LI, W][a * 2 + b]),
                )
                .join(""),
            )
            .join("") +
          mao(240, 212, "um por porta", "z"),
      ),
      6: svg(360, 190, estrela(180, 95, 118, 58, 1, caixa(180, 95, "hub", CO, 104))),
      7: svg(
        360,
        340,
        loja(80, 82, 1.35) +
          tx(80, 152, "rede da loja", 17) +
          nuvem(280, 80, "internet", 1.25) +
          rot(180, 252, 1.2) +
          seta("M76 164C76 206 88 236 106 248") +
          seta("M254 248C274 232 284 190 284 128", "z") +
          mao(180, 318, "lê o endereço IP", "z"),
      ),
      8: svg(
        360,
        166,
        loja(78, 76, 1.3) +
          tx(78, 146, "rede local", 17) +
          tx(180, 92, "?", 44) +
          nuvem(284, 74, "internet", 1.15) +
          tx(284, 146, "outra rede", 17),
      ),
      9: svg(
        360,
        352,
        linha(
          4,
          80,
          g(
            "translate(62 44)",
            li("M-44 0Q-36 -8 -28 0T-12 0", TI, 3) +
              r(-8, -13, 20, 26, CO, 5, borda) +
              li("M16 0Q24 -20 32 0T48 0", TI, 4),
          ),
          "repetidor",
          "refaz o sinal, vai mais longe",
        ) +
          linha(
            91,
            80,
            g(
              "translate(62 134)",
              li("M-34 14Q0 -34 34 14", TI, 5) +
                li("M-46 14H46M-14 -4V14M14 -4V14", TI, 4) +
                r(-52, 6, 16, 16, VE, 3, borda) +
                r(36, 6, 16, 16, VE, 3, borda),
            ),
            "ponte (bridge)",
            "junta duas redes locais",
          ) +
          linha(178, 80, wifi(62, 214, 1.1), "ponto de acesso", "liga aparelhos sem fio à rede") +
          linha(
            265,
            80,
            g(
              "translate(62 305)",
              ci(-32, 0, 15, LI, borda) + r(18, -15, 30, 30, AM, 4, borda) + li("M-14 0H14", TI, 5),
            ),
            "gateway",
            "liga redes bem diferentes",
          ),
      ),
    },
    figs: {
      4: [fundo(caixa(80, 88, "hub", CO, 120)), fundo(caixa(80, 88, "switch", VE, 120))],
      8: [fundo(caixa(80, 88, "switch", VE, 120)), fundo(rot(80, 104, 1.15))],
    },
    jeitos: {
      hub: [
        [
          svg(
            360,
            300,
            lado(6, 288) +
              betoFeliz(180, 84, 1) +
              balao(222, 22, 112, "Ana, bolo!") +
              li("M126 74Q112 92 126 110M110 64Q90 92 110 120", "#8a1c05", 4) +
              li("M234 84Q248 98 234 116M250 76Q270 98 250 126", "#8a1c05", 4) +
              caio(80, 206, 0.72) +
              ana(280, 206, 0.72) +
              mao(180, 282, "os dois escutam"),
          ),
        ],
        [
          svg(
            360,
            270,
            lado(6, 254) +
              caixa(180, 40, "hub", CO, 130) +
              seta("M180 116V70") +
              apaga(caio(60, 150, 0.62)) +
              betoFeliz(180, 150, 0.62) +
              apaga(ana(300, 150, 0.62)) +
              mao(180, 238, "entra por uma porta"),
          ),
          svg(
            360,
            270,
            lado(6, 254) +
              caixa(180, 40, "hub", CO, 130) +
              seta("M140 68L84 118") +
              seta("M220 68L276 118") +
              gente3(150) +
              mao(180, 238, "sai por todas as outras"),
          ),
          svg(
            360,
            270,
            lado(6, 254) +
              caio(86, 104, 1.1) +
              ana(274, 104, 1.1) +
              errado(132, 66, 1.3) +
              certo(320, 66, 1.3) +
              mao(86, 226, "não é meu") +
              mao(274, 226, "é para mim", "z"),
          ),
        ],
      ],
      mac: [
        [
          svg(
            360,
            250,
            lado(8, 234) +
              carro(70, 84, CO, "A1") +
              carro(180, 84, VE, "B2") +
              carro(290, 84, LI, "C3") +
              pc(70, 172, 1.1) +
              pc(180, 172, 1.1) +
              pc(290, 172, 1.1) +
              mao(180, 230, "placa no carro, MAC no aparelho", "z"),
          ),
        ],
        [
          svg(
            360,
            250,
            lado(8, 234) +
              pc(96, 104, 2.4) +
              seta("M168 112H206") +
              g(
                "translate(272 108)",
                r(-54, -36, 108, 64, VE, 8, borda) +
                  r(-40, -22, 30, 30, TI, 4) +
                  li("M4 -18H38M4 -6H38M4 6H24", TI, 4) +
                  li("M-40 28V40M-24 28V40M-8 28V40M8 28V40", TI, 5),
              ) +
              mao(272, 184, "placa de rede", "z"),
          ),
          svg(
            360,
            230,
            lado(8, 214) +
              g(
                "translate(180 66)",
                r(-54, -36, 108, 64, VE, 8, borda) +
                  r(-40, -22, 30, 30, TI, 4) +
                  li("M4 -18H38M4 -6H38M4 6H24", TI, 4) +
                  li("M-40 28V40M-24 28V40M-8 28V40M8 28V40", TI, 5),
              ) +
              r(48, 130, 264, 44, AM, 10, borda) +
              tx(180, 160, "00:1A:2B:3C:4D:5E", 22) +
              mao(180, 206, "um exemplo de MAC", "z"),
          ),
        ],
      ],
      switch: [
        [
          svg(
            360,
            300,
            lado(6, 288) +
              betoFeliz(92, 96, 1.15) +
              env(92, 214, 1.1) +
              num(92, 214, "B2", W, 46, 18) +
              seta("M150 214C190 214 196 152 214 152", "z") +
              (
                [
                  ["A1", 60],
                  ["B2", 152],
                  ["C3", 244],
                ] as const
              )
                .map(([t, y], i) => r(226, y - 36, 104, 72, i === 1 ? VE : W, 8, borda) + tx(278, y + 8, t, 24))
                .join("") +
              mao(100, 280, "só no B2", "z"),
          ),
        ],
        [
          svg(
            360,
            250,
            lado(8, 234) +
              betoFeliz(72, 100, 0.9) +
              seta("M120 96H146") +
              env(190, 96, 1) +
              num(190, 96, "A1", W, 46, 18) +
              seta("M234 96H248") +
              g("translate(298 96) scale(.8)", caixa(0, 0, "switch", VE, 104)) +
              mao(180, 210, "para quem? para o A1", "z"),
          ),
          svg(
            360,
            290,
            lado(8, 274) +
              caixa(180, 42, "switch", VE, 130) +
              [
                ["porta 1", "A1", AM],
                ["porta 2", "B2", W],
                ["porta 3", "C3", W],
              ]
                .map(
                  ([a, b, c], i) =>
                    r(70, 82 + i * 48, 220, 42, c, 8, borda) +
                    tx(90, 110 + i * 48, a, 18, "start") +
                    tx(270, 110 + i * 48, b, 18, "end"),
                )
                .join("") +
              mao(180, 262, "A1 está na porta 1", "z"),
          ),
          svg(
            360,
            280,
            lado(6, 264) +
              caixa(180, 40, "switch", VE, 130) +
              seta("M140 68L84 118", "z") +
              caio(60, 150, 0.62) +
              apaga(betoFeliz(180, 150, 0.62)) +
              apaga(ana(300, 150, 0.62)) +
              num(60, 222, "A1", AM, 52, 17) +
              num(180, 222, "B2", CZ, 52, 17) +
              num(300, 222, "C3", CZ, 52, 17) +
              mao(180, 262, "só a porta 1", "z"),
          ),
        ],
      ],
      colisao: [
        [
          svg(
            360,
            320,
            "<g>" +
              lado(6, 150) +
              r(24, 44, 312, 86, W, 8, borda) +
              "</g>" +
              tx(30, 32, "hub", 20, "start") +
              mao(330, 32, "uma sala só", "", "end") +
              caio(72, 82, 0.62) +
              betoFeliz(288, 82, 0.62) +
              balao(112, 58, 58, "bolo!") +
              g(
                "translate(360 0) scale(-1 1)",
                pa("M112 92L100 106L130 96Z", W, borda) + r(108, 58, 58, 40, W, 14, borda),
              ) +
              tx(223, 85, "pão!", 19) +
              bate(181, 82) +
              "<g>" +
              lado(164, 150) +
              r(24, 202, 148, 86, W, 8, borda) +
              r(188, 202, 148, 86, W, 8, borda) +
              "</g>" +
              tx(30, 190, "switch", 20, "start") +
              mao(330, 190, "cada um na sua", "z", "end") +
              caio(64, 240, 0.62) +
              betoFeliz(228, 240, 0.62) +
              balao(106, 216, 58, "bolo!") +
              balao(270, 216, 58, "pão!"),
          ),
        ],
        [
          svg(
            360,
            250,
            estrela(180, 100, 118, 62, 1, caixa(180, 100, "hub", CO, 104)) +
              `<rect x="14" y="8" width="332" height="190" rx="24" fill="none" stroke="#8a1c05" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>` +
              mao(180, 232, "tudo junto: 1 domínio"),
          ),
          svg(
            360,
            262,
            g(
              "translate(0 10)",
              estrela(180, 100, 118, 62, 1, caixa(180, 100, "switch", VE, 104)) +
                (
                  [
                    [62, 38, "1"],
                    [298, 38, "2"],
                    [62, 162, "3"],
                    [298, 162, "4"],
                  ] as const
                )
                  .map(
                    ([x, y, n]) =>
                      `<circle cx="${x}" cy="${y}" r="42" fill="none" stroke="#222f9c" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>` +
                      tx(x < 180 ? x + 60 : x - 60, y < 100 ? y - 10 : y + 26, n, 22),
                  )
                  .join(""),
            ) + mao(180, 250, "um por porta: 4 domínios", "z"),
          ),
        ],
      ],
      roteador: [
        [
          svg(
            360,
            320,
            "<g>" +
              lado(6, 146) +
              predio(30, 28, 86, 104, AM) +
              "</g>" +
              env(180, 78, 1) +
              num(180, 78, "Ana", W, 58, 17) +
              tx(232, 66, "dentro:", 17, "start") +
              tx(232, 90, "só o nome", 16, "start", "leve") +
              mao(232, 124, "é o MAC", "z", "start") +
              "<g>" +
              lado(164, 148) +
              r(30, 196, 158, 84, W, 8, borda) +
              "</g>" +
              tx(44, 222, "Ana Souza", 16, "start") +
              tx(44, 244, "rua 7, 120", 16, "start", "leve") +
              tx(44, 266, "Campinas", 16, "start", "leve") +
              tx(206, 222, "outra cidade:", 17, "start") +
              tx(206, 246, "endereço todo", 16, "start", "leve") +
              mao(206, 280, "é o IP", "", "start"),
          ),
        ],
        [
          svg(
            360,
            250,
            lado(8, 234) +
              pc(70, 76, 1.5) +
              pc(290, 76, 1.5) +
              fio("M112 76H248") +
              caixa(180, 76, "switch", VE, 104) +
              tx(70, 142, "caixa", 17) +
              tx(290, 142, "cozinha", 17) +
              mao(180, 206, "mesma rede: usa o MAC", "z"),
          ),
          svg(
            360,
            270,
            pc(62, 90, 1.4) +
              tx(62, 150, "caixa", 17) +
              seta("M104 90H122") +
              g("translate(180 90)", caixa(0, 0, "switch", VE, 100)) +
              seta("M236 90H252") +
              g("translate(306 100) scale(.82)", rot(0, 0)) +
              mao(180, 218, "não é daqui: vai para o roteador"),
          ),
          svg(
            360,
            280,
            rot(92, 130, 1.15) +
              seta("M164 116C196 96 206 86 222 78", "z") +
              nuvem(288, 66, "internet", 1.05) +
              num(180, 212, "IP 203.0.113.7", W, 180) +
              mao(180, 262, "o IP diz para onde ir", "z"),
          ),
        ],
      ],
    },
  },
  viagem: {
    cor: "red",
    sei: ["comutação de circuitos", "comutação de pacotes", "célula do ATM", "cliente", "servidor", "P2P"],
    capa: svg(
      360,
      300,
      halo +
        fio("M84 176C130 90 230 90 276 176", TI, 5) +
        pct(118, 122, "1", AM) +
        pct(180, 104, "2", CO) +
        pct(242, 122, "3", VE) +
        ana(66, 226) +
        betoFeliz(294, 226),
    ),
    passos: {
      1: svg(
        360,
        250,
        lado(6, 238) +
          [
            [120, 78],
            [120, 172],
            [240, 78],
            [240, 172],
          ]
            .map(([x, y]) => apaga(centro(x, y, 0.7, W)))
            .join("") +
          apaga(no(70, 125, 120, 78) + no(120, 172, 240, 172) + no(240, 172, 296, 125)) +
          fio("M62 125L120 78H240L298 125", "#222f9c", 8) +
          centro(120, 78, 0.7) +
          centro(240, 78, 0.7) +
          telef(50, 128, 0.85) +
          telef(310, 128, 0.85) +
          tx(50, 176, "Ana", 17) +
          tx(310, 176, "Beto", 17) +
          mao(180, 46, "caminho reservado", "z") +
          mao(180, 222, "ninguém mais usa"),
      ),
      2: svg(
        360,
        260,
        lado(6, 248) +
          no(62, 125, 120, 72) +
          no(120, 72, 240, 72) +
          no(240, 72, 298, 125) +
          no(62, 125, 120, 178) +
          no(120, 178, 240, 178) +
          no(240, 178, 298, 125) +
          no(120, 72, 240, 178) +
          centro(120, 72, 0.7) +
          centro(240, 72, 0.7) +
          centro(120, 178, 0.7) +
          centro(240, 178, 0.7) +
          pc(46, 122, 1.2) +
          pc(314, 122, 1.2) +
          pct(180, 72, "1") +
          pct(166, 114, "2", CO) +
          pct(180, 178, "3", VE) +
          mao(180, 40, "cada um acha o seu caminho", "z") +
          mao(180, 234, "na chegada, juntam-se"),
      ),
      3: svg(360, 170, ana(70, 88) + telef(290, 92, 1.3) + seta("M126 96H232") + mao(180, 78, "só para ela")),
      4: svg(
        360,
        250,
        "<g>" +
          lado(6, 114) +
          tx(26, 36, "pacotes", 18, "start") +
          r(26, 54, 54, 40, AM, 8, borda) +
          r(92, 54, 130, 40, CO, 8, borda) +
          r(234, 54, 84, 40, VE, 8, borda) +
          mao(336, 36, "tamanhos variados", "", "end") +
          "</g><g>" +
          lado(128, 114) +
          tx(26, 158, "células", 18, "start") +
          [0, 1, 2, 3].map(i => r(26 + i * 76, 176, 64, 40, LI, 8, borda) + tx(58 + i * 76, 202, "53", 18)).join("") +
          mao(336, 158, "sempre 53 bytes", "z", "end") +
          "</g>",
      ),
      5: svg(
        360,
        210,
        lado(6, 198) +
          fone(72, 88, 1.2, "") +
          tx(72, 176, "cliente", 18) +
          banco(288, 84, 1.15) +
          tx(288, 176, "servidor", 18) +
          seta("M118 70H236") +
          mao(180, 52, "quero a página") +
          seta("M236 112H118", "z") +
          mao(178, 138, "aqui está", "z"),
      ),
      6: svg(
        360,
        170,
        betoFeliz(60, 86) +
          fone(140, 88, 1.05, "") +
          seta("M182 88H232") +
          tela(240, 40, 108, 84, bolo(294, 100, 0.5)),
      ),
      7: svg(
        360,
        260,
        lado(6, 248) +
          pc(70, 74, 1.6) +
          pc(290, 74, 1.6) +
          pc(180, 178, 1.6) +
          seta("M118 62H242") +
          seta("M242 86H118", "z") +
          seta("M84 120L136 166") +
          seta("M150 146L104 106", "z") +
          seta("M276 120L224 166", "z") +
          seta("M210 146L256 106") +
          mao(180, 240, "todos pedem e todos entregam", "z"),
      ),
      8: svg(
        360,
        170,
        caio(62, 90, 0.9) +
          betoFeliz(180, 90, 0.9) +
          aluna1(298, 90, 0.9) +
          seta("M106 74H136") +
          seta("M136 104H106", "z") +
          seta("M224 74H254") +
          seta("M254 104H224", "z"),
      ),
    },
  },
  camadas: {
    cor: "red",
    sei: ["as 7 camadas do OSI", "hub na 1", "switch na 2", "roteador na 3", "TCP e UDP na 4", "as 4 do TCP/IP"],
    capa: svg(
      360,
      300,
      halo +
        [
          ["7", CO],
          ["6", CO],
          ["5", CO],
          ["4", AM],
          ["3", VE],
          ["2", VE],
          ["1", VE],
        ]
          .map(([n, c], i) => r(130, 32 + i * 34, 100, 30, c, 7, borda) + tx(180, 54 + i * 34, n, 18))
          .join("") +
        ana(58, 226) +
        caio(302, 226),
    ),
    passos: {
      1: svg(
        360,
        300,
        lado(6, 288) +
          tx(76, 38, "Ana", 18) +
          tx(284, 38, "Beto", 18) +
          [
            ["programa", CO],
            ["endereço", AM],
            ["cabo", VE],
          ]
            .map(
              ([t, c], i) => andar(20, 56 + i * 58, 112, "", t, c, 44) + andar(228, 56 + i * 58, 112, "", t, c, 44),
            )
            .join("") +
          seta("M150 74V190") +
          seta("M210 190V74", "z") +
          li("M76 216V244H284V222", TI, 5) +
          mao(118, 270, "desce") +
          mao(244, 270, "sobe", "z"),
      ),
      2: svg(
        360,
        372,
        lado(4, 364) +
          [
            ["7", "aplicação", "atende o programa", CO],
            ["6", "apresentação", "formato, criptografia", CO],
            ["5", "sessão", "controla a conversa", CO],
            ["4", "transporte", "programa a programa", AM],
            ["3", "rede", "caminho, pelo IP", VE],
            ["2", "enlace", "rede local, pelo MAC", VE],
            ["1", "física", "sinal no cabo ou no ar", VE],
          ]
            .map(
              ([n, t, d, c], i) =>
                "<g>" +
                andar(18, 14 + i * 50, 152, n, t, c, 42) +
                tx(180, 41 + i * 50, d, 15.5, "start", "leve") +
                "</g>",
            )
            .join(""),
      ),
      3: svg(
        360,
        160,
        pc(70, 74, 1.7) +
          pc(290, 74, 1.7) +
          li("M118 96H242", TI, 8) +
          li("M150 74l10 -16l10 26l10 -30l10 26l10 -10", VM, 4),
      ),
      5: svg(
        360,
        170,
        rot(196, 86, 1.05, "?") +
          cartao(10, 62, 88, 44, "IP 203...", "", W, 16) +
          seta("M104 86H132") +
          seta("M250 74L286 48", "z") +
          nuvem(306, 50, "", 0.7) +
          seta("M250 96L286 122", "z") +
          loja(312, 126, 0.8),
      ),
      6: svg(
        360,
        372,
        lado(4, 364, 6, 168) +
          lado(4, 364, 186, 168) +
          tx(90, 32, "OSI", 19) +
          tx(270, 32, "TCP/IP", 19) +
          [
            ["7", "aplicação", CO],
            ["6", "apresentação", CO],
            ["5", "sessão", CO],
            ["4", "transporte", AM],
            ["3", "rede", LI],
            ["2", "enlace", VE],
            ["1", "física", VE],
          ]
            .map(([n, t, c], i) => andar(14, 46 + i * 45, 152, n, t, c, 38))
            .join("") +
          andar(194, 46, 152, "", "aplicação", CO, 128) +
          andar(194, 181, 152, "", "transporte", AM, 38) +
          andar(194, 226, 152, "", "internet", LI, 38) +
          andar(194, 271, 152, "", "enlace", VE, 83),
      ),
      8: svg(
        360,
        170,
        tela(
          30,
          26,
          176,
          116,
          `<text x="118" y="72" font-size="17" text-anchor="middle" style="font-family:Consolas,monospace">http://</text>` +
            bolo(118, 112, 0.7),
        ) + ana(286, 90),
      ),
    },
  },
};
