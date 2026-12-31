import { gsap } from "gsap";
import { ATOS } from "../animation/acts";
import { MOVES as M } from "../animation/ritmo";
import { bolo, certo, env, fone } from "../drawings/objects";
import { C } from "../drawings/palette";
import { ana, beto, betoFeliz } from "../drawings/people";
import { borda, ci, g, li, pa, r, tx } from "../drawings/shapes";
import type { Query, Story, Timeline } from "../types";

/* Histórias animadas de Proteção de dados e ambiente digital. Guia: docs/lesson-guide.md */

export const stories: Record<string, Story> = {};

/* ---------- bases: o bolo do Beto (exemplo aprovado; feito com desenhos próprios) ---------- */
{
  const p = (c: string, x: string) => `<g class="${c}">${x}</g>`;
  const dedo = p(
    "dedo",
    pa("M-9 6a9 9 0 0 1 18 0V34L30 40Q38 44 36 54L30 86H-14L-30 52Q-32 42 -22 42L-9 50Z", "#efb58b", borda),
  );
  /* celular grande: a página rola por trás e o aviso fica preso no pé */
  const celular = (id: string, pagina: string, frente = "") =>
    r(84, 4, 192, 262, C.TI, 24) +
    `<clipPath id="${id}"><rect x="93" y="16" width="174" height="250" rx="14"/></clipPath><g clip-path="url(#${id})">` +
    r(93, 16, 174, 250, "#fff") +
    p("pagina", pagina) +
    r(93, 16, 174, 34, C.VE) +
    tx(180, 39, "Padaria da Ana", 17) +
    frente +
    "</g>";
  const produto = (k: number, y: number, preco: string) =>
    p("item i" + k, r(103, y, 154, 78, C.CZ, 12) + bolo(150, y + 46, 0.72) + tx(222, y + 48, preco, 17));
  const loja3 =
    produto(1, 58, "R$ 60") + produto(2, 144, "R$ 75") + produto(3, 230, "R$ 90") + produto(4, 316, "R$ 85");
  const aviso = p(
    "aviso",
    r(97, 176, 166, 76, C.AM, 12, borda) +
      ["Se continuar no site,", "você aceita o uso dos", "seus dados para tudo."]
        .map((t, k) => tx(180, 199 + k * 20, t, 15))
        .join(""),
  );
  const predios = [
    [0, 60],
    [44, 90],
    [92, 50],
    [130, 104],
    [186, 72],
    [236, 96],
    [286, 58],
    [330, 84],
  ]
    .map(
      ([x, h], k) =>
        r(x, 150 - h, 38, h, k % 2 ? "#8fc9ef" : "#a9d8f5") +
        [0, 1].map(a => r(x + 9 + a * 13, 160 - h, 7, 9, "#fff")).join(""),
    )
    .join("");
  const balaoF = (x: number, y: number, w: number, ls: string[], lado: number) =>
    pa(
      `M${x + 18} ${y}H${x + w - 18}Q${x + w} ${y} ${x + w} ${y + 18}V${y + ls.length * 22 + 6}Q${x + w} ${y + ls.length * 22 + 24} ${x + w - 18} ${y + ls.length * 22 + 24}H${lado + 26}L${lado} ${y + ls.length * 22 + 44}L${lado + 4} ${y + ls.length * 22 + 24}H${x + 18}Q${x} ${y + ls.length * 22 + 24} ${x} ${y + ls.length * 22 + 6}V${y + 18}Q${x} ${y} ${x + 18} ${y}Z`,
      "#fff",
      borda,
    ) + ls.map((t, k) => tx(x + w / 2, y + 28 + k * 22, t, 17)).join("");

  const antes4 = [
    {
      fala: "Amanhã é aniversário da filha do Beto. Falta o bolo!",
      desenho:
        r(8, 6, 344, 240, C.CLARO, 22) +
        `<clipPath id="jan"><rect x="24" y="36" width="312" height="114" rx="14"/></clipPath><g clip-path="url(#jan)">` +
        r(24, 36, 312, 114, "#dff2fd") +
        p("rua", predios + g("translate(372 0)", predios)) +
        "</g>" +
        r(24, 36, 312, 114, "none", 14, borda) +
        li("M8 22H352", C.TI, 6) +
        [70, 110, 290].map(x => p("alca", li(`M${x} 22V46`, C.TI, 4) + ci(x, 56, 10, "none", borda))).join("") +
        r(60, 128, 132, 130, C.AZ, 24) +
        p("beto", betoFeliz(126, 164, 1.16)) +
        p("bolha1", ci(178, 138, 5, "#fff", borda)) +
        p("bolha2", ci(194, 124, 8, "#fff", borda)) +
        p("ideia", `<ellipse cx="266" cy="96" rx="68" ry="48" fill="#fff" ${borda}/>` + bolo(266, 104, 0.86)),
      move(tl: Timeline, q: Query) {
        gsap.to(q(".rua"), { x: -372, duration: 9, repeat: -1, ease: "none" });
        M.balanca(q(".beto"));
        gsap.fromTo(
          q(".alca"),
          { rotation: -7 },
          { rotation: 7, transformOrigin: "50% 0%", duration: 0.8, yoyo: true, repeat: -1, ease: "sine.inOut" },
        );
        M.surge(tl, q(".bolha1"), 1.1);
        M.surge(tl, q(".bolha2"), 1.3);
        M.surge(tl, q(".ideia"), 1.5, { duration: 0.6 });
      },
    },
    {
      fala: "Pelo celular, ele abre o site da Padaria da Ana.",
      desenho: p("cel", celular("t1", loja3)),
      move(tl: Timeline, q: Query) {
        tl.from(q(".cel"), { y: 260, duration: 0.7, ease: "power3.out" }, 0);
        q(".item").forEach((e, k) => M.surge(tl, e, 0.8 + k * 0.28));
      },
    },
    {
      fala: "No pé da página, aparece um aviso.",
      desenho: celular("t2", loja3, r(93, 50, 174, 216, C.TI, 0, 'class="sombra" opacity=".45"') + aviso),
      move(tl: Timeline, q: Query) {
        tl.from(q(".sombra"), { opacity: 0, duration: 0.5 }, 0.5);
        tl.from(q(".aviso"), { y: 110, duration: 0.7, ease: "back.out(1.3)" }, 0.5);
        tl.to(q(".aviso"), { scale: 1.05, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 1 }, 1.8);
        tl.to({}, { duration: 2.4 }, 2.4);
      },
    },
    {
      fala: "Beto rola a página, escolhe um bolo e paga.",
      desenho:
        celular(
          "t3",
          loja3 +
            p("sel", r(103, 230, 154, 78, "none", 12, `stroke="${C.VD}" stroke-width="5"`) + certo(250, 238, 0.95)),
          aviso,
        ) + p("mao", g("translate(236 150)", dedo)),
      move(tl: Timeline, q: Query) {
        tl.from(q(".mao"), { x: 140, y: 60, opacity: 0, duration: 0.6, ease: "power2.out" }, 0.2);
        tl.to(q(".mao"), { y: -56, duration: 0.7, ease: "power2.inOut" }, 1)
          .to(q(".pagina"), { y: -86, duration: 0.75, ease: "power2.out" }, 1.05)
          .to(q(".mao"), { y: 0, duration: 0.45 }, 1.8)
          .to(q(".mao"), { y: -56, duration: 0.7, ease: "power2.inOut" }, 2.3)
          .to(q(".pagina"), { y: -160, duration: 0.75, ease: "power2.out" }, 2.35)
          .to(q(".mao"), { x: -42, y: -28, duration: 0.5 }, 3.2);
        M.toca(tl, q(".dedo"), 3.8);
        M.surge(tl, q(".sel"), 3.95);
      },
    },
    {
      fala: "A festa foi ótima. Passa um mês.",
      desenho:
        r(110, 34, 140, 190, "#fff", 16, borda) +
        pa("M110 78V50Q110 34 126 34H234Q250 34 250 50V78Z", C.VM, borda) +
        li("M146 24V48M214 24V48", C.TI, 7) +
        ["1", "7", "15", "30"]
          .map(n =>
            p(
              "dia",
              r(122, 88, 116, 126, "#fff") +
                tx(180, 158, n, 70) +
                tx(180, 202, n === "1" ? "dia depois" : "dias depois", 17),
            ),
          )
          .join(""),
      move(tl: Timeline, q: Query) {
        q(".dia").forEach((e, k) => {
          if (k) tl.from(e, { y: -46, opacity: 0, duration: 0.32, ease: "power2.in" }, 0.8 + k * 0.75);
          if (k < 3) tl.to(e, { y: 30, opacity: 0, duration: 0.3 }, 0.8 + (k + 1) * 0.75);
        });
      },
    },
    {
      fala: "Chega propaganda de uma loja que ele não conhece.",
      desenho:
        p("alegre", betoFeliz(104, 128, 1.35)) +
        p("bravo", beto(104, 128, 1.35)) +
        g("translate(188 196)", fone(0, 0, 0.95, "") + env(0, -2, 0.5)) +
        [
          [262, 62],
          [308, 122],
          [246, 150],
        ]
          .map(([x, y]) => p("carta", env(x, y, 0.95) + ci(x + 34, y - 22, 9, C.VM, borda)))
          .join("") +
        p(
          "oferta",
          r(196, 20, 150, 74, C.CO, 12, borda) + tx(271, 51, "SÓ HOJE!", 21) + tx(271, 77, "Zé Móveis", 15.5),
        ),
      move(tl: Timeline, q: Query) {
        tl.set(q(".bravo"), { opacity: 0 }, 0);
        q(".carta").forEach((e, k) =>
          tl.from(
            e,
            {
              x: 170,
              y: -50,
              rotation: 50,
              opacity: 0,
              transformOrigin: "50% 50%",
              duration: 0.6,
              ease: "power2.out",
            },
            0.4 + k * 0.4,
          ),
        );
        M.surge(tl, q(".oferta"), 1.9, { duration: 0.5 });
        tl.set(q(".bravo"), { opacity: 1 }, 2.3)
          .set(q(".alegre"), { opacity: 0 }, 2.3)
          .fromTo(q(".bravo"), { y: -5 }, { y: 0, duration: 0.4, ease: "bounce.out" }, 2.3);
      },
    },
    {
      fala: "Beto reclama, e a padaria se explica.",
      desenho:
        p("esq", beto(80, 172, 1.12)) +
        p("dir", ana(286, 172, 1.12)) +
        p("diz1", balaoF(12, 10, 150, ["Quem deu meu", "e-mail a eles?"], 74)) +
        p("diz2", balaoF(172, 10, 180, ["Você continuou no", "site. Então aceitou."], 262)),
      move(tl: Timeline, q: Query) {
        tl.from(q(".esq"), { x: -120, duration: 0.5, ease: "power2.out" }, 0).from(
          q(".dir"),
          { x: 120, duration: 0.5, ease: "power2.out" },
          0,
        );
        M.surge(tl, q(".diz1"), 0.7, { transformOrigin: "40% 100%" });
        M.surge(tl, q(".diz2"), 2.4, { transformOrigin: "50% 100%" });
        tl.to({}, { duration: 1.6 }, 3);
      },
    },
  ];
  const depois4 = [
    {
      fala: "O certo: dizer para quê e deixar o Beto escolher.",
      desenho:
        celular(
          "t4",
          "",
          tx(180, 84, "Posso mandar", 17) +
            tx(180, 106, "ofertas de bolo", 17) +
            tx(180, 128, "para o seu e-mail?", 17) +
            p("sim", r(105, 146, 150, 42, "#fff", 12, borda) + tx(180, 173, "Quero", 18)) +
            p("nao", r(105, 198, 150, 42, "#fff", 12, borda) + tx(180, 225, "Não quero", 18)) +
            p("marca", r(105, 146, 150, 42, C.VE, 12, borda) + tx(180, 173, "Quero", 18) + certo(250, 148, 0.95)),
        ) + p("mao", g("translate(222 172)", dedo)),
      move(tl: Timeline, q: Query) {
        M.surge(tl, q(".sim"), 0.4);
        M.surge(tl, q(".nao"), 0.65);
        tl.from(q(".mao"), { x: 130, y: 60, opacity: 0, duration: 0.7, ease: "power2.out" }, 1.8);
        M.toca(tl, q(".dedo"), 2.6);
        tl.from(q(".marca"), { opacity: 0, duration: 0.15 }, 2.75);
      },
    },
  ];
  /* o resto da aula: a primeira encomenda, antes do aniversário, e o que veio depois */
  stories.bases = {
    antes: {
      1: [
        ATOS.conversa({
          fala: "A Padaria da Ana começou a entregar bolos em casa.",
          fundo: "padaria",
          esq: "ana",
          diz: [["esq", "Agora a gente entrega!"]],
        }),
        ATOS.pensa({
          fala: "Beto quer um bolo para o almoço de domingo, sem sair de casa.",
          fundo: "casa",
          quem: "betoFeliz",
          ideia: "bolo",
        }),
        ATOS.celular({
          fala: "Pelo celular, ele faz o primeiro pedido.",
          titulo: "Seu pedido",
          campos: [
            ["Endereço", "Rua das Flores 9"],
            ["Telefone", "9 8888-0000"],
            ["E-mail", "beto@exemplo"],
          ],
        }),
        ATOS.pensa({
          fala: "Ana fica na dúvida: para usar isso, tem de pedir licença ao Beto?",
          fundo: "padaria",
          quem: "ana",
          ideia: "=posso usar?",
        }),
      ],
      2: [
        ATOS.passa({
          fala: "No domingo, Ana usa o endereço para levar o bolo até Beto.",
          de: ["ana", "Ana"],
          meio: ["carro", "entrega"],
          para: ["betoFeliz", "Beto"],
          coisa: "bolo",
        }),
      ],
      3: [
        ATOS.conversa({
          fala: "Dias depois, o dono de uma loja de móveis procura Ana.",
          fundo: "padaria",
          esq: "ana",
          dir: "jovem",
          diz: [
            ["dir", "Me passa os e-mails?"],
            ["esq", "Vou pensar..."],
          ],
        }),
      ],
      4: antes4,
      5: [
        ATOS.conversa({
          fala: "No jeito certo, Beto disse “Quero”. Semanas depois, cansa das ofertas.",
          fundo: "casa",
          esq: "beto",
          diz: [["esq", "Chega! Não quero mais ofertas."]],
        }),
      ],
      6: [
        ATOS.pensa({
          fala: "A padaria vai mudar de rua. Ana quer avisar os clientes antigos.",
          fundo: "rua",
          quem: "ana",
          ideia: "loja",
        }),
      ],
      8: [
        ATOS.pensa({
          fala: "Agora é a Ana que precisa de ajuda: ela quer um forno novo.",
          fundo: "padaria",
          quem: "ana",
          ideia: "=forno novo",
        }),
        ATOS.conversa({
          fala: "Ela vai ao banco pedir um empréstimo.",
          fundo: "escritorio",
          esq: "ana",
          dir: "velho",
          diz: [
            ["esq", "Preciso de um empréstimo."],
            ["dir", "Vamos analisar."],
          ],
        }),
        ATOS.lista({
          fala: "Sem perguntar a ela, o banco separa até um exame de saúde.",
          titulo: "Banco: pedido da Ana",
          linhas: ["Valor do forno", "Vendas da padaria", "Exame de saúde da Ana"],
        }),
      ],
    },
    depois: { 4: depois4 },
  };
}

