import { ATOS } from "../animation/acts";
import { cabo, estrela, type Label, mapa, type Place, type Point } from "./storyPieces";
import type { Story } from "../types";

/* Histórias animadas de Redes e nuvem. Guia: docs/lesson-guide.md */

/* cenas com desenho próprio: computadores ligados (estrela ou cabo único) e o dado andando pelos fios */

export const stories: Record<string, Story> = {};

/* ---------- rede: a professora Rita precisa que a prova saia na impressora certa ---------- */
stories.rede = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "A professora Rita precisa imprimir a prova antes da aula.",
        fundo: "escola",
        quem: "aluna1",
        ideia: "doc",
      }),
      ATOS.passa({
        fala: "Ela manda do notebook, e o papel sai na secretaria do mesmo prédio.",
        de: ["pc", "notebook"],
        para: ["impressora", "na secretaria"],
        coisa: "doc",
      }),
      ATOS.mostra({
        fala: "A escola tem outra unidade, em uma cidade distante: Campinas.",
        figs: [
          ["escola", "em Niterói"],
          ["escola", "em Campinas"],
        ],
      }),
      ATOS.conversa({
        fala: "Caio cuida dos computadores. Para ele, isso já é uma rede de outro tamanho.",
        fundo: "escola",
        esq: "aluna1",
        dir: "caio",
        diz: [
          ["esq", "E mandar para Campinas?"],
          ["dir", "Aí a rede é bem maior."],
        ],
      }),
    ],
    2: [
      ATOS.passa({
        fala: "Caio liga a rede da escola de Niterói à rede da escola de Campinas.",
        de: ["escola", "Niterói"],
        para: ["escola", "Campinas"],
        coisa: "doc",
      }),
      ATOS.lista({
        fala: "Minutos depois, a prova de Rita está na unidade de Campinas.",
        titulo: "Escola de Campinas",
        linhas: ["Arquivo recebido:", ["Prova da professora Rita", "on"], "Enviado de Niterói"],
      }),
    ],
    3: [
      ATOS.pensa({
        fala: "No intervalo, Rita quer ouvir o áudio que vai usar na aula.",
        fundo: "escola",
        quem: "aluna1",
        ideia: "=áudio",
      }),
      ATOS.passa({
        fala: "Ela liga o fone sem fio ao celular que está na mão dela.",
        de: ["fone", "celular na mão"],
        para: ["fones", "no ouvido"],
        coisa: "=♪",
      }),
    ],
    4: [
      estrela({ fala: "Na aula seguinte, Rita leva a turma à sala de informática.", nomes: ["", "", "", ""] }),
      ATOS.conversa({
        fala: "Rita repara nos fios e pergunta como aquilo foi ligado.",
        fundo: "escola",
        esq: "aluna1",
        dir: "caio",
        diz: [
          ["esq", "Por que ligar assim?"],
          ["dir", "Há outros jeitos."],
        ],
      }),
    ],
    5: [
      estrela({
        fala: "Na sala, cada computador tem o seu cabo até um aparelho no centro.",
        nomes: ["", "", "", ""],
        centro: "centro",
        de: [0],
        para: [3],
      }),
      ATOS.conversa({
        fala: "A aula é importante. Rita quer saber o que poderia parar a turma toda.",
        fundo: "escola",
        esq: "aluna1",
        dir: "caio",
        diz: [
          ["esq", "E se algo quebrar na aula?"],
          ["dir", "Depende do que quebrar."],
        ],
      }),
    ],
    6: [
      ATOS.tempo({
        fala: "Uma semana depois, Rita visita a escola de Campinas e vê a sala antiga.",
        marcos: [
          ["1", "dia depois"],
          ["7", "dias depois"],
        ],
      }),
      cabo({ fala: "Lá, um único cabo passa pela sala, e cada computador se pendura nele." }),
    ],
  },
};

