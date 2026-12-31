import type { CoverSpec } from "../covers";
import { pronta } from "../covers";
import { cru, halo, lado } from "../layouts";
import { banco, bolo, cad, cartao, tela } from "../objects";
import { AM, CO, CZ, LI, TI, VD, W } from "../palette";
import { ana, beto, golpista } from "../people";
import { balao, borda, mao, r, seta, svg, tx } from "../shapes";
import type { Scene } from "../../types";

/* Desenhos grandes. SCENES[id da aula] = { cor, capa, sei, passos: {nº do passo: desenho}, figs, jeitos } */
/* aulas em que só a capa é própria: [cor, o que você reconhece, figuras do meio, pessoa da esquerda, pessoa da direita] */
const covers: Record<string, CoverSpec> = {
  muralha: ["seg", ["firewall", "WAF", "IDS avisa", "IPS bloqueia"], ["escudo"], "betoPadeiro", "golpista"],
  vigia: ["seg", ["assinatura", "heurística", "EDR e XDR", "SIEM e SOAR"], ["lupa"], "caio", "ana"],
  tunel: ["seg", ["NAT", "proxy", "VPN", "IPsec túnel e transporte", "DNSSEC"], ["cad"], "ana", "beto"],
  isca: ["seg", ["SPF", "DKIM", "DMARC", "spear phishing", "whaling", "zero-day"], ["env"], "golpista", "ana"],
  wifiseg: ["seg", ["WEP", "WPA2 com AES", "WPA3 com SAE", "802.1X", "RADIUS"], ["wifi"], "beto", "golpista"],
  enxurrada: [
    "seg",
    ["DoS e DDoS", "botnet", "SYN flood", "UDP flood", "disponibilidade"],
    ["grupo"],
    "golpista",
    "caioTriste",
  ],
  disfarce: [
    "seg",
    ["sniffer", "traffic shaping", "spoofing", "MAC flooding", "DNS poisoning"],
    ["sombra"],
    "golpista",
    "ana",
  ],
  transborda: [
    "seg",
    ["buffer", "pilha", "endereço de retorno", "conferir o tamanho"],
    ["=copo"],
    "caioTriste",
    "golpista",
  ],
  manual: ["seg", ["tática", "técnica", "procedimento", "APT"], ["caderno"], "caio", "golpista"],
  pais: ["seg", ["PNCiber 2023", "E-Ciber 2025", "CNCiber", "4 eixos"], ["escudo"], "ana", "caio"],
  governo: ["seg", ["PNSI 2025", "GSI coordena", "PPSI", "diagnóstico e plano"], ["predio"], "ana", "caio"],
};
export const scenes: Record<string, Scene> = {
  ...Object.fromEntries(Object.entries(covers).map(([k, c]) => [k, pronta(c)])),
  injecao: {
    cor: "seg",
    sei: ["SQL injection", "consulta parametrizada", "XSS", "script no navegador"],
    capa: svg(
      360,
      300,
      halo +
        tela(
          92,
          60,
          180,
          142,
          tx(182, 106, "Entrar", 20) +
            r(110, 118, 144, 30, CZ, 7) +
            r(110, 156, 144, 30, CZ, 7) +
            tx(120, 139, "ana'--", 17, "start") +
            tx(120, 178, "••••", 20, "start"),
        ) +
        golpista(70, 226) +
        banco(290, 232, 1.15),
    ),
    passos: {
      1:
        svg(
          360,
          190,
          ana(50, 100, 0.85) +
            tela(
              102,
              24,
              142,
              130,
              tx(173, 66, "Entrar", 17) +
                r(114, 76, 118, 30, AM, 7) +
                tx(173, 97, "ana", 17) +
                r(114, 114, 118, 30, LI, 7) +
                tx(173, 135, "1234", 17),
            ) +
            seta("M250 90H274") +
            banco(316, 92, 0.9),
        ) +
        cru(["<i>SELECT</i> * <i>FROM</i> clientes"], ["<i>WHERE</i>"], ["nome='ana' <i>AND</i> senha='1234'", "on"]),
      2:
        svg(
          360,
          178,
          golpista(62, 62, 0.95) +
            tela(130, 20, 206, 86, r(144, 52, 178, 40, CO, 8, borda) + tx(233, 79, "ana'--", 21)) +
            mao(150, 160, "a aspa fecha") +
            mao(280, 160, "-- para a leitura", "z") +
            seta("M196 142L224 100") +
            seta("M284 142L262 100", "z"),
        ) +
        `<div class="bcod"><div class="cod"><span><i>SELECT</i> * <i>FROM</i> clientes</span><span><i>WHERE</i></span><span class="on">nome='ana'<u>--</u><em>' AND senha='x'</em></span></div></div>`,
      3: svg(360, 130, golpista(120, 56, 0.95) + banco(250, 66, 1)) + cru(["nome='rui'-- ' AND senha='9'"]),
      4: svg(
        360,
        345,
        cartao(24, 10, 312, 56, "nome = ? e senha = ?", "", W, 20) +
          mao(180, 98, "a pergunta vai pronta") +
          seta("M180 108V134") +
          r(66, 144, 228, 78, "#e7fbf5", 14, `stroke="${VD}" stroke-width="6"`) +
          tx(180, 191, "ana'--", 24) +
          cad(294, 150, 0.9) +
          mao(180, 252, "aqui dentro é só texto", "z") +
          banco(92, 298, 0.72) +
          balao(150, 272, 178, "não achei ninguém"),
      ),
      5: svg(
        360,
        352,
        golpista(52, 74, 0.85) +
          seta("M98 70H124") +
          tela(
            132,
            16,
            214,
            118,
            tx(239, 60, "Site da Ana", 17) +
              r(146, 74, 186, 44, TI, 8) +
              `<text x="239" y="101" font-size="15.500" text-anchor="middle" style="fill:#fff;font-family:Consolas,monospace">adorei! &lt;script&gt;</text>`,
          ) +
          mao(76, 160, "deixa um recado") +
          seta("M222 142V174") +
          mao(234, 164, "o site mostra", "z", "start") +
          tela(
            132,
            184,
            214,
            104,
            tx(239, 226, "navegador do Beto", 17) +
              r(156, 238, 166, 36, CO, 8, borda) +
              tx(239, 262, "roda o script", 17),
          ) +
          beto(60, 226, 0.85) +
          mao(180, 330, "quem sofre é quem visita"),
      ),
      6: svg(
        360,
        345,
        lado(6, 334, 8, 168) +
          lado(6, 334, 184, 168) +
          tx(92, 40, "SQL injection", 18) +
          seta("M92 52V80") +
          banco(92, 136, 1.05) +
          tx(92, 214, "quem lê é o banco", 15.5) +
          mao(92, 266, "defesa:") +
          mao(92, 292, "caixa separada") +
          tx(268, 40, "XSS", 18) +
          seta("M268 52V80") +
          tela(212, 90, 112, 86, tx(268, 146, "&lt;script&gt;", 16)) +
          tx(268, 214, "é o navegador", 15.5) +
          mao(268, 266, "defesa: mostrar", "z") +
          mao(268, 292, "como texto", "z"),
      ),
      7: svg(
        360,
        180,
        tela(
          16,
          14,
          220,
          136,
          bolo(64, 88, 0.62) +
            tx(164, 66, "★★★★★", 17) +
            r(108, 82, 114, 44, TI, 8) +
            `<text x="165" y="109" font-size="16" text-anchor="middle" style="fill:#fff;font-family:Consolas,monospace">&lt;script&gt;</text>`,
        ) + beto(296, 92, 0.95),
      ),
    },
  },
};