/* ---------- dado: a ficha da Bia na Corrida do Parque ---------- */
stories.dado = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Bia quer correr a primeira prova da vida: a Corrida do Parque.",
        fundo: "rua",
        quem: "aluna1",
        ideia: "=5 km",
      }),
      ATOS.celular({
        fala: "Para se inscrever e pagar, ela preenche uma ficha no celular.",
        titulo: "Inscrição",
        campos: [
          ["Nome", "Bia Lima"],
          ["CPF", "000.000.000-00"],
          ["Salário", "R$ 2.000"],
        ],
      }),
      ATOS.celular({
        fala: "A ficha ainda pede um exame de sangue. Bia anexa.",
        titulo: "Inscrição",
        texto: "Envie um exame de sangue recente",
        botoes: ["Anexar"],
        toque: 0,
      }),
      ATOS.conversa({
        fala: "Caio organiza a corrida e fica com as fichas.",
        fundo: "rua",
        esq: "caio",
        dir: "aluna1",
        diz: [
          ["dir", "Precisa de tudo isso?"],
          ["esq", "É para a corrida!"],
        ],
      }),
      ATOS.pensa({
        fala: "Em casa, Bia se pergunta se alguma lei protege o que ela entregou.",
        fundo: "casa",
        quem: "aluna1",
        ideia: "=tem lei?",
      }),
    ],
    3: [
      ATOS.mostra({
        fala: "O Mercado Sol, uma empresa do bairro, patrocina a corrida.",
        figs: [
          ["loja", "Mercado Sol"],
          ["caio", "Caio"],
        ],
      }),
      ATOS.lista({
        fala: "Na planilha, Caio anota quanto o mercado vendeu no mês.",
        titulo: "Patrocinador",
        linhas: ["Empresa: Mercado Sol", ["Vendeu no mês: R$ 80 mil", "on"]],
      }),
    ],
    5: [
      ATOS.passa({
        fala: "Bia envia a ficha completa para Caio.",
        de: ["aluna", "Bia"],
        para: ["caio", "Caio"],
        coisa: "doc",
      }),
      ATOS.lista({
        fala: "Caio agora tem três informações sobre ela, além do nome.",
        suporte: "papel",
        titulo: "Ficha da Bia",
        linhas: ["CPF", "Exame de sangue", "Salário"],
      }),
    ],
    7: [
      ATOS.passa({
        fala: "Um médico vai olhar os exames. Caio troca cada nome por um código.",
        de: ["caio", "Caio"],
        meio: ["pc", "troca"],
        para: ["velho", "médico"],
        coisa: "=Bia Lima",
        vira: "=C-31",
      }),
      ATOS.mostra({
        fala: "A lista de quem é cada código fica com Caio, trancada à parte.",
        figs: [
          ["caderno", "C-31 = Bia"],
          ["cad", "trancada"],
        ],
      }),
    ],
    8: [
      ATOS.conversa({
        fala: "No treino, a amiga Dani salva o número de Bia na agenda dela.",
        fundo: "rua",
        esq: "aluna2",
        dir: "aluna1",
        diz: [["esq", "Salvei para marcar treino!"]],
      }),
    ],
  },
};