/* ---------- pecas: Beto, na recepção da clínica, manda fichas de paciente ---------- */
stories.pecas = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Beto trabalha na recepção de uma clínica. Precisa mandar uma ficha.",
        fundo: "escritorio",
        quem: "betoFeliz",
        ideia: "doc",
      }),
      ATOS.mostra({
        fala: "A clínica tem três computadores.",
        figs: [
          ["pc", "recepção"],
          ["pc", "consultório"],
          ["pc", "caixa"],
        ],
      }),
      estrela({ fala: "Cada um tem um cabo até um aparelho no meio.", nomes: ["recepção", "consultório", "caixa"] }),
      estrela({
        fala: "Beto envia a ficha à doutora. Ela chega ao meio. Para onde vai agora?",
        nomes: ["recepção", "consultório", "caixa"],
        de: [0],
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "A ficha era só para a doutora. O técnico Davi vai trocar o aparelho.",
        fundo: "escritorio",
        esq: "betoFeliz",
        dir: "jovem",
        diz: [
          ["esq", "O caixa também recebeu!"],
          ["dir", "Vou trocar o do meio."],
        ],
      }),
      estrela({
        fala: "Beto envia outra ficha. Desta vez, só o computador da doutora recebe.",
        nomes: ["recepção", "consultório", "caixa"],
        de: [0],
        para: [1],
      }),
    ],
    5: [
      estrela({
        fala: "Davi lembra: no aparelho antigo, a recepção e o caixa enviavam juntos.",
        nomes: ["recepção", "consultório", "caixa"],
        centro: "hub",
        de: [0, 2],
        bate: true,
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "O hub antigo sobrou, e Davi resolve usar no estoque.",
        fundo: "escritorio",
        esq: "jovem",
        dir: "betoFeliz",
        diz: [
          ["esq", "Este vai para o estoque."],
          ["dir", "Cabem quantos?"],
        ],
      }),
      estrela({
        fala: "Ele liga quatro computadores, um em cada porta do hub.",
        nomes: ["", "", "", ""],
        centro: "hub",
      }),
    ],
    7: [
      ATOS.pensa({
        fala: "Agora Beto precisa abrir o site do convênio, na internet.",
        fundo: "escritorio",
        quem: "betoFeliz",
        ideia: "=convênio",
      }),
      ATOS.passa({
        fala: "O pedido não consegue sair da rede da clínica.",
        de: ["pc", "a clínica"],
        meio: ["=?", "a saída"],
        para: ["=internet", "o site"],
        coisa: "=pedido",
        barra: true,
      }),
    ],
    8: [
      ATOS.lista({
        fala: "Davi anota o que já funciona e o que ainda falta na clínica.",
        suporte: "papel",
        titulo: "Rede da clínica",
        linhas: ["Fichas entre os três:", "já chegam", "Site do convênio:", "não abre"],
      }),
    ],
    9: [
      ATOS.mostra({
        fala: "A clínica cresce: há uma sala longe e pacientes sem cabo na espera.",
        figs: [
          ["casa", "sala nova, longe"],
          ["wifi", "espera sem cabo"],
        ],
      }),
    ],
  },
};

/* ---------- viagem: Seu Antônio conversa com a neta Bia ---------- */
{
  const fones: Place[] = [
    [60, 110, "velho", "Seu Antônio"],
    [300, 110, "aluna2", "Bia"],
  ];
  const rede: Place[] = [
      [52, 118, "velho", "avô"],
      [180, 58, "roteador", ""],
      [180, 178, "roteador", ""],
      [308, 118, "aluna2", "Bia"],
    ],
    elos: Point[] = [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [1, 2],
    ];
  const primos: Place[] = [
      [62, 70, "pc", "Rui"],
      [298, 70, "pc", "Bia"],
      [180, 172, "pc", "Ana"],
    ],
    tri: Point[] = [
      [0, 1],
      [1, 2],
      [2, 0],
    ];
  stories.viagem = {
    antes: {
      1: [
        ATOS.pensa({
          fala: "Seu Antônio quer conversar com a neta Bia, que mora longe.",
          fundo: "casa",
          quem: "velho",
          ideia: "=Bia",
        }),
        mapa({
          fala: "Ele disca no telefone fixo antigo, e uma linha é montada até a Bia.",
          nos: fones,
          elos: [[0, 1]],
        }),
        ATOS.conversa({
          fala: "Os dois ficam um tempo calados, e a linha continua lá.",
          fundo: "casa",
          esq: "velho",
          dir: "aluna2",
          diz: [
            ["esq", "Está me ouvindo?"],
            ["dir", "Estou, vô!"],
          ],
        }),
      ],
      2: [
        ATOS.passa({
          fala: "Depois, a Bia pede uma foto antiga. Ele manda pela internet.",
          fundo: "casa",
          de: ["velho", "Seu Antônio"],
          para: ["aluna2", "Bia"],
          coisa: "=foto",
        }),
        mapa({
          fala: "A foto sai em três pedaços, e eles não vão todos pelo mesmo lado.",
          nos: rede,
          elos,
          envios: [
            ["1", [0, 1, 3]],
            ["2", [0, 2, 3]],
            ["3", [0, 1, 2, 3]],
          ],
        }),
      ],
      3: [
        ATOS.tempo({
          fala: "No domingo, Seu Antônio liga de novo pelo telefone fixo antigo.",
          marcos: [
            ["1", "dia depois"],
            ["3", "dias depois"],
          ],
        }),
        mapa({
          fala: "Enquanto os dois não desligam, aquela linha não serve a mais ninguém.",
          nos: fones,
          elos: [[0, 1]],
          envios: [
            ["alô", [0, 1]],
            ["oi!", [1, 0]],
          ],
        }),
      ],
      4: [
        ATOS.mostra({
          fala: "Bia repara que os pedaços de um envio nem sempre têm o mesmo tamanho.",
          figs: [
            ["=grande", "um pedaço"],
            ["=menor", "outro pedaço"],
          ],
        }),
      ],
      5: [
        ATOS.pensa({
          fala: "Agora Seu Antônio quer ver o horário do posto de saúde.",
          fundo: "casa",
          quem: "velho",
          ideia: "relogio",
        }),
        ATOS.passa({
          fala: "Ele abre o site no celular. O pedido vai, e a página volta.",
          de: ["fone", "celular dele"],
          para: ["servidor", "site do posto"],
          coisa: "=pede",
          volta: "=página",
        }),
      ],
      6: [
        ATOS.celular({
          fala: "Bia abre o site da escola no celular para ver as notas.",
          titulo: "Escola",
          campos: [
            ["aluna", "Bia"],
            ["senha", "••••"],
          ],
          botoes: ["Ver notas"],
          toque: 0,
        }),
        ATOS.passa({
          fala: "O pedido sai do celular dela, e o computador do site manda as notas.",
          de: ["fone", "celular"],
          para: ["servidor", "site"],
          coisa: "=notas?",
          volta: "=notas",
        }),
      ],
      7: [
        mapa({
          fala: "Na festa da família, os primos ligam os computadores uns nos outros.",
          nos: primos,
          elos: tri,
          envios: [
            ["foto", [0, 1]],
            ["foto", [1, 2]],
          ],
        }),
      ],
      8: [
        ATOS.mostra({
          fala: "Rui, Bia e Ana têm fotos diferentes da festa.",
          figs: [
            ["pc", "Rui"],
            ["pc", "Bia"],
            ["pc", "Ana"],
          ],
        }),
        mapa({
          fala: "Cada um manda as suas e recebe as dos outros, sem computador no meio.",
          nos: primos,
          elos: tri,
          envios: [
            ["foto", [0, 1]],
            ["foto", [1, 2]],
            ["foto", [2, 0]],
          ],
        }),
      ],
    },
  };
}

