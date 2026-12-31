import { ATOS } from "../animation/acts";
import type { Story } from "../types";

/* Histórias animadas de Segurança de redes e defesa cibernética. Guia: docs/lesson-guide.md */

export const stories: Record<string, Story> = {};

/* ---------- injecao: entraram na conta da Ana sem saber a senha; depois, um recado estranho no site ---------- */
stories.injecao = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Sábado cedo, Ana quer conferir as encomendas do dia.",
        fundo: "padaria",
        quem: "ana",
        ideia: "=encomendas",
      }),
      ATOS.celular({
        fala: "No site da padaria, ela entra com o nome e a senha.",
        titulo: "Padaria da Ana",
        campos: [
          ["nome", "ana"],
          ["senha", "••••••"],
        ],
        botoes: ["Entrar"],
        toque: 0,
      }),
      ATOS.lista({
        fala: "Uma encomenda grande foi apagada. E não foi ela.",
        suporte: "tela",
        titulo: "Encomendas de hoje",
        linhas: [
          "Pães para o café",
          "Torta da professora Rita",
          ["Festa da Dona Lúcia: apagada", "on"],
          "Bolo do Beto",
        ],
      }),
      ATOS.passa({
        fala: "Alguém entrou na conta dela sem saber a senha.",
        de: ["golpista", "um estranho"],
        meio: ["pc", "o site"],
        para: ["caderno", "as encomendas"],
        coisa: "=sem senha",
      }),
    ],
    2: [
      ATOS.celular({
        fala: "Caio, que cuida do site, acha o que foi digitado na entrada.",
        titulo: "Registro do site",
        campos: [
          ["no nome", "ana'--"],
          ["na senha", "qualquer"],
        ],
      }),
    ],
    3: [
      ATOS.passa({
        fala: "O estranho agora tenta a conta do Rui, outro cliente.",
        de: ["golpista", "o estranho"],
        para: ["pc", "o site"],
        coisa: "=rui'--",
      }),
      ATOS.lista({
        fala: "Caio abre a pergunta que o site mandou ao banco.",
        suporte: "tela",
        titulo: "Pergunta montada",
        linhas: ["nome='rui'-- ' AND senha='9'"],
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Ana não quer que isso se repita.",
        fundo: "padaria",
        esq: "ana",
        dir: "caio",
        diz: [
          ["esq", "Como eu fecho essa brecha?"],
          ["dir", "Mudando o jeito de perguntar."],
        ],
      }),
    ],
    5: [
      ATOS.passa({
        fala: "Uma semana depois, o estranho deixa um recado no site.",
        de: ["golpista", "o estranho"],
        para: ["pc", "o mural"],
        coisa: "env",
      }),
      ATOS.celular({
        fala: "Beto abre os recados para escolher um bolo.",
        titulo: "Recados",
        texto: "Bolo ótimo! Chegou na hora.",
        botoes: ["Ver mais"],
        toque: 0,
      }),
      ATOS.celular({
        fala: "Surge um pedido de senha que a Ana nunca criou.",
        titulo: "Recados",
        campos: [["Digite sua senha", ""]],
        aviso: "Sua entrada venceu. Digite de novo.",
      }),
    ],
    7: [
      ATOS.passa({
        fala: "O estranho volta: põe um script numa avaliação de bolo.",
        de: ["golpista", "o estranho"],
        para: ["bolo", "a avaliação"],
        coisa: "=script",
      }),
      ATOS.mostra({
        fala: "Dona Lúcia, Seu Jorge e Beto abrem a página desse bolo.",
        figs: [
          ["aluna", "Dona Lúcia"],
          ["velho", "Seu Jorge"],
          ["betoFeliz", "Beto"],
        ],
      }),
      ATOS.conversa({
        fala: "O script rodou para cada um que abriu a página.",
        fundo: "padaria",
        esq: "beto",
        dir: "ana",
        diz: [
          ["esq", "A página fez coisa sozinha!"],
          ["dir", "Em todo mundo que abriu..."],
        ],
      }),
    ],
  },
};