/* ---------- principios: a matrícula na escola ---------- */
stories.principios = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Lúcia vai matricular o filho na escola do bairro.",
        fundo: "escola",
        esq: "aluna1",
        dir: "caio",
        diz: [
          ["esq", "Vim fazer a matrícula."],
          ["dir", "Qual é o seu e-mail?"],
        ],
      }),
      ATOS.celular({
        fala: "Caio, da secretaria, explica para que quer o e-mail.",
        titulo: "Matrícula",
        campos: [["E-mail", "lucia@exemplo"]],
        aviso: "Vamos mandar o boletim por aqui.",
      }),
      ATOS.pensa({
        fala: "Lúcia entrega, mas pensa: o que a escola pode fazer com isso?",
        fundo: "casa",
        quem: "aluna1",
        ideia: "=e depois?",
      }),
    ],
    2: [
      ATOS.passa({
        fala: "A escola passa o e-mail de Lúcia para um curso de inglês.",
        de: ["predio", "escola"],
        para: ["loja", "curso"],
        coisa: "env",
      }),
      ATOS.celular({
        fala: "Lúcia começa a receber propaganda do curso.",
        titulo: "Caixa de entrada",
        texto: "Curso de inglês: matricule já!",
      }),
    ],
    3: [
      ATOS.lista({
        fala: "Vem o passeio da turma, com uma ficha para os pais.",
        fundo: "escola",
        suporte: "papel",
        titulo: "Passeio ao museu",
        linhas: ["Nome do aluno", "Telefone de emergência", ["Salário da mãe", "on"], ["Nome dos avós", "on"]],
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Lúcia volta à secretaria.",
        fundo: "escola",
        esq: "aluna1",
        dir: "caio",
        diz: [["esq", "O que vocês têm sobre mim?"]],
      }),
    ],
    6: [
      ATOS.mostra({
        fala: "A secretaria tranca o arquivo e testa quem consegue abrir.",
        figs: [
          ["cad", "arquivo trancado"],
          ["chave", "quem tem a chave"],
        ],
      }),
      ATOS.lista({
        fala: "E anota tudo, para mostrar que funciona.",
        titulo: "Registro de cuidados",
        linhas: [
          ["Teste das senhas", "ok"],
          ["Cópia de segurança", "ok"],
          ["Treino da equipe", "ok"],
        ],
      }),
    ],
  },
};