/* ---------- camadas: Marina, nova num órgão público ---------- */
stories.camadas = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Marina começou a trabalhar num órgão público e tem um relatório.",
        fundo: "orgao",
        quem: "aluna2",
        ideia: "doc",
      }),
      ATOS.passa({
        fala: "Ela envia o relatório. Ele precisa chegar a um computador em outro prédio.",
        fundo: "orgao",
        de: ["pc", "Marina"],
        para: ["pc", "outro prédio"],
        coisa: "doc",
      }),
      ATOS.conversa({
        fala: "Marina pergunta a Davi, o técnico, o que acontece nesse caminho.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "jovem",
        diz: [
          ["esq", "Como isso chega lá?"],
          ["dir", "Em várias etapas."],
        ],
      }),
    ],
    3: [
      ATOS.conversa({
        fala: "Davi se abaixa atrás da mesa e segura o cabo do computador.",
        fundo: "escritorio",
        esq: "jovem",
        dir: "aluna2",
        diz: [
          ["esq", "O sinal sai por aqui."],
          ["dir", "Só o sinal?"],
        ],
      }),
      mapa({
        fala: "Pelo cabo, o sinal elétrico segue de uma ponta à outra.",
        nos: [
          [62, 118, "pc", "Marina"],
          [298, 118, "pc", "destino"],
        ],
        elos: [[0, 1]],
        envios: [["sinal", [0, 1]]],
      }),
    ],
    4: [
      mapa({
        fala: "Davi mostra o caminho: no meio há um switch e um roteador.",
        nos: [
          [48, 140, "pc", "Marina"],
          [136, 84, "switch", "switch"],
          [228, 140, "roteador", "roteador"],
          [312, 84, "pc", "destino"],
        ],
        elos: [
          [0, 1],
          [1, 2],
          [2, 3],
        ],
        envios: [["dado", [0, 1, 2, 3]]],
      }),
    ],
    5: [
      ATOS.passa({
        fala: "Um dos aparelhos recebe o relatório e precisa decidir para onde mandar.",
        de: ["pc", "Marina"],
        meio: ["=?", "aparelho"],
        para: ["=outra", "outra rede"],
        coisa: "doc",
      }),
      ATOS.lista({
        fala: "Para decidir, o aparelho lê o endereço IP que vai no relatório.",
        titulo: "O que o aparelho leu",
        linhas: ["Para: 10.20.0.7", "É um endereço IP"],
      }),
    ],
    6: [
      ATOS.lista({
        fala: "No manual, Marina acha outro modelo, o usado na internet.",
        suporte: "papel",
        titulo: "Manual do órgão",
        linhas: ["Modelo OSI: 7 camadas", "Na internet: TCP/IP", "Quantas camadas tem?"],
      }),
    ],
    7: [
      ATOS.lista({
        fala: "Na mesma manhã, Marina usa três programas diferentes.",
        titulo: "Tarefas da Marina",
        linhas: ["Abrir a página do órgão", "Enviar um e-mail", "Passar um arquivo"],
        fundo: "escritorio",
      }),
    ],
    8: [
      ATOS.lista({
        fala: "Marina digita no navegador o endereço da página do órgão.",
        titulo: "Navegador",
        linhas: [["http://orgao", "on"]],
      }),
      ATOS.passa({
        fala: "O navegador pede a página por HTTP, e ela aparece na tela.",
        fundo: "escritorio",
        de: ["pc", "navegador"],
        para: ["servidor", "o site"],
        coisa: "=HTTP",
        volta: "=página",
      }),
    ],
  },
};