/* ---------- muralha: semana da ceia, e Ana quer proteger a rede da padaria ---------- */
stories.muralha = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Semana da ceia. Ana quer vender sem levar outro susto.",
        fundo: "padaria",
        quem: "ana",
        ideia: "=ceia em paz",
      }),
      ATOS.passa({
        fala: "Os pedidos dos clientes chegam pela internet.",
        de: ["grupo", "clientes"],
        para: ["loja", "a padaria"],
        coisa: "env",
        volta: "certo",
      }),
      ATOS.passa({
        fala: "Mas, de madrugada, um estranho tenta entrar no computador do caixa.",
        de: ["golpista", "o estranho"],
        para: ["pc", "o caixa"],
        coisa: "env",
      }),
      ATOS.conversa({
        fala: "Ana chama o Caio.",
        fundo: "padaria",
        esq: "ana",
        dir: "caio",
        diz: [
          ["esq", "Como separo quem pode entrar?"],
          ["dir", "Começando por um porteiro."],
        ],
      }),
    ],
    2: [
      ATOS.conversa({
        fala: "Ana quer saber até onde esse porteiro enxerga.",
        fundo: "padaria",
        esq: "ana",
        dir: "caio",
        diz: [
          ["esq", "Ele lê o que vem no pedido?"],
          ["dir", "Depende do tipo de porteiro."],
        ],
      }),
    ],
    3: [
      ATOS.passa({
        fala: "O estranho chega pela porta do site, que está liberada.",
        de: ["golpista", "o estranho"],
        para: ["pc", "o site"],
        coisa: "=porta 443",
      }),
      ATOS.celular({
        fala: "No recado da encomenda da ceia, ele escreve um comando.",
        titulo: "Encomenda da ceia",
        campos: [
          ["nome", "Rui"],
          ["recado", "' OR '1'='1"],
        ],
        botoes: ["Enviar"],
        toque: 0,
      }),
    ],
    4: [
      ATOS.lista({
        fala: "De manhã, Caio mostra o que aconteceu de madrugada.",
        suporte: "tela",
        titulo: "Caixa da padaria",
        linhas: ["03:01 senha errada", "03:01 senha errada", "03:02 senha errada", "03:02 senha errada"],
      }),
      ATOS.pensa({
        fala: "Ana quer saber na hora. E, se der, impedir.",
        fundo: "padaria",
        quem: "ana",
        ideia: "olho",
      }),
    ],
    5: [
      ATOS.conversa({
        fala: "Ana fica curiosa.",
        fundo: "padaria",
        esq: "ana",
        dir: "caio",
        diz: [
          ["esq", "Como ele sabe que é ataque?"],
          ["dir", "Há dois jeitos de perceber."],
        ],
      }),
    ],
    6: [
      ATOS.lista({
        fala: "Caio nota mais um ponto fraco.",
        suporte: "tela",
        titulo: "Programa do caixa",
        linhas: ["Versão antiga", ["Falha conhecida, sem correção", "on"]],
      }),
      ATOS.conversa({
        fala: "Ana achava que já estava tudo resolvido.",
        fundo: "padaria",
        esq: "ana",
        dir: "caio",
        diz: [
          ["esq", "O porteiro não cuida disso?"],
          ["dir", "Sozinho, não."],
        ],
      }),
    ],
    7: [
      ATOS.passa({
        fala: "Caio põe um aparelho novo no caminho dos pedidos.",
        de: ["grupo", "clientes"],
        meio: ["switch", "o aparelho"],
        para: ["loja", "a padaria"],
        coisa: "env",
      }),
      ATOS.passa({
        fala: "Na véspera da ceia, o aparelho queima. Nenhum pedido passa.",
        de: ["grupo", "clientes"],
        meio: ["switch+x", "queimado"],
        para: ["loja", "a padaria"],
        coisa: "env",
        barra: true,
      }),
    ],
  },
  depois: {
    3: [
      ATOS.passa({
        fala: "Com o WAF, o comando é lido e fica do lado de fora.",
        de: ["golpista", "o estranho"],
        meio: ["escudo", "WAF"],
        para: ["pc", "o site"],
        coisa: "=comando",
        barra: true,
      }),
    ],
  },
};