/* ---------- direitos: Léo e o aplicativo de entrega ---------- */
stories.direitos = {
  antes: {
    1: [
      ATOS.celular({
        fala: "Léo pede o jantar pelo mesmo aplicativo há um ano.",
        titulo: "Entrega Já",
        itens: [
          ["pao", "lanche"],
          ["bolo", "doce"],
        ],
        toque: 0,
      }),
      ATOS.celular({
        fala: "Um dia, o aplicativo mostra o endereço novo dele. Léo não o cadastrou.",
        titulo: "Entrega Já",
        campos: [
          ["Nome", "Leu Santos"],
          ["Endereço", "Rua Nova, 30"],
        ],
      }),
      ATOS.pensa({
        fala: "Até o nome está errado. O que mais sabem sobre ele?",
        fundo: "casa",
        quem: "jovem",
        ideia: "=o que têm?",
      }),
    ],
    3: [
      ATOS.pensa({
        fala: "Léo quer descobrir de onde veio o endereço e para que serve.",
        fundo: "casa",
        quem: "jovem",
        ideia: "=de onde?",
      }),
    ],
    4: [
      ATOS.passa({
        fala: "Léo decide ir para outro aplicativo e quer levar o histórico.",
        de: ["fone", "Entrega Já"],
        para: ["fone", "outro app"],
        coisa: "doc",
      }),
    ],
    5: [
      ATOS.celular({
        fala: "Antes de sair, ele pede para pagar no fim do mês. A resposta vem na hora.",
        titulo: "Entrega Já",
        texto: "Pedido negado pelo sistema automático.",
      }),
    ],
    7: [
      ATOS.celular({
        fala: "Léo tinha deixado o aplicativo usar os dados dele para mandar cupons.",
        titulo: "Entrega Já",
        texto: "Quer receber cupons?",
        botoes: ["Sim", "Não"],
        toque: 0,
      }),
      ATOS.tempo({
        fala: "Meses depois, ele se cansa.",
        marcos: [
          ["1", "mês depois"],
          ["6", "meses depois"],
        ],
      }),
      ATOS.conversa({
        fala: "Ele avisa que não quer mais. Não pede nada além disso.",
        fundo: "casa",
        esq: "jovem",
        diz: [["esq", "Não autorizo mais!"]],
      }),
    ],
  },
};