/* ---------- ondas: os aparelhos do hospital ---------- */
stories.ondas = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "A enfermeira Joana precisa abrir o exame de um paciente.",
        fundo: "escritorio",
        quem: "aluna1",
        ideia: "=exame",
      }),
      ATOS.passa({
        fala: "O computador do posto de enfermagem recebe o exame por um cabo.",
        de: ["servidor", "arquivo"],
        para: ["pc", "posto"],
        coisa: "doc",
      }),
    ],
    2: [
      cabo({ fala: "Na ala antiga do hospital, os computadores dividiam o mesmo cabo." }),
      estrela({
        fala: "Na ala nova, cada computador tem um caminho próprio até o switch.",
        nomes: ["posto", "farmácia", "triagem", "raio X"],
        centro: "switch",
        de: [0],
        para: [3],
      }),
    ],
    3: [
      estrela({
        fala: "Na ala antiga, dois enviavam juntos, e os sinais se misturavam.",
        nomes: ["posto", "farmácia", "triagem", "raio X"],
        centro: "cabo",
        de: [0, 2],
        bate: true,
      }),
      ATOS.conversa({
        fala: "Joana quer saber se o Wi-Fi sofre do mesmo problema.",
        fundo: "escritorio",
        esq: "aluna1",
        dir: "jovem",
        diz: [
          ["esq", "E no ar, sem cabo?"],
          ["dir", "Lá o cuidado muda."],
        ],
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "No corredor, Joana e o médico vão mandar fotos pelo Wi-Fi.",
        fundo: "escritorio",
        esq: "aluna1",
        dir: "velho",
        diz: [
          ["esq", "Vou mandar agora."],
          ["dir", "Eu também!"],
        ],
      }),
      mapa({
        fala: "Os dois celulares usam a mesma antena, na mesma hora.",
        nos: [
          [60, 160, "fone", "Joana"],
          [180, 70, "wifi", "antena"],
          [300, 160, "fone", "médico"],
        ],
        elos: [],
        envios: [
          ["foto", [0, 1]],
          ["foto", [2, 1]],
        ],
      }),
    ],
    5: [
      ATOS.pensa({
        fala: "Davi vai comprar aparelhos sem fio e lê as caixas com atenção.",
        fundo: "escritorio",
        quem: "jovem",
        ideia: "=802.11?",
      }),
      ATOS.mostra({
        fala: "Numa caixa há um número. Na outra, um selo.",
        figs: [
          ["=802.11", "um número"],
          ["=Wi-Fi", "um selo"],
        ],
      }),
    ],
    6: [
      ATOS.passa({
        fala: "No fim do corredor, o sinal chega fraco ao tablet da Joana.",
        de: ["wifi", "antena"],
        para: ["fone", "Joana"],
        coisa: "=fraco",
      }),
    ],
    7: [
      ATOS.mostra({
        fala: "Há o relógio do paciente, o Wi-Fi do prédio e a ambulância na rua.",
        figs: [
          ["relogio", "no pulso"],
          ["hospital", "no prédio"],
          ["=SAMU", "na cidade"],
        ],
      }),
    ],
    8: [
      ATOS.conversa({
        fala: "Caio dirige a ambulância e sai do hospital falando ao celular.",
        fundo: "rua",
        esq: "caio",
        diz: [["esq", "Estou saindo agora!"]],
      }),
      mapa({
        fala: "Ele cruza a cidade sem a ligação cair, e passa por várias antenas.",
        nos: [
          [60, 80, "=antena 1", ""],
          [180, 80, "=antena 2", ""],
          [300, 80, "=antena 3", ""],
          [40, 180, "hospital", "saiu"],
          [320, 180, "casa", "chegou"],
        ],
        elos: [],
        envios: [["Caio", [3, 0, 1, 2, 4]]],
      }),
    ],
  },
};

