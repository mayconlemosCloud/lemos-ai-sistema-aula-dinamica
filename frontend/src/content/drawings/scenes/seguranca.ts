import type { CoverSpec } from "../covers";
import { pronta } from "../covers";
import { FIG } from "../figures";
import { apaga, halo, item, lado, porta2, v } from "../layouts";
import {
  agenda,
  bolo,
  cad,
  cart,
  cartao,
  certo,
  crach,
  digital,
  doc,
  errado,
  fone,
  olho,
  pc,
  preco,
  tela,
} from "../objects";
import { AM, CO, LI, TI, VE, W } from "../palette";
import { ana, betoFeliz, betoPadeiro, caio, caioTriste, golpista } from "../people";
import { balao, bloco, borda, g, li, mao, pa, r, seta, svg, tx } from "../shapes";
import type { Scene } from "../../types";

/* Desenhos grandes. SCENES[id da aula] = { cor, capa, sei, passos: {nº do passo: desenho}, figs, jeitos } */
/* aulas em que só a capa é própria: [cor, o que você reconhece, figuras do meio, pessoa da esquerda, pessoa da direita] */
const covers: Record<string, CoverSpec> = {
  fabrica: ["seg", ["SDL", "CLASP", "modelagem de ameaças", "OWASP Top 10"], ["escudo"], "caio", "ana"],
  conteiner: ["seg", ["contêiner", "kernel compartilhado", "pod", "kubelet"], ["=app"], "caio", "betoFeliz"],
  pistas: [
    "seg",
    ["OSINT", "fonte aberta", "esteganografia", "bit menos significativo"],
    ["lupa"],
    "caio",
    "golpista",
  ],
  prova: ["seg", ["vestígio", "isolar", "hash", "cadeia de custódia"], ["pc"], "caio", "golpista"],
  iso: ["seg", ["SGSI", "27001 exige", "27002 orienta", "declaração de aplicabilidade"], ["doc"], "ana", "caio"],
  controles: ["seg", ["seis funções", "18 controles", "IG1 IG2 IG3", "varredura"], ["agenda"], "ana", "caio"],
};
export const scenes: Record<string, Scene> = {
  ...Object.fromEntries(Object.entries(covers).map(([k, c]) => [k, pronta(c)])),
  acesso: {
    cor: "seg",
    sei: [
      "confidencialidade",
      "integridade",
      "disponibilidade",
      "autenticação",
      "autorização",
      "dois fatores",
      "RBAC",
      "menor privilégio",
    ],
    capa: svg(
      360,
      300,
      halo +
        r(120, 60, 120, 240, W, 10, borda) +
        r(134, 74, 92, 226, VE, 5) +
        cad(180, 172, 1.35) +
        balao(236, 74, 100, "quem é?") +
        ana(66, 226) +
        caio(294, 226),
    ),
    passos: {
      1: svg(
        360,
        352,
        item(
          6,
          doc(70, 60, "clientes", 0.62, 0, 21) + olho(126, 74, 0.8),
          v("C") + "onfidencialidade",
          "um curioso viu",
          "só vê quem pode",
          170,
        ) +
          item(
            122,
            bolo(62, 178, 0.7) + preco(124, 160, "R$ ?"),
            v("I") + "ntegridade",
            "trocaram o preço",
            "só muda quem pode",
          ) +
          item(
            238,
            tela(30, 254, 124, 76, tx(92, 306, "fora do ar", 17)) + errado(152, 256),
            v("D") + "isponibilidade",
            "o site caiu",
            "funciona na hora",
          ),
      ),
      2: svg(360, 160, bolo(100, 90, 1.15) + preco(196, 56, "R$ 0,01", CO) + golpista(292, 84)),
      3: svg(
        360,
        332,
        betoFeliz(50, 150, 0.95) +
          porta2(168, 146, "1", LI) +
          porta2(298, 146, "2", VE) +
          li("M8 221H352", TI, 5) +
          seta("M92 176H112") +
          seta("M220 176H240") +
          mao(168, 40, "quem é você?") +
          mao(298, 40, "o que pode?", "z") +
          tx(168, 252, "autenticação", 17) +
          tx(298, 252, "autorização", 17) +
          mao(180, 304, "primeiro quem, depois o quê"),
      ),
      4: svg(
        360,
        204,
        g("translate(20 12) scale(.9)", porta2(70, 100, "1", LI) + porta2(290, 100, "2", CO)) +
          certo(110, 26, 1.1) +
          errado(312, 26, 1.1) +
          caioTriste(180, 96, 0.95) +
          tx(83, 188, "senha certa", 15.5) +
          tx(281, 188, "apagar venda", 15.5),
      ),
      5: svg(
        360,
        368,
        item(
          4,
          cartao(28, 34, 118, 46, "••••", "", W, 28),
          "algo que você sabe",
          "senha, PIN",
          "está na cabeça",
          172,
        ) +
          item(
            114,
            fone(62, 168, 0.78, "482") +
              g("translate(122 170) rotate(-8)", r(-28, -19, 56, 38, AM, 6, borda) + li("M-28 -7H28", TI, 6)),
            "algo que você tem",
            "celular, cartão, token",
            "está na mão",
            172,
          ) +
          item(
            224,
            digital(56, 276, 1.2) + caio(124, 270, 0.72),
            "algo que você é",
            "digital, rosto, voz",
            "está no corpo",
            172,
          ) +
          mao(180, 358, "dois tipos juntos: dois fatores"),
      ),
      6: svg(
        360,
        150,
        cartao(16, 30, 146, 76, "senha ••••", "você sabe") +
          tx(180, 78, "+", 30) +
          cartao(198, 30, 146, 76, "PIN ••••", "você sabe") +
          mao(180, 138, "de que tipo é cada um?"),
      ),
      7: svg(
        360,
        360,
        ana(48, 48, 0.62) +
          seta("M86 58H108") +
          cartao(114, 36, 92, 46, "dona", "", LI) +
          seta("M212 58H234") +
          cartao(240, 36, 108, 46, "tudo", "", VE) +
          betoFeliz(48, 144, 0.62) +
          seta("M86 154H108") +
          cartao(114, 132, 92, 46, "caixa", "", LI) +
          seta("M212 154H234") +
          cartao(240, 132, 108, 46, "vender", "", VE) +
          mao(48, 214, "pessoa") +
          mao(160, 214, "função") +
          mao(294, 214, "permissão") +
          lado(232, 122) +
          [
            ["entrou", "cria", VE],
            ["mudou", "ajusta", AM],
            ["saiu", "corta", CO],
          ]
            .map(([a, b, k], i) => cartao(24 + i * 108, 250, 94, 46, a, "", k) + mao(71 + i * 108, 328, b, "z"))
            .join(""),
      ),
      8: svg(
        360,
        176,
        betoFeliz(86, 60, 0.85) +
          bloco(46, 118, 80, "caixa", CO, "", 0, 42, 18) +
          seta("M150 82H206") +
          betoPadeiro(274, 66, 0.85) +
          bloco(224, 122, 100, "padeiro", VE, "", 0, 42, 18) +
          mao(178, 60, "mudou"),
      ),
    },
  },
  oauth: {
    cor: "seg",
    sei: ["OAuth 2.0", "token de acesso", "refresh token", "OpenID Connect", "ID token"],
    capa: svg(
      360,
      300,
      halo +
        ana(84, 226) +
        fone(270, 188, 1.6, "app") +
        crach(176, 150, 1.25) +
        seta("M124 204C142 232 186 240 214 222"),
    ),
    passos: {
      1: svg(
        360,
        345,
        agenda(68, 74, 1.05) +
          cad(104, 106, 0.7) +
          fone(296, 80, 1.05, "app") +
          ana(180, 268) +
          seta("M284 142C276 178 252 204 226 224", "z") +
          mao(272, 196, "1 pediu", "z", "start") +
          seta("M134 224C104 206 82 176 74 132") +
          mao(84, 196, "2 deixo", "", "end") +
          li("M120 82H256", "#8d84cf", 3) +
          mao(180, 40, "3 usa o crachá") +
          `<g class="cracha">${crach(148, 92, 0.82)}</g>`,
      ),
      2: svg(360, 170, ana(80, 88) + fone(290, 88, 1.2, "app") + seta("M136 96H238") + tx(186, 78, "?", 40)),
      3: svg(
        360,
        345,
        crach(80, 76, 1.05) +
          tx(80, 136, "vale pouco tempo", 15.5) +
          seta("M130 80H222") +
          apaga(crach(280, 76, 1.05)) +
          errado(312, 44, 1.2) +
          tx(280, 136, "venceu", 15.5) +
          seta("M284 148C288 186 280 208 264 218") +
          "<g>" +
          pa("M106 194H254V212a11 11 0 0 0 0 22V252H106V234a11 11 0 0 0 0 -22Z", AM, borda) +
          tx(180, 219, "vale-troca", 18) +
          tx(180, 240, "refresh token", 15.5, "middle", "leve") +
          "</g>" +
          seta("M98 224C54 216 50 184 62 150", "z") +
          mao(180, 292, "pega um crachá novo") +
          mao(180, 322, "sem pedir a senha outra vez", "z"),
      ),
      4: svg(
        360,
        345,
        mao(180, 26, "uma camada por cima") +
          seta("M180 34V54") +
          r(20, 62, 320, 106, AM, 16, borda) +
          cart(88, 115, 0.92) +
          tx(152, 108, "OpenID Connect", 20, "start") +
          tx(152, 134, "quem é a pessoa", 16, "start", "leve") +
          r(20, 178, 320, 106, W, 16, borda) +
          crach(80, 240, 0.82, "crachá", LI) +
          tx(152, 224, "OAuth 2.0", 20, "start") +
          tx(152, 250, "o que o app pode", 16, "start", "leve") +
          seta("M180 318V294", "z") +
          mao(180, 338, "a base continua embaixo", "z"),
      ),
      5: svg(
        360,
        345,
        lado(6, 334, 8, 168) +
          lado(6, 334, 184, 168) +
          crach(92, 78) +
          tx(92, 136, "token de acesso", 17) +
          seta("M92 150V176") +
          cartao(20, 184, 144, 58, "autorização", "o que pode", VE) +
          mao(92, 280, "OAuth 2.0") +
          mao(92, 312, "crachá") +
          cart(268, 80) +
          tx(268, 136, "ID token", 17) +
          seta("M268 150V176") +
          cartao(196, 184, 144, 58, "autenticação", "quem é", AM) +
          mao(268, 280, "OpenID Connect", "z") +
          mao(268, 312, "carteirinha", "z"),
      ),
      6: svg(
        360,
        170,
        tela(
          18,
          14,
          222,
          128,
          tx(129, 66, "Padaria da Ana", 17) +
            r(32, 82, 194, 42, AM, 10, borda) +
            tx(129, 109, "Entrar com a conta", 17),
        ) + betoFeliz(300, 92, 0.95),
      ),
    },
  },
  umlogin: {
    cor: "seg",
    sei: [
      "login único, o SSO",
      "provedor de identidade",
      "provedor de serviço",
      "SAML e XML",
      "JWT e JSON",
      "logout global",
    ],
    capa: svg(
      360,
      300,
      halo +
        g("translate(180 150) scale(1.9)", FIG.chave) +
        (
          [
            ["vendas", 76, 60],
            ["estoque", 180, 34],
            ["e-mail", 284, 60],
          ] as const
        )
          .map(([t, x, y]) => cartao(x - 46, y, 92, 42, t, "", W, 17))
          .join("") +
        ana(66, 226),
    ),
    passos: {
      1: svg(
        360,
        270,
        lado(6, 258) +
          ana(64, 118, 0.95) +
          tx(64, 210, "uma senha", 17) +
          seta("M112 118H148") +
          cad(180, 112, 1.3) +
          (
            [
              ["vendas", 52],
              ["estoque", 118],
              ["e-mail", 184],
            ] as const
          )
            .map(([t, y]) => seta(`M212 118L236 ${y}`, "z") + cartao(246, y - 22, 92, 44, t, "", W, 17))
            .join("") +
          mao(180, 242, "digitou só uma vez", "z"),
      ),
      3: svg(
        360,
        180,
        ana(52, 92, 0.9) +
          seta("M92 80H118") +
          tela(124, 36, 112, 92, tx(180, 84, "Entrar", 17) + r(138, 94, 84, 24, LI, 6) + tx(180, 113, "••••", 17)) +
          seta("M242 80H266", "z") +
          cartao(274, 56, 74, 46, "estoque", "", W, 16),
      ),
      4: svg(
        360,
        250,
        lado(6, 238) +
          cad(56, 100, 1.3) +
          tx(56, 168, "confere", 17) +
          seta("M90 102H114") +
          doc(180, 100, "", 1.05) +
          `<text x="180" y="84" font-size="15.500" text-anchor="middle" style="font-family:Consolas,monospace">&lt;nome&gt;</text>` +
          seta("M236 102H258", "z") +
          cartao(266, 78, 74, 48, "estoque", "", W, 16) +
          tx(303, 168, "confia", 17) +
          tx(180, 204, "asserção", 18) +
          mao(180, 230, "o provedor afirma: é a Ana", "z"),
      ),
      6: svg(
        360,
        160,
        cad(60, 74, 1.3) +
          seta("M98 78H128") +
          doc(186, 78, "?", 0.85, 0, 40) +
          seta("M236 78H264") +
          cartao(268, 54, 82, 48, "estoque", "", W, 17),
      ),
      8: svg(
        360,
        176,
        pc(120, 74, 2.3) +
          ["vendas", "estoque", "e-mail"]
            .map((t, i) => cartao(208, 14 + i * 50, 92, 40, t, "", W, 16) + certo(300, 18 + i * 50, 0.8))
            .join(""),
      ),
    },
  },
  fator2: {
    cor: "seg",
    sei: ["MFA e 2FA", "push", "token de hardware", "phishing", "FIDO2 e WebAuthn", "biometria", "modelo biométrico"],
    capa: svg(360, 300, halo + fone(180, 146, 1.7, "") + certo(180, 146, 1.7) + golpista(66, 226) + ana(294, 226)),
    passos: {
      3: svg(
        360,
        170,
        fone(110, 86, 1.35, "") +
          r(150, 34, 176, 92, W, 14, borda) +
          tx(238, 66, "É você entrando?", 17) +
          r(166, 80, 70, 32, VE, 8, borda) +
          tx(201, 102, "sim", 17) +
          r(244, 80, 66, 32, CO, 8, borda) +
          tx(277, 102, "não", 17),
      ),
      5: svg(
        360,
        170,
        tela(20, 22, 180, 116, tx(110, 74, "Banco", 21) + r(40, 88, 140, 32, LI, 8) + tx(110, 111, "••••", 20)) +
          golpista(284, 92),
      ),
      8: svg(
        360,
        170,
        caio(76, 88) +
          seta("M128 92H164") +
          r(176, 30, 116, 112, TI, 16) +
          r(188, 42, 92, 88, "#d9e0ff", 8) +
          digital(234, 86, 1.5),
      ),
    },
  },
};