/* ---------- papeis: a academia da Marta ---------- */
stories.papeis = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "A academia de Marta vai mudar os horários das aulas.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "jovem",
        diz: [["esq", "Temos de avisar os alunos."]],
      }),
      ATOS.conversa({
        fala: "Marta contrata a empresa de Caio para mandar as mensagens.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "caio",
        diz: [
          ["esq", "Você envia?"],
          ["dir", "Deixa comigo!"],
        ],
      }),
      ATOS.pensa({
        fala: "Agora duas empresas mexem nos dados. Quem responde por quê?",
        fundo: "rua",
        quem: "jovem",
        ideia: "=quem manda?",
      }),
    ],
    2: [
      ATOS.passa({
        fala: "Marta envia os telefones dos alunos, com o recado do que fazer.",
        de: ["aluna2", "Marta"],
        para: ["caio", "Caio"],
        coisa: "doc",
      }),
    ],
    3: [
      ATOS.conversa({
        fala: "Léo, aluno da academia, quer reclamar e procura a Nina.",
        fundo: "escritorio",
        esq: "jovem",
        dir: "aluna1",
        diz: [
          ["esq", "Com quem eu falo?"],
          ["dir", "Comigo!"],
        ],
      }),
    ],
    7: [
      ATOS.passa({
        fala: "Sem a Marta saber, a empresa de Caio vende a lista de telefones.",
        de: ["caio", "Caio"],
        para: ["golpista", "comprador"],
        coisa: "doc",
        volta: "dinheiro",
      }),
      ATOS.celular({
        fala: "Os alunos passam a receber ligações de golpe.",
        titulo: "Ligação",
        texto: "“Pague sua matrícula”",
      }),
    ],
  },
};