/* ---------- endereco: a rede da biblioteca ---------- */
{
  const n: Label[] = [
    ["pc", "Lia"],
    ["pc", "balcão"],
    ["impressora", "impressora"],
  ];
  stories.endereco = {
    antes: {
      1: [
        ATOS.pensa({
          fala: "Lia, da biblioteca, quer imprimir a etiqueta de um livro novo.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "livro",
        }),
        estrela({
          fala: "O pedido precisa achar a impressora no meio dos aparelhos da rede.",
          nomes: n,
          centro: "switch",
          de: [0],
          para: [2],
        }),
      ],
      2: [
        ATOS.lista({
          fala: "Davi, o técnico, anota o endereço do computador de Lia.",
          suporte: "papel",
          titulo: "Computador da Lia",
          linhas: ["192.168.0.10", "Que parte é a rede?", "Que parte é o aparelho?"],
        }),
      ],
      3: [
        ATOS.pensa({
          fala: "O computador tem o IP da impressora, mas a entrega pede o MAC.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "=MAC?",
        }),
        estrela({
          fala: "Então ele manda uma pergunta para todos da rede.",
          nomes: n,
          centro: "switch",
          de: [0],
          para: [1, 2],
        }),
      ],
      4: [
        ATOS.lista({
          fala: "Chega uma impressora nova, e Lia digita o endereço dela.",
          titulo: "Nova impressora",
          linhas: ["Endereço da impressora:", ["192.168.0.20", "on"]],
        }),
        ATOS.passa({
          fala: "Antes de entregar o papel, o computador ainda precisa descobrir algo.",
          fundo: "escritorio",
          de: ["pc", "Lia"],
          para: ["impressora", "a nova"],
          coisa: "=?",
        }),
      ],
      5: [
        estrela({
          fala: "Alguém ligou um notebook estranho e responde no lugar do roteador.",
          nomes: [
            ["pc", "Lia"],
            ["golpista", "estranho"],
            ["roteador", "roteador"],
          ],
          centro: "switch",
          de: [1],
          para: [0],
        }),
      ],
      6: [
        mapa({
          fala: "Lia abre um site de fora. O pacote passa por um roteador atrás do outro.",
          nos: [
            [42, 120, "pc", "Lia"],
            [112, 120, "roteador", ""],
            [180, 120, "roteador", ""],
            [248, 120, "roteador", ""],
            [318, 120, "servidor", "site"],
          ],
          elos: [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],
          ],
          envios: [["dado", [0, 1, 2, 3, 4]]],
        }),
      ],
      7: [
        ATOS.conversa({
          fala: "O site do acervo não abre, e ninguém sabe onde parou.",
          fundo: "escritorio",
          esq: "aluna2",
          dir: "jovem",
          diz: [
            ["esq", "Caiu o servidor?"],
            ["dir", "Vou testar."],
          ],
        }),
      ],
      8: [
        ATOS.lista({
          fala: "Davi digita um comando para ver se o servidor responde.",
          titulo: "Computador do Davi",
          linhas: ["> ping acervo", "resposta recebida", "resposta recebida"],
        }),
      ],
    },
  };
}

/* ---------- entrega: o campeonato do bairro ---------- */
stories.entrega = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Duda organiza o campeonato de futebol do bairro.",
        fundo: "rua",
        quem: "aluna1",
        ideia: "=a final",
      }),
      ATOS.mostra({
        fala: "Ela precisa baixar o regulamento e também transmitir a final.",
        figs: [
          ["doc", "regulamento"],
          ["fone", "jogo ao vivo"],
        ],
      }),
    ],
    2: [
      ATOS.passa({
        fala: "Duda pede o regulamento, e o arquivo vem em vários pedaços.",
        fundo: "casa",
        de: ["servidor", "site da liga"],
        para: ["pc", "Duda"],
        coisa: "=parte 1",
      }),
      ATOS.lista({
        fala: "Se um único pedaço faltar, o arquivo não abre.",
        titulo: "regulamento.pdf",
        linhas: [
          ["pedaço 1", "ok"],
          ["pedaço 2", "x"],
          ["pedaço 3", "ok"],
        ],
      }),
    ],
    3: [
      ATOS.passa({
        fala: "Antes do arquivo, o computador da Duda e o site se cumprimentam.",
        de: ["pc", "Duda"],
        para: ["servidor", "site"],
        coisa: "=posso?",
        volta: "=pode!",
      }),
    ],
    4: [
      ATOS.mostra({
        fala: "Na véspera da final, o bairro inteiro baixa a tabela de uma vez.",
        figs: [
          ["grupo", "muita gente"],
          ["servidor", "o site"],
          ["roteador", "a rede"],
        ],
      }),
    ],
    5: [
      ATOS.lista({
        fala: "Duda anota o que usou e quer saber onde cada coisa trabalha.",
        suporte: "papel",
        titulo: "Caderno da Duda",
        linhas: ["TCP: regulamento", "UDP: outro jeito", "IP: o endereço"],
      }),
    ],
    6: [
      ATOS.celular({
        fala: "Chega a final. Duda começa a transmitir pelo celular.",
        titulo: "Final do bairro",
        texto: "AO VIVO 1 x 1",
        botoes: ["Transmitir"],
        toque: 0,
      }),
      ATOS.passa({
        fala: "A torcida quer ver cada lance na hora, sem a imagem parar.",
        fundo: "rua",
        de: ["fone", "Duda"],
        para: ["fone", "torcida"],
        coisa: "=lance",
      }),
    ],
    7: [
      ATOS.mostra({
        fala: "Ano que vem, a liga quer mandar placar, fotos e narração juntos.",
        figs: [
          ["=1 x 1", "placar"],
          ["camera", "fotos"],
          ["voz", "narração"],
        ],
      }),
    ],
  },
};