/* atalhos das cenas */
{
  const C = ATOS.conversa,
    P = ATOS.pensa,
    F = ATOS.celular,
    L = ATOS.lista,
    M = ATOS.mostra,
    V = ATOS.passa,
    T = ATOS.tempo;
  const fala2 = (fala: string, fundo: string, esq: string, dir: string, a: string, b: string) =>
    C({
      fala,
      fundo,
      esq,
      dir,
      diz: [
        ["esq", a],
        ["dir", b],
      ],
    });
  const tela = (fala: string, titulo: string, linhas: Parameters<typeof L>[0]["linhas"], fundo = "escritorio") =>
    L({ fala, fundo, suporte: "tela", titulo, linhas });

  /* vigia: o Caio cuida dos computadores de um hospital */
  stories.vigia = {
    antes: {
      1: [
        P({
          fala: "Plantão no hospital. Caio precisa manter os computadores funcionando.",
          fundo: "escritorio",
          quem: "caio",
          ideia: "hospital",
        }),
        tela("Os avisos dos computadores não param de chegar.", "Avisos de hoje", [
          "07:10 arquivo estranho",
          "07:12 senha errada",
          "07:15 arquivo estranho",
          "07:20 programa travou",
        ]),
        fala2(
          "A enfermeira Lúcia reclama.",
          "escritorio",
          "aluna2",
          "caio",
          "Meu computador está estranho.",
          "Vou ver o que o protege.",
        ),
        V({
          fala: "Um arquivo chega por e-mail ao computador dela.",
          fundo: "escritorio",
          de: ["sombra", "alguém"],
          para: ["pc", "de Lúcia"],
          coisa: "doc",
        }),
      ],
      2: [
        fala2(
          "Lúcia acha que já está protegida.",
          "escritorio",
          "aluna2",
          "caio",
          "O porteiro da rede não basta?",
          "Cada um cuida de um lugar.",
        ),
      ],
      3: [
        V({
          fala: "Hoje cedo, um golpista criou um programa mau, novinho.",
          fundo: "rua",
          de: ["golpista", "o golpista"],
          para: ["pc", "de Lúcia"],
          coisa: "=novo",
        }),
        tela("O antivírus de Lúcia só compara com a lista baixada ontem.", "Antivírus de Lúcia", [
          "Lista: baixada ontem",
          "Programa novo: criado hoje",
        ]),
      ],
      4: [
        fala2(
          "O hospital tem centenas de computadores, e-mail e nuvem.",
          "escritorio",
          "aluna2",
          "caio",
          "E os outros computadores?",
          "Preciso vigiar todos.",
        ),
      ],
      5: [
        tela("Cada sistema anota o que acontece, cada um do seu jeito.", "Anotações soltas", [
          "E-mail: 03h01",
          "Rede: 3:01 AM",
          "Computador: 03:01",
        ]),
      ],
      6: [
        P({
          fala: "Caio não quer acordar de madrugada para fazer sempre o mesmo.",
          fundo: "casa",
          quem: "caio",
          ideia: "relogio",
        }),
      ],
      7: [
        V({
          fala: "Às 3h, soa um alerta: alguém estranho usa a conta de Lúcia.",
          fundo: "escritorio",
          de: ["sombra", "alguém"],
          para: ["pc", "a conta"],
          coisa: "=3h",
        }),
        tela("Sem ninguém tocar em nada, a conta é bloqueada por um roteiro.", "Registro da madrugada", [
          "03:00 alerta",
          "03:00 roteiro iniciado",
          "03:01 conta bloqueada",
        ]),
      ],
    },
  };

  /* tunel: uma universidade com dois campi */
  stories.tunel = {
    antes: {
      1: [
        P({
          fala: "A professora Rita quer dar aula nos dois campi sem perder nada.",
          fundo: "escola",
          quem: "aluna2",
          ideia: "escola",
        }),
        M({
          fala: "Há um campus no centro e outro na zona norte.",
          figs: [
            ["escola", "campus centro"],
            ["predio", "campus norte"],
          ],
        }),
        V({
          fala: "No centro, dezenas de aparelhos usam a internet ao mesmo tempo.",
          fundo: "escola",
          de: ["grupo", "alunos"],
          para: ["wifi", "a internet"],
          coisa: "env",
        }),
        fala2(
          "A universidade recebeu um só endereço para sair à internet.",
          "escola",
          "aluna2",
          "caio",
          "E cabe todo mundo nele?",
          "Cabe. Vou mostrar.",
        ),
      ],
      2: [
        fala2(
          "A biblioteca quer controlar os sites acessados.",
          "escola",
          "aluna2",
          "caio",
          "Dá para alguém ir ao site por nós?",
          "Dá, e ainda filtrar.",
        ),
      ],
      3: [
        V({
          fala: "Os dois campi precisam trocar notas pela internet pública.",
          fundo: "rua",
          de: ["escola", "centro"],
          para: ["predio", "norte"],
          coisa: "doc",
        }),
      ],
      4: [
        P({
          fala: "Caio está em casa e precisa abrir o sistema de notas da universidade.",
          fundo: "casa",
          quem: "caio",
          ideia: "=notas",
        }),
        V({
          fala: "O caminho é a internet de todos, e há gente curiosa nela.",
          fundo: "rua",
          de: ["casa", "casa do Caio"],
          meio: ["olho", "curioso"],
          para: ["escola", "o campus"],
          coisa: "doc",
        }),
      ],
      5: [
        fala2(
          "Rita quer saber o que o túnel esconde.",
          "escola",
          "aluna2",
          "caio",
          "O de dentro fica escondido?",
          "Depende do modo.",
        ),
      ],
      6: [
        V({
          fala: "Um aluno digita o site do campus, e alguém troca a resposta.",
          fundo: "escola",
          de: ["agenda", "a agenda"],
          meio: ["golpista", "troca"],
          para: ["jovem", "o aluno"],
          coisa: "=endereço",
        }),
      ],
      7: [
        V({
          fala: "Rita consulta o site da universidade, que usa DNSSEC.",
          fundo: "escola",
          de: ["aluna2", "Rita"],
          para: ["agenda", "o DNS"],
          coisa: "=site?",
        }),
        V({
          fala: "Na mesma rede, um curioso escuta o que passa.",
          fundo: "escola",
          de: ["aluna2", "Rita"],
          meio: ["olho", "curioso"],
          para: ["agenda", "o DNS"],
          coisa: "=site?",
        }),
      ],
    },
  };

  /* isca: e-mails falsos na prefeitura */
  stories.isca = {
    antes: {
      1: [
        P({
          fala: "Sexta na prefeitura. Beto quer fechar as contas e ir embora.",
          fundo: "orgao",
          quem: "betoFeliz",
          ideia: "=sexta!",
        }),
        F({
          fala: "Chega um e-mail urgente, em nome do banco dele.",
          titulo: "Seu banco",
          texto: "Seu cartão será bloqueado hoje!",
          botoes: ["Liberar agora"],
        }),
        F({
          fala: "Com pressa, Beto toca no botão.",
          titulo: "Seu banco",
          texto: "Seu cartão será bloqueado hoje!",
          botoes: ["Liberar agora"],
          toque: 0,
        }),
        F({
          fala: "Abre uma página pedindo número do cartão e senha.",
          titulo: "banc0-seguro.com",
          campos: [
            ["número do cartão", ""],
            ["senha", ""],
          ],
        }),
      ],
      2: [
        fala2(
          "Na segunda, chegam mensagens mais caprichadas.",
          "orgao",
          "betoFeliz",
          "caio",
          "Agora sabem o meu nome!",
          "Há golpe sob medida.",
        ),
      ],
      3: [
        F({
          fala: "Caio, da TI, recebe um e-mail com o nome, o cargo e o projeto dele.",
          titulo: "E-mail",
          texto: "Oi, Caio! Sobre o servidor novo que você instala:",
          botoes: ["Ver anexo"],
        }),
        P({ fala: "Caio é técnico da TI, e abre a mensagem para ler.", fundo: "orgao", quem: "caio", ideia: "env" }),
      ],
      4: [
        tela(
          "Outro dia, atacam um programa da prefeitura em dia.",
          "Programa de protocolo",
          ["Atualizado ontem", ["Atacado hoje mesmo", "on"], "Correção: não existe"],
          "orgao",
        ),
      ],
      5: [
        fala2(
          "A prefeita quer saber como provar quem mandou um e-mail.",
          "orgao",
          "aluna2",
          "caio",
          "Usam o nosso nome em golpes!",
          "Dá para conferir.",
        ),
      ],
      6: [
        P({
          fala: "Caio conferiu. Falta decidir o destino do que reprovar.",
          fundo: "orgao",
          quem: "caio",
          ideia: "lixeira",
        }),
      ],
      7: [
        tela(
          "A prefeitura publicou a lista de servidores que podem enviar.",
          "Podem enviar e-mail",
          ["Servidor da prefeitura", "Serviço de avisos"],
          "orgao",
        ),
        V({
          fala: 'Chega um e-mail "da prefeitura" vindo de um servidor de fora.',
          fundo: "orgao",
          de: ["servidor", "de fora"],
          para: ["betoFeliz", "Beto"],
          coisa: "env",
        }),
      ],
    },
  };

  /* wifiseg: a internet do condomínio da síndica Neide */
  stories.wifiseg = {
    antes: {
      1: [
        P({
          fala: "Dona Neide, a síndica, quer internet boa no salão do prédio.",
          fundo: "casa",
          quem: "aluna2",
          ideia: "wifi",
        }),
        tela(
          "Hoje a lista de aparelhos tem um que ninguém conhece.",
          "Aparelhos ligados",
          ["Celular da Neide", "TV do salão", ["Aparelho desconhecido", "on"]],
          "casa",
        ),
        V({
          fala: "Alguém de fora está usando a rede do prédio.",
          fundo: "rua",
          de: ["golpista", "de fora"],
          para: ["wifi", "o salão"],
          coisa: "env",
        }),
        fala2("Ela chama o Caio.", "casa", "aluna2", "caio", "Como fecho essa porta?", "Vamos ver o roteador."),
      ],
      2: [
        fala2(
          "Neide já trocou a senha, mas ficou desconfiada.",
          "casa",
          "aluna2",
          "caio",
          "Ele pode testar senhas em casa?",
          "Depende do padrão.",
        ),
      ],
      3: [
        V({
          fala: "Caio instala um roteador novo no salão.",
          fundo: "casa",
          de: ["caio", "Caio"],
          para: ["roteador", "o salão"],
          coisa: "=novo",
        }),
        tela("Na tela, o roteador pergunta qual proteção usar.", "Proteção da rede", ["( ) WEP", "( ) WPA3"], "casa"),
      ],
      4: [
        P({
          fala: "Na festa, os convidados querem internet sem pedir senha.",
          fundo: "casa",
          quem: "aluna2",
          ideia: "grupo",
        }),
      ],
      5: [
        fala2(
          "A administradora do prédio tem escritório próprio.",
          "escritorio",
          "aluna2",
          "caio",
          "Alguém saiu. E a senha?",
          "Há um jeito melhor.",
        ),
      ],
      6: [
        V({
          fala: "No escritório, cada um agora entra com o próprio login.",
          fundo: "escritorio",
          de: ["jovem", "funcionário"],
          meio: ["porta", "a rede"],
          para: ["servidor", "quem confere"],
          coisa: "crach",
        }),
      ],
      7: [
        P({
          fala: "Neide quer saber o que viaja escondido nessa conferência.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "olho",
        }),
      ],
      8: [
        fala2(
          "Senha certa garante que é a pessoa certa?",
          "escritorio",
          "aluna2",
          "caio",
          "E se roubarem a senha?",
          "Há mais o que olhar.",
        ),
      ],
      9: [
        T({
          fala: "De madrugada, o sistema do prédio recebe um pedido de entrada.",
          marcos: [
            ["23h", "Caio dorme"],
            ["3h", "novo pedido"],
          ],
        }),
        F({
          fala: "É a conta do Caio, com a senha certa, vinda de outro país.",
          titulo: "Novo acesso",
          campos: [
            ["conta", "caio"],
            ["senha", "correta"],
            ["lugar", "outro país"],
          ],
        }),
      ],
    },
  };

  /* enxurrada: o site de uma floricultura no Dia das Mães */
  stories.enxurrada = {
    antes: {
      1: [
        P({
          fala: "Véspera do Dia das Mães. Dona Rosa quer vender flores pelo site.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "=flores",
        }),
        V({
          fala: "Os pedidos chegam, e o site responde um por um.",
          fundo: "escritorio",
          de: ["grupo", "clientes"],
          para: ["servidor", "o site"],
          coisa: "env",
          volta: "certo",
        }),
        V({
          fala: "De repente, chegam milhares de pedidos falsos.",
          fundo: "escritorio",
          de: ["golpista", "alguém"],
          para: ["servidor", "o site"],
          coisa: "=x 9999",
        }),
        fala2(
          "O site para de responder.",
          "escritorio",
          "aluna2",
          "caio",
          "Ninguém consegue comprar!",
          "Estão lotando o site.",
        ),
      ],
      2: [
        fala2(
          "Caio nota que os pedidos vêm de todo lado.",
          "escritorio",
          "aluna2",
          "caio",
          "É tudo de um computador só?",
          "Não. São milhares.",
        ),
      ],
      3: [
        P({
          fala: "Rosa vê o site parado e quer entender o que houve.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "relogio",
        }),
        V({
          fala: "O golpista manda dez mil câmeras infectadas acessarem o site de Rosa.",
          fundo: "rua",
          de: ["golpista", "o golpista"],
          meio: ["camera", "10 mil"],
          para: ["loja", "floricultura"],
          coisa: "env",
        }),
      ],
      4: [
        tela(
          "No servidor, há um monte de conversas começadas e paradas.",
          "Conexões do site",
          ["Conexão 1: esperando", "Conexão 2: esperando", "Conexão 3: esperando"],
          "escritorio",
        ),
      ],
      5: [
        P({
          fala: "Rosa pergunta se existe outro jeito de derrubar um servidor.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "servidor",
        }),
      ],
      6: [
        fala2(
          "Passado o susto, Rosa quer se preparar.",
          "escritorio",
          "aluna2",
          "caio",
          "Um porteiro na rede resolve?",
          "Sozinho, não.",
        ),
      ],
      7: [
        V({
          fala: "No ano seguinte, mil pedidos pedem para começar uma conversa.",
          fundo: "escritorio",
          de: ["grupo", "mil pedidos"],
          para: ["servidor", "o servidor"],
          coisa: "=posso?",
          volta: "=pode!",
        }),
        tela("O servidor respondeu a todos, e o passo seguinte não veio.", "Conexões do site", [
          "Pediram: 1.000",
          "Respondidos: 1.000",
          ["Confirmaram: 0", "on"],
        ]),
      ],
    },
  };

  /* disfarce: a rede de uma escola */
  stories.disfarce = {
    antes: {
      1: [
        P({
          fala: "A professora Rita quer passar um vídeo para a turma.",
          fundo: "escola",
          quem: "aluna2",
          ideia: "tela",
        }),
        V({
          fala: "O vídeo engasga, e a internet da escola fica estranha.",
          fundo: "escola",
          de: ["wifi", "internet"],
          para: ["pc", "a sala"],
          coisa: "=trava",
        }),
        fala2(
          "Caio vem investigar.",
          "escola",
          "aluna2",
          "caio",
          "O que passa nessa rede?",
          "Vou escutar para saber.",
        ),
        V({
          fala: "Para isso, ele precisa ver os dados que passam.",
          fundo: "escola",
          de: ["pc", "a sala"],
          meio: ["lupa", "Caio"],
          para: ["wifi", "internet"],
          coisa: "env",
        }),
      ],
      2: [
        tela(
          "Ele acha o problema: os dados chegam todos de uma vez.",
          "Tráfego da escola",
          ["10:00 rajada enorme", "10:01 quase nada", "10:02 rajada enorme"],
          "escola",
        ),
      ],
      3: [
        V({
          fala: "Quando o vídeo chega em rajada, a rede inteira da escola trava.",
          fundo: "escola",
          de: ["wifi", "vídeo"],
          para: ["grupo", "as salas"],
          coisa: "=rajada",
        }),
        fala2(
          "Caio quer que o tráfego saia em ritmo constante.",
          "escola",
          "aluna2",
          "caio",
          "Dá para soltar aos poucos?",
          "Sei o que ligar.",
        ),
      ],
      4: [
        F({
          fala: "Na semana seguinte, um aviso estranho chega aos professores.",
          titulo: "Direção",
          texto: "Envie sua senha até hoje.",
          aviso: "Remetente parece ser a diretora",
        }),
      ],
      5: [
        V({
          fala: "Um aluno relata que o site certo abriu uma página esquisita.",
          fundo: "escola",
          de: ["jovem", "aluno"],
          para: ["tela", "outra página"],
          coisa: "=site.com",
        }),
      ],
      6: [
        tela(
          "O aparelho que distribui a rede está se comportando mal.",
          "Switch do laboratório",
          ["Tabela de aparelhos", "Endereços novos: 9.999", ["Tabela cheia", "on"]],
          "escola",
        ),
      ],
      7: [
        F({
          fala: "Rita digita o endereço do banco, letra por letra, sem erro.",
          titulo: "Navegador",
          campos: [["endereço", "banco.com.br"]],
        }),
        F({
          fala: "A página que abre é uma cópia, e pede a senha dela.",
          titulo: "banco.com.br",
          texto: "Digite sua senha para continuar.",
          botoes: ["Entrar"],
        }),
      ],
    },
  };

  /* transborda: o cadastro de leitores de uma biblioteca */
  stories.transborda = {
    antes: {
      1: [
        P({
          fala: "Na biblioteca, Dona Lurdes quer cadastrar leitores sem fila.",
          fundo: "escritorio",
          quem: "aluna2",
          ideia: "livro",
        }),
        F({
          fala: "O terminal pede o nome. O programa reservou 20 espaços.",
          titulo: "Cadastro",
          campos: [["nome (20 letras)", ""]],
        }),
        F({
          fala: "Alguém digita 300 letras no nome e envia.",
          titulo: "Cadastro",
          campos: [["nome (20 letras)", "AAAAAAAAAAA..."]],
          botoes: ["Enviar"],
          toque: 0,
        }),
        tela(
          "O programa fecha sozinho, e a fila cresce.",
          "Terminal de leitores",
          [["Programa encerrado", "x"]],
          "escritorio",
        ),
      ],
      2: [
        fala2(
          "Caio explica que o estrago pode ir além do travamento.",
          "escritorio",
          "aluna2",
          "caio",
          "Foi só um nome grande...",
          "O vizinho importa.",
        ),
      ],
      3: [
        F({
          fala: "No dia seguinte, o leitor Beto digita um nome de 20 letras.",
          titulo: "Cadastro",
          campos: [["nome (20 letras)", "BETOBETOBET..."]],
          botoes: ["Enviar"],
          toque: 0,
        }),
        M({
          fala: "O campo tem 20 espaços, e chegaram exatamente 20 letras.",
          figs: [
            ["=20", "letras digitadas"],
            ["=20", "espaços no campo"],
          ],
        }),
      ],
      4: [
        P({
          fala: "Caio pergunta em que linguagem o terminal foi escrito.",
          fundo: "escritorio",
          quem: "caio",
          ideia: "=código",
        }),
      ],
      5: [
        fala2(
          "Lurdes quer saber o pior que pode acontecer.",
          "escritorio",
          "aluna2",
          "caio",
          "É só reiniciar?",
          "Nem sempre.",
        ),
      ],
      6: [P({ fala: "Caio quer impedir que aconteça de novo.", fundo: "escritorio", quem: "caio", ideia: "escudo" })],
      7: [
        tela("Caio abre o programa do terminal, escrito em C.", "cadastro.c", [
          "char nome[20];",
          "ler o que digitarem",
          "guardar em nome",
        ]),
        V({
          fala: "Ele guarda tudo o que chega, sem olhar o tamanho.",
          fundo: "escritorio",
          de: ["doc", "300 letras"],
          para: ["=20", "o espaço"],
          coisa: "=AAAA",
        }),
      ],
    },
  };

  /* manual: um grupo dentro da rede de um ministério */
  stories.manual = {
    antes: {
      1: [
        P({
          fala: "Rita, analista de um ministério, quer proteger os documentos.",
          fundo: "orgao",
          quem: "aluna1",
          ideia: "doc",
        }),
        V({
          fala: "Um servidor recebe uma nota fiscal falsa por e-mail.",
          fundo: "orgao",
          de: ["golpista", "alguém"],
          para: ["jovem", "servidor"],
          coisa: "env",
        }),
        tela(
          "Dias depois, a conta dele abre arquivos que nunca abria.",
          "Acessos estranhos",
          ["Pasta de contratos", "Pasta de salários", ["Às 3h da manhã", "on"]],
          "orgao",
        ),
        fala2(
          "Rita chama o Caio.",
          "orgao",
          "aluna1",
          "caio",
          "Como descrever o que ele fez?",
          "Há um catálogo para isso.",
        ),
      ],
      2: [
        fala2(
          "A chefe quer saber se vale a pena estudar o catálogo.",
          "orgao",
          "aluna2",
          "aluna1",
          "E o que eu faço com essa lista?",
          "Vemos o que nos ameaça.",
        ),
      ],
      3: [
        V({
          fala: "O estranho manda ao servidor uma página de entrada falsa.",
          fundo: "orgao",
          de: ["golpista", "o estranho"],
          para: ["jovem", "servidor"],
          coisa: "env",
        }),
        P({
          fala: "Naquele momento, o que ele quer é conseguir a senha.",
          fundo: "rua",
          quem: "golpista",
          ideia: "chave",
        }),
      ],
      4: [P({ fala: "Rita percebe que não foi um golpe qualquer.", fundo: "orgao", quem: "aluna1", ideia: "olho" })],
      5: [
        fala2(
          "Caio reconstrói o caminho do invasor.",
          "orgao",
          "aluna1",
          "caio",
          "Por onde ele passou?",
          "Foi por etapas.",
        ),
      ],
      6: [
        P({
          fala: "Nenhum alarme tocou. Caio não quer esperar o próximo.",
          fundo: "orgao",
          quem: "caio",
          ideia: "lupa",
        }),
      ],
      7: [
        T({
          fala: "Os registros mostram há quanto tempo o grupo estava lá.",
          marcos: [
            ["1", "mês dentro"],
            ["8", "meses dentro"],
          ],
        }),
        V({
          fala: "Em silêncio, um grupo copiava documentos do ministério.",
          fundo: "orgao",
          de: ["predio", "ministério"],
          para: ["sombra", "o grupo"],
          coisa: "doc",
        }),
      ],
    },
  };

  /* pais: a servidora Rita precisa explicar quem cuida da cibersegurança */
  stories.pais = {
    antes: {
      1: [
        P({
          fala: "Rita, servidora nova, quer acertar a primeira tarefa.",
          fundo: "orgao",
          quem: "aluna1",
          ideia: "doc",
        }),
        fala2(
          "O chefe pede uma nota para a reunião.",
          "orgao",
          "velho",
          "aluna1",
          "E se atacarem a luz do país?",
          "Vou procurar as normas.",
        ),
        tela(
          "Na busca, ela acha três nomes parecidos.",
          "Cibersegurança",
          ["Política Nacional", "Estratégia Nacional", "Plano Nacional"],
          "orgao",
        ),
      ],
      2: [
        fala2(
          "A segunda pergunta do chefe: isso vale para quem?",
          "orgao",
          "velho",
          "aluna1",
          "Só para o governo federal?",
          "Vou ler o decreto.",
        ),
      ],
      3: [
        V({
          fala: "Uma empresa privada de energia quer trocar alertas com o governo.",
          fundo: "rua",
          de: ["predio", "empresa"],
          para: ["=governo", "os órgãos"],
          coisa: "env",
        }),
        fala2(
          "O chefe duvida que ela possa entrar.",
          "orgao",
          "velho",
          "aluna1",
          "Empresa privada pode?",
          "Vou conferir o objetivo.",
        ),
      ],
      4: [
        P({
          fala: "Na nota, Rita quer dizer no que a política se apoia.",
          fundo: "orgao",
          quem: "aluna1",
          ideia: "=princípios",
        }),
      ],
      5: [
        fala2(
          "O chefe quer saber quem acompanha tudo isso.",
          "orgao",
          "velho",
          "aluna1",
          "Quem toma conta?",
          "Existe um comitê.",
        ),
      ],
      6: [
        P({
          fala: "Falta dizer por quais caminhos o país vai agir.",
          fundo: "orgao",
          quem: "aluna1",
          ideia: "=caminhos",
        }),
      ],
      7: [
        fala2(
          "O chefe pensa nas pessoas mais expostas a golpes.",
          "orgao",
          "velho",
          "aluna1",
          "Meu pai caiu num golpe.",
          "A estratégia cita isso.",
        ),
      ],
      8: [
        V({
          fala: "Surge a ideia de uma campanha contra mensagens falsas.",
          fundo: "orgao",
          de: ["predio", "o governo"],
          para: ["velho", "os idosos"],
          coisa: "megafone",
        }),
        fala2(
          "Rita precisa dizer em qual eixo a campanha entra.",
          "orgao",
          "velho",
          "aluna1",
          "Onde isso se encaixa?",
          "Vejo os quatro eixos.",
        ),
      ],
    },
  };

  /* governo: o primeiro trabalho de Marina na ANPD */
  stories.governo = {
    antes: {
      1: [
        P({
          fala: "Marina passou no concurso e chega para o primeiro dia na ANPD.",
          fundo: "orgao",
          quem: "aluna2",
          ideia: "crach",
        }),
        fala2(
          "O chefe entrega a primeira tarefa.",
          "orgao",
          "velho",
          "aluna2",
          "Cuide da segurança da informação.",
          "Por onde eu começo?",
        ),
        M({
          fala: "Na sala há computadores, armários de papel e muita gente.",
          figs: [
            ["pc", "sistemas"],
            ["doc", "papéis"],
            ["grupo", "pessoas"],
          ],
        }),
        tela(
          "Ela encontra um decreto e uma portaria sobre o assunto.",
          "Para ler",
          ["Decreto: PNSI", "Portaria: PPSI"],
          "orgao",
        ),
      ],
      2: [
        V({
          fala: "Um servidor imprime uma ficha sigilosa e sai para almoçar.",
          fundo: "orgao",
          de: ["jovem", "servidor"],
          para: ["impressora", "impressora"],
          coisa: "doc",
        }),
        M({
          fala: "A ficha fica esquecida na bandeja, à vista de todos.",
          figs: [
            ["impressora", "ficha na bandeja"],
            ["grupo", "gente passando"],
          ],
        }),
      ],
      3: [
        fala2(
          "Marina quer saber quem manda em cada coisa.",
          "orgao",
          "velho",
          "aluna2",
          "Quem coordena isso?",
          "Vou ver no decreto.",
        ),
      ],
      4: [
        P({
          fala: "Ela procura as ferramentas que a política usa.",
          fundo: "orgao",
          quem: "aluna2",
          ideia: "caderno",
        }),
      ],
      5: [
        fala2("O chefe lembra da portaria.", "orgao", "velho", "aluna2", "E a parte prática?", "É o tal programa."),
      ],
      6: [
        V({
          fala: "Surge um aviso de falha em um sistema muito usado.",
          fundo: "orgao",
          de: ["escudo", "o programa"],
          para: ["predio", "os órgãos"],
          coisa: "megafone",
        }),
      ],
      7: [
        P({
          fala: "Marina quer saber quem, na agência, responde pelo programa.",
          fundo: "orgao",
          quem: "aluna2",
          ideia: "grupo",
        }),
      ],
      8: [
        fala2(
          "O chefe quer resultado rápido.",
          "orgao",
          "velho",
          "aluna2",
          "Já dá para instalar tudo?",
          "Há uma ordem a seguir.",
        ),
      ],
      9: [
        fala2(
          "Chegou a hora de aplicar o programa na agência.",
          "orgao",
          "velho",
          "aluna2",
          "Comprem as ferramentas!",
          "Antes, a primeira etapa.",
        ),
        tela(
          "Ainda ninguém sabe quais medidas a agência já cumpre.",
          "Situação da agência",
          ["Cópias de segurança: ?", "Senhas fortes: ?", "Treinamento: ?"],
          "orgao",
        ),
      ],
    },
  };
}