/* ---------- incidente: a clínica da Dra. Paula ---------- */
stories.incidente = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Seu Jorge se cadastra no site da clínica da Dra. Paula.",
        fundo: "escritorio",
        esq: "velho",
        dir: "aluna2",
        diz: [
          ["esq", "Minha ficha fica segura?"],
          ["dir", "Vamos cuidar."],
        ],
      }),
      ATOS.lista({
        fala: "A clínica guarda nome, telefone, exames e senha de cada paciente.",
        fundo: "escritorio",
        titulo: "Fichas dos pacientes",
        linhas: ["Nome e telefone", "Exames", "Senha do site"],
      }),
      ATOS.pensa({
        fala: "Paula pensa: e se alguém entrar onde não deve?",
        fundo: "escritorio",
        quem: "aluna2",
        ideia: "=e se vazar?",
      }),
    ],
    3: [
      ATOS.passa({
        fala: "Um laboratório parceiro manda à clínica uma lista de pacientes.",
        de: ["predio", "laboratório"],
        para: ["hospital", "clínica"],
        coisa: "doc",
      }),
    ],
    6: [
      ATOS.mostra({
        fala: "Numa madrugada, um invasor entra no site da clínica.",
        figs: [
          ["golpista", "o invasor"],
          ["pc", "site da clínica"],
        ],
      }),
      ATOS.passa({
        fala: "Ele copia as senhas dos pacientes e vai embora.",
        de: ["pc", "o site"],
        para: ["golpista", "invasor"],
        coisa: "chave",
      }),
      ATOS.pensa({
        fala: "De manhã, Paula descobre e confirma: foram dados de pacientes.",
        fundo: "escritorio",
        quem: "aluna2",
        ideia: "=avisar!",
      }),
    ],
  },
};

/* ---------- publico: o cadastro da vacina na prefeitura ---------- */
stories.publico = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Dona Rosa quer tomar a vacina contra a gripe.",
        fundo: "rua",
        quem: "aluna2",
        ideia: "coracao",
      }),
      ATOS.celular({
        fala: "A prefeitura pede um cadastro antes de marcar o dia.",
        titulo: "Prefeitura",
        campos: [
          ["Nome", "Rosa Dias"],
          ["Endereço", "Rua do Sol, 8"],
          ["Idade", "68 anos"],
        ],
      }),
      ATOS.pensa({
        fala: "Ninguém pediu o “sim” dela. O governo pode fazer isso?",
        fundo: "casa",
        quem: "aluna2",
        ideia: "=pode?",
      }),
    ],
    3: [
      ATOS.conversa({
        fala: "O dono de uma farmácia procura a prefeitura.",
        fundo: "orgao",
        esq: "velho",
        dir: "caio",
        diz: [
          ["esq", "Quero a lista da vacina."],
          ["dir", "Para quê?"],
        ],
      }),
      ATOS.conversa({
        fala: "Ele conta o plano: mandar ofertas a quem está na lista.",
        fundo: "orgao",
        esq: "velho",
        dir: "caio",
        diz: [["esq", "Vou mandar propaganda."]],
      }),
    ],
    7: [
      ATOS.passa({
        fala: "A prefeitura contrata uma empresa de outro país para guardar os cadastros.",
        de: ["predio", "prefeitura"],
        para: ["servidor", "lá fora"],
        coisa: "doc",
      }),
    ],
  },
};

/* ---------- anpd: Nina quer trabalhar lá ---------- */
stories.anpd = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Uma loja expôs o telefone de Seu Jorge na internet.",
        fundo: "casa",
        esq: "velho",
        dir: "aluna1",
        diz: [
          ["esq", "Quem cuida disso?"],
          ["dir", "Vou descobrir."],
        ],
      }),
      ATOS.pensa({
        fala: "Nina estuda para concurso e quer entender esse órgão.",
        fundo: "casa",
        quem: "aluna1",
        ideia: "=ANPD",
      }),
      ATOS.lista({
        fala: "Ela anota as perguntas: o que é, quem manda e o que pode punir.",
        fundo: "casa",
        suporte: "papel",
        titulo: "Sobre a ANPD",
        linhas: ["O que ela é?", "Quem manda lá?", "Que castigo aplica?"],
      }),
    ],
    4: [
      ATOS.mostra({
        fala: "Nina assiste a uma votação do Conselho Diretor sobre um recurso.",
        figs: [
          ["aluna", "Nina"],
          ["doc", "o recurso"],
        ],
      }),
      ATOS.lista({
        fala: "Um diretor não vota por impedimento, e os outros se dividem.",
        titulo: "Votação do recurso",
        linhas: ["A favor: 2 votos", "Contra: 2 votos"],
      }),
    ],
    7: [
      ATOS.passa({
        fala: "Uma prefeitura publica sem querer os dados de moradores.",
        de: ["predio", "prefeitura"],
        para: ["grupo", "todo mundo"],
        coisa: "doc",
      }),
      ATOS.conversa({
        fala: "Jorge pergunta a Nina o que pode acontecer com a prefeitura.",
        fundo: "casa",
        esq: "velho",
        dir: "aluna1",
        diz: [["esq", "Ela vai levar multa?"]],
      }),
    ],
  },
};