/* ---------- cadeado: Seu Jorge paga um curso ---------- */
stories.cadeado = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Seu Jorge quer fazer um curso de pintura e pagar pelo site.",
        fundo: "casa",
        quem: "velho",
        ideia: "=pintura",
      }),
      ATOS.celular({
        fala: "Ele abre o site do curso e precisa digitar o cartão.",
        titulo: "Curso de pintura",
        campos: [["cartão", "•••• 4321"]],
        botoes: ["Pagar"],
      }),
    ],
    2: [
      ATOS.passa({
        fala: "Sem proteção, quem está no meio do caminho consegue ler o cartão.",
        de: ["fone", "Seu Jorge"],
        meio: ["golpista", "no meio"],
        para: ["servidor", "site"],
        coisa: "=cartão",
      }),
    ],
    3: [
      ATOS.celular({
        fala: "Uma semana depois, o site do curso aparece com um cadeado.",
        titulo: "Curso de pintura",
        itens: [["cad", "https no começo"]],
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Lara, a neta, explica que o cadeado já teve outro nome.",
        fundo: "casa",
        esq: "velho",
        dir: "aluna2",
        diz: [
          ["esq", "É o tal de SSL?"],
          ["dir", "Esse é o antigo."],
        ],
      }),
    ],
    5: [
      ATOS.passa({
        fala: "Os dados do cartão viajam até o site.",
        de: ["fone", "Seu Jorge"],
        para: ["servidor", "site"],
        coisa: "cad",
      }),
      ATOS.pensa({
        fala: "Lá, o curso guarda o cadastro. Seu Jorge pensa nisso também.",
        fundo: "casa",
        quem: "velho",
        ideia: "servidor",
      }),
    ],
    6: [
      ATOS.passa({
        fala: "Antes de mandar o cartão, celular e site precisam combinar um segredo.",
        de: ["fone", "celular"],
        para: ["servidor", "site"],
        coisa: "chave",
        volta: "=feito",
      }),
    ],
    7: [
      ATOS.celular({
        fala: "Pagamento aceito. Começa a primeira aula, um vídeo longo.",
        titulo: "Aula 1",
        texto: "Vídeo: 40 minutos",
        botoes: ["Assistir"],
        toque: 0,
      }),
    ],
  },
};

/* ---------- nomes: Marta chega ao hotel ---------- */
stories.nomes = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Marta chega a um hotel e quer ver o cardápio no site dele.",
        fundo: "casa",
        quem: "aluna1",
        ideia: "=cardápio",
      }),
      ATOS.celular({
        fala: "Ela digita um nome. Mas a rede só entende números.",
        titulo: "Navegador",
        campos: [["endereço", "hotel.com.br"]],
        botoes: ["Abrir"],
        toque: 0,
      }),
    ],
    2: [
      mapa({
        fala: "A pergunta pelo número passa de um servidor para outro.",
        nos: [
          [48, 150, "fone", "Marta"],
          [132, 70, "servidor", "1º"],
          [224, 70, "servidor", "2º"],
          [310, 150, "servidor", "3º"],
        ],
        elos: [],
        envios: [
          ["?", [0, 1]],
          ["?", [0, 2]],
          ["?", [0, 3]],
        ],
      }),
    ],
    4: [
      ATOS.tempo({
        fala: "Marta vê o cardápio, sai e volta ao site uma hora depois.",
        marcos: [
          ["0", "agora"],
          ["1", "hora depois"],
        ],
      }),
      ATOS.celular({
        fala: "Desta vez, o celular não pergunta o número a ninguém: ele já tem.",
        titulo: "hotel.com.br",
        texto: "Cardápio do jantar",
      }),
    ],
    5: [
      ATOS.mostra({
        fala: "O hotel tem muitos hóspedes, e cada celular precisa de um número só seu.",
        figs: [
          ["fone", "quarto 1"],
          ["fone", "quarto 2"],
          ["fone", "quarto 3"],
        ],
      }),
    ],
    6: [
      ATOS.passa({
        fala: "Quem acabou de chegar não tem número para receber a resposta.",
        de: ["fone", "recém-chegado"],
        para: ["agenda", "quem dá número"],
        coisa: "=alguém?",
      }),
    ],
    7: [
      ATOS.conversa({
        fala: "Nando, da recepção, lembra o dia em que o servidor desligou.",
        fundo: "escritorio",
        esq: "jovem",
        dir: "aluna1",
        diz: [
          ["esq", "Ninguém entrava!"],
          ["dir", "Só havia um?"],
        ],
      }),
    ],
    8: [
      ATOS.mostra({
        fala: "À noite, o marido da Marta chega com um celular que nunca veio ali.",
        figs: [
          ["casa", "o hotel"],
          ["fone", "celular novo"],
        ],
      }),
      ATOS.passa({
        fala: "Ele liga o Wi-Fi. O celular ainda não tem número nenhum.",
        de: ["fone", "celular"],
        para: ["agenda", "DHCP"],
        coisa: "=oi?",
      }),
    ],
  },
};

/* ---------- correio: a associação do bairro ---------- */
stories.correio = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Nina é secretária da associação do bairro e precisa avisar a reunião.",
        fundo: "escritorio",
        quem: "aluna2",
        ideia: "env",
      }),
      ATOS.passa({
        fala: "Ela escreve um e-mail para Beto, o presidente, e toca em enviar.",
        fundo: "escritorio",
        de: ["pc", "Nina"],
        para: ["servidor", "servidor"],
        coisa: "env",
      }),
    ],
    2: [
      ATOS.mostra({
        fala: "Beto quer ler o aviso no celular e também no computador.",
        figs: [
          ["fone", "celular"],
          ["pc", "computador"],
        ],
      }),
    ],
    3: [
      ATOS.celular({
        fala: "No ônibus, Beto abre o aviso no celular.",
        titulo: "E-mail",
        texto: "Reunião sábado, às 10h",
      }),
      ATOS.lista({
        fala: "Em casa, o computador já mostra o mesmo aviso como lido.",
        fundo: "casa",
        titulo: "Caixa de entrada",
        linhas: [["Reunião sábado (lida)", "on"], "Conta de luz", "Rifa do bairro"],
      }),
    ],
    4: [
      ATOS.passa({
        fala: "Nina precisa passar as fotos da festa para o computador do site.",
        de: ["pc", "Nina"],
        para: ["servidor", "site"],
        coisa: "=fotos",
      }),
    ],
    5: [
      ATOS.conversa({
        fala: "O computador do site fica em outra cidade. Caio cuida dele.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "caio",
        diz: [
          ["esq", "Você vai até lá?"],
          ["dir", "Mexo daqui mesmo."],
        ],
      }),
    ],
    6: [
      ATOS.lista({
        fala: "Agora Nina vai enviar a lista com os dados dos moradores.",
        suporte: "papel",
        titulo: "Lista de moradores",
        linhas: ["Nome e telefone", "Endereço de cada casa", "Data de nascimento"],
      }),
      ATOS.passa({
        fala: "Ela não quer que alguém no caminho leia o arquivo nem a senha.",
        de: ["pc", "Nina"],
        meio: ["golpista", "no caminho"],
        para: ["servidor", "site"],
        coisa: "doc",
      }),
    ],
  },
};

/* ---------- rotas: a operadora do Caio e a jornalista Vera ---------- */
{
  const op: Place[] = [
      [46, 118, "roteador", "A"],
      [180, 56, "roteador", "B"],
      [180, 176, "roteador", "C"],
      [314, 118, "roteador", "D"],
    ],
    elos: Point[] = [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
    ];
  const tor: Place[] = [
      [38, 118, "pc", "Vera"],
      [108, 118, "=1", "entrada"],
      [180, 118, "=2", "meio"],
      [252, 118, "=3", "saída"],
      [322, 118, "servidor", "site"],
    ],
    fila: Point[] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ];
  stories.rotas = {
    antes: {
      1: [
        ATOS.pensa({
          fala: "Caio trabalha numa operadora de internet da cidade.",
          fundo: "escritorio",
          quem: "caio",
          ideia: "roteador",
        }),
        mapa({
          fala: "Um pacote pode ir por cima ou por baixo. Alguém precisa escolher.",
          nos: op,
          elos,
          envios: [["dado", [0, 1, 3]]],
        }),
      ],
      2: [
        mapa({
          fala: "Na operadora, cada roteador conta aos outros a quem está ligado.",
          nos: op,
          elos,
          envios: [
            ["A-B", [0, 1]],
            ["B-D", [1, 3]],
            ["C-D", [2, 3]],
          ],
        }),
      ],
      3: [
        mapa({ fala: "Numa noite de chuva, cai um cabo dentro da rede da operadora.", nos: op, elos, corte: [1, 3] }),
        mapa({
          fala: "Os roteadores dela refazem o caminho por outro lado.",
          nos: op,
          elos: [
            [0, 1],
            [0, 2],
            [2, 3],
          ],
          envios: [["dado", [0, 2, 3]]],
        }),
      ],
      4: [
        mapa({
          fala: "Para chegar a um site de fora, o dado atravessa outras operadoras.",
          nos: [
            [52, 120, "predio", "do Caio"],
            [138, 120, "predio", "outra"],
            [224, 120, "predio", "mais uma"],
            [310, 120, "servidor", "site"],
          ],
          elos: [
            [0, 1],
            [1, 2],
            [2, 3],
          ],
          envios: [["dado", [0, 1, 2, 3]]],
        }),
      ],
      5: [
        ATOS.pensa({
          fala: "Vera, jornalista, quer consultar um site sem revelar quem é.",
          fundo: "casa",
          quem: "aluna1",
          ideia: "=segredo",
        }),
        mapa({
          fala: "O pedido dela passa por três computadores de voluntários.",
          nos: tor,
          elos: fila,
          envios: [["pedido", [0, 1, 2, 3, 4]]],
        }),
      ],
      6: [
        mapa({
          fala: "O último trecho vai do terceiro computador até o site.",
          nos: tor,
          elos: fila,
          envios: [["?", [3, 4]]],
        }),
      ],
      7: [
        ATOS.celular({
          fala: "Depois, Vera entra no banco com a senha para ver o extrato.",
          titulo: "Banco",
          campos: [["senha", "••••••"]],
          botoes: ["Ver extrato"],
          toque: 0,
        }),
        ATOS.lista({
          fala: "Ela procura o extrato num buscador, e ele não aparece.",
          titulo: "Buscador",
          linhas: ["extrato da Vera", "nenhum resultado"],
        }),
      ],
    },
  };
}