/* ---------- crianca: Duda e o joguinho ---------- */
stories.crianca = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Duda, de 10 anos, quer jogar “Reino dos Gatos” no celular.",
        fundo: "casa",
        quem: "aluna1",
        ideia: "fone",
      }),
      ATOS.celular({
        fala: "O jogo pede várias informações antes de começar.",
        titulo: "Reino dos Gatos",
        campos: [
          ["Nome completo", ""],
          ["Escola", ""],
          ["Telefone", ""],
        ],
      }),
      ATOS.conversa({
        fala: "A mãe, Carla, se preocupa.",
        fundo: "casa",
        esq: "aluna2",
        dir: "aluna1",
        diz: [
          ["dir", "Posso jogar?"],
          ["esq", "Deixa eu ver."],
        ],
      }),
      ATOS.pensa({
        fala: "Que proteção a lei dá a quem ainda é criança?",
        fundo: "casa",
        quem: "aluna2",
        ideia: "=e a Duda?",
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Léo, o irmão de 15 anos, usa uma rede social de outro país.",
        titulo: "Rede social",
        texto: "Aviso: só para maiores de 18",
      }),
      ATOS.mostra({
        fala: "Muitos colegas dele entram nela sem nenhuma dificuldade.",
        figs: [
          ["jovem", "Léo"],
          ["grupo", "os colegas"],
          ["fone", "a rede"],
        ],
      }),
    ],
    7: [
      ATOS.celular({
        fala: "No jogo da Duda aparece uma nova exigência.",
        titulo: "Reino dos Gatos",
        texto: "Sem endereço, sem jogo!",
        botoes: ["Continuar"],
      }),
      ATOS.pensa({
        fala: "O jogo só move gatos na tela: não usa endereço em nada.",
        fundo: "casa",
        quem: "aluna2",
        ideia: "casa",
      }),
    ],
  },
};

/* ---------- padrao: Léo não larga o celular ---------- */
stories.padrao = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "São 23 horas, e Léo continua no celular.",
        fundo: "casa",
        esq: "aluna2",
        dir: "jovem",
        diz: [
          ["esq", "Vai dormir, filho!"],
          ["dir", "Só mais um!"],
        ],
      }),
      ATOS.celular({
        fala: "Um vídeo acaba e outro já começa sozinho.",
        titulo: "Vídeos",
        texto: "Próximo vídeo em 3, 2, 1...",
      }),
      ATOS.pensa({
        fala: "A mãe se pergunta se o aplicativo pode ser feito para prender.",
        fundo: "casa",
        quem: "aluna2",
        ideia: "=pode isso?",
      }),
    ],
    3: [
      ATOS.celular({
        fala: "Léo, de 15 anos, instala um aplicativo de fotos e cria a conta.",
        titulo: "Fotos",
        campos: [
          ["Apelido", "leo_15"],
          ["Idade", "15"],
        ],
      }),
    ],
    8: [
      ATOS.celular({
        fala: "Na loja de aplicativos, Léo pede um jogo novo.",
        titulo: "Loja",
        texto: "Aguardando seus pais",
        botoes: ["Pedir"],
        toque: 0,
      }),
      ATOS.tempo({
        fala: "A mãe não vê o aviso. Os dias passam.",
        marcos: [
          ["1", "dia depois"],
          ["3", "dias depois"],
        ],
      }),
    ],
  },
};

/* ---------- idade: Rafa e o botão dos 18 ---------- */
stories.idade = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Rafa, de 15 anos, vê um anúncio e fica curioso.",
        fundo: "onibus",
        quem: "jovem",
        ideia: "=aposta?",
      }),
      ATOS.celular({
        fala: "O site pergunta a idade antes de abrir.",
        titulo: "Bem-vindo",
        texto: "Qual é a sua idade?",
      }),
      ATOS.pensa({
        fala: "Como um site pode saber a idade de quem está do outro lado?",
        fundo: "casa",
        quem: "aluna2",
        ideia: "=quem é?",
      }),
    ],
    3: [
      ATOS.celular({
        fala: "Rafa abre um site de apostas e vê esta tela.",
        titulo: "Apostas",
        texto: "Só para adultos",
        botoes: ["Tenho 18+"],
        toque: 0,
      }),
    ],
    7: [
      ATOS.conversa({
        fala: "Na casa de Duda, a mãe liga a supervisão no jogo da filha.",
        fundo: "casa",
        esq: "aluna2",
        dir: "aluna1",
        diz: [["esq", "Liguei o controle."]],
      }),
      ATOS.pensa({
        fala: "E a Duda: o jogo deve contar a ela que o controle está ligado?",
        fundo: "casa",
        quem: "aluna1",
        ideia: "=e eu?",
      }),
    ],
  },
};