/* ---------- nuvem: a agenda da barbearia do Seu Zé ---------- */
stories.nuvem = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Seu Zé tem uma barbearia e quer que o cliente marque pelo celular.",
        fundo: "rua",
        quem: "velho",
        ideia: "agenda",
      }),
      ATOS.conversa({
        fala: "Rafa, que faz aplicativos, diz que dá para alugar pela internet.",
        fundo: "escritorio",
        esq: "velho",
        dir: "jovem",
        diz: [
          ["esq", "Compro um computador?"],
          ["dir", "Dá para alugar."],
        ],
      }),
    ],
    2: [
      ATOS.passa({
        fala: "Primeira ideia: Rafa aluga uma máquina vazia e monta tudo nela.",
        de: ["jovem", "Rafa"],
        para: ["servidor", "máquina vazia"],
        coisa: "=sistema",
      }),
    ],
    3: [
      ATOS.passa({
        fala: "Segunda ideia: Rafa só entrega o código, e a nuvem faz rodar.",
        de: ["jovem", "Rafa"],
        para: ["servidor", "a nuvem"],
        coisa: "=código",
      }),
    ],
    4: [
      ATOS.lista({
        fala: "Dois clientes aparecem marcados no mesmo horário.",
        titulo: "Agenda do Seu Zé",
        linhas: [["14h: Carlos", "on"], ["14h: João", "on"], "15h: livre"],
      }),
      ATOS.conversa({
        fala: "Rafa acha o erro numa parte do código que ele mesmo escreveu.",
        fundo: "escritorio",
        esq: "velho",
        dir: "jovem",
        diz: [
          ["esq", "Quem conserta?"],
          ["dir", "Achei o erro."],
        ],
      }),
    ],
    5: [
      ATOS.celular({
        fala: "Para o e-mail, Seu Zé só assina um serviço pronto e usa.",
        titulo: "E-mail da barbearia",
        texto: "3 mensagens novas",
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "Seu Zé acha que agora não precisa mais se preocupar.",
        fundo: "rua",
        esq: "velho",
        dir: "jovem",
        diz: [
          ["esq", "Segurança é com eles?"],
          ["dir", "Não toda."],
        ],
      }),
    ],
    7: [
      ATOS.tempo({
        fala: "Caio, o ajudante, sai da barbearia. Passa um mês.",
        marcos: [
          ["1", "dia depois"],
          ["30", "dias depois"],
        ],
      }),
      ATOS.passa({
        fala: "Caio ainda abre o e-mail da barbearia: a conta continua ligada.",
        de: ["caio", "saiu"],
        para: ["env", "o e-mail"],
        coisa: "=senha",
      }),
    ],
  },
};

/* ---------- nuvem2: Helena cuida da informática de um hospital ---------- */
stories.nuvem2 = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Helena cuida da informática de um hospital e quer usar nuvem.",
        fundo: "escritorio",
        quem: "aluna2",
        ideia: "hospital",
      }),
      ATOS.mostra({
        fala: "Ela pode dividir a estrutura com outros ou ter uma só do hospital.",
        figs: [
          ["grupo", "com outros"],
          ["hospital", "só dele"],
        ],
      }),
    ],
    2: [
      ATOS.mostra({
        fala: "Três hospitais da região pensam em montar uma nuvem juntos.",
        figs: [
          ["hospital", "o dela"],
          ["hospital", "vizinho"],
          ["hospital", "outro"],
        ],
      }),
    ],
    3: [
      ATOS.passa({
        fala: "Chega uma epidemia, e a nuvem do próprio hospital fica cheia.",
        de: ["grupo", "pacientes"],
        para: ["hospital", "nuvem própria"],
        coisa: "=fichas",
      }),
      ATOS.passa({
        fala: "Helena aluga uma nuvem pública e a liga à do hospital.",
        de: ["hospital", "própria"],
        para: ["servidor", "pública"],
        coisa: "=extra",
      }),
    ],
    4: [
      ATOS.tempo({
        fala: "A epidemia passa, e o movimento cai outra vez.",
        marcos: [
          ["1", "mês depois"],
          ["3", "meses depois"],
        ],
      }),
      ATOS.mostra({
        fala: "Helena não quer pagar para sempre pelas máquinas do pico.",
        figs: [
          ["servidor", "no pico"],
          ["dinheiro", "a conta"],
        ],
      }),
    ],
    5: [
      ATOS.mostra({
        fala: "Ela tem de guardar o disco de um sistema, pastas e imagens.",
        figs: [
          ["pc", "disco"],
          ["doc", "pastas"],
          ["=raio X", "imagens"],
        ],
      }),
    ],
    6: [
      ATOS.lista({
        fala: "Para cada raio X, Helena anota o que precisa vir junto.",
        suporte: "papel",
        titulo: "Cada raio X",
        linhas: ["a imagem", "etiqueta: paciente e data", "um código só dele"],
      }),
    ],
  },
};