/* ---------- jogos: Nina na rede social ---------- */
stories.jogos = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Nina, de 15 anos, quer entrar na mesma rede dos colegas.",
        fundo: "escola",
        quem: "aluna1",
        ideia: "grupo",
      }),
      ATOS.celular({
        fala: "Ela começa a criar a conta.",
        titulo: "Criar conta",
        campos: [
          ["Apelido", "nina.15"],
          ["Idade", "15"],
        ],
      }),
      ATOS.pensa({
        fala: "A mãe pensa no que a rede pode e não pode fazer com a filha.",
        fundo: "casa",
        quem: "aluna2",
        ideia: "=e a Nina?",
      }),
    ],
    3: [
      ATOS.celular({
        fala: "Nina perde a partida e escreve um desabafo.",
        titulo: "Minha rede",
        texto: "Que dia ruim. Quero sumir de tudo.",
      }),
      ATOS.passa({
        fala: "O aplicativo lê o humor dela e escolhe qual anúncio mostrar.",
        de: ["aluna", "Nina triste"],
        meio: ["pc", "aplicativo"],
        para: ["loja", "anúncio"],
        coisa: "coracao",
      }),
    ],
    6: [
      ATOS.celular({
        fala: "Semanas depois, alguém publica uma foto de Nina para zombar dela.",
        titulo: "Minha rede",
        texto: "Olhem só a cara dela, que vergonha!",
      }),
      ATOS.conversa({
        fala: "A mãe avisa a rede social e aponta a postagem.",
        fundo: "casa",
        esq: "aluna2",
        dir: "aluna1",
        diz: [
          ["esq", "Já avisei a rede."],
          ["dir", "E agora?"],
        ],
      }),
    ],
  },
};

/* ---------- marco: a internet do Seu Jorge ---------- */
stories.marco = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Seu Jorge acaba de instalar internet em casa.",
        fundo: "casa",
        esq: "velho",
        dir: "jovem",
        diz: [
          ["dir", "Está ligada!"],
          ["esq", "Que beleza!"],
        ],
      }),
      ATOS.passa({
        fala: "Pela internet da operadora, ele entra numa rede social.",
        de: ["velho", "Jorge"],
        meio: ["roteador", "operadora"],
        para: ["fone", "rede"],
        coisa: "env",
      }),
      ATOS.pensa({
        fala: "Ele quer saber quem anota o que ele faz ali.",
        fundo: "casa",
        quem: "velho",
        ideia: "=quem vê?",
      }),
    ],
    3: [
      ATOS.lista({
        fala: "Toda noite, Jorge liga o roteador e abre a rede social.",
        titulo: "Noite do Seu Jorge",
        linhas: ["20:00 conecta na internet", "20:05 abre a rede social"],
      }),
    ],
    8: [
      ATOS.conversa({
        fala: "Paula, vizinha de Jorge, chega muito abalada.",
        fundo: "casa",
        esq: "aluna2",
        dir: "velho",
        diz: [["esq", "Inventaram fotos de mim!"]],
      }),
      ATOS.passa({
        fala: "Um programa de inteligência artificial criou a imagem, e ela foi publicada.",
        de: ["sombra", "alguém"],
        meio: ["pc", "programa"],
        para: ["fone", "rede"],
        coisa: "doc",
      }),
    ],
  },
};

/* ---------- plataformas: a mentira sobre a professora Rita ---------- */
stories.plataformas = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "A professora Rita abre a rede social depois da aula.",
        fundo: "escola",
        quem: "aluna2",
        ideia: "fone",
      }),
      ATOS.celular({
        fala: "Um desconhecido publicou uma mentira sobre ela.",
        titulo: "Rede social",
        texto: "Essa professora é uma ladra!",
      }),
      ATOS.conversa({
        fala: "Rita quer saber se a empresa da rede também tem de pagar.",
        fundo: "sala",
        esq: "aluna2",
        dir: "caio",
        diz: [
          ["esq", "A rede paga?"],
          ["dir", "Depende..."],
        ],
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Rita denuncia a postagem. A rede decide deixar no ar.",
        titulo: "Sua denúncia",
        texto: "A postagem vai continuar no ar.",
      }),
      ATOS.pensa({ fala: "Ela ainda não entrou na Justiça.", fundo: "casa", quem: "aluna2", ideia: "=e agora?" }),
    ],
    9: [
      ATOS.conversa({
        fala: "Seu Jorge compra num anúncio de um site pequeno e nada chega.",
        fundo: "casa",
        esq: "velho",
        dir: "golpista",
        diz: [["dir", "Pague e eu envio!"]],
      }),
      ATOS.lista({
        fala: "O site não ganha dinheiro e não guardou quem entrou nele.",
        titulo: "Site de recados",
        linhas: ["Fins econômicos: não", "Registro de acesso: nenhum"],
      }),
    ],
  },
};
