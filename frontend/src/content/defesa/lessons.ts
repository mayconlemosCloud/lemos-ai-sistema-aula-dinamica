import { AM, CO, L, LI, M, S, T, VE, cx, liga } from "../drawings/board";
import type { Lesson } from "../types";

/* Aulas de Segurança de redes e defesa cibernética. O formato está explicado em ../aulas.js */
export const lessons: Lesson[] = [
  {
    id: "injecao",
    nome: "Um ataque por dentro",
    chaves: ["Segurança de redes e defesa cibernética|SQL injection e XSS"],
    revisao: ["dupla", "sofre", "basta"],

    fontes: [
      ["OWASP: SQL injection", "https://owasp.org/www-community/attacks/SQL_Injection"],
      [
        "OWASP: como evitar SQL injection",
        "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      ],
      ["OWASP: XSS", "https://owasp.org/www-community/attacks/xss/"],
      [
        "OWASP: como evitar XSS",
        "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      ],
      ["OWASP: CSRF", "https://owasp.org/www-community/attacks/csrf"],
    ],
    passos: () => [
      {
        t: "O que é um ataque de injeção?",
        blocos: [
          "É um golpe em que alguém escreve um comando no lugar de um texto comum.",
          "Conhecer o golpe serve para fechar a brecha.",
          "SQL é a língua que pede dados ao banco. WHERE quer dizer “onde”, e AND quer dizer “e”.",
        ],
        bt: "Ver a tela de login",
      },
      {
        t: "O que o site pergunta ao banco",
        jeito: "pergunta",
        txt: "Para abrir a conta, o site cola o que foi digitado <b>dentro</b> de uma pergunta ao <b>banco de dados</b>: a <b>consulta</b> (em inglês, query). Nome <b>e</b> senha precisam bater. Então como alguém entrou?",
        bt: "E se digitar outra coisa?",
      },
      {
        t: "Dois tracinhos mudam tudo",
        jeito: "tracos",
        txt: "Na maioria dos bancos, <b>--</b> começa um comentário: o resto da linha é ignorado. A senha <b>sumiu</b> da pergunta. Pôr comando SQL onde se esperava um nome é <b>SQL injection</b> (injeção de SQL).",
        bt: "Agora eu tento",
      },
      {
        t: "Onde o banco para de ler?",
        jeito: "tracos",
        txt: "Na conta do Rui, o banco recebeu <b>nome='rui'-- ' AND senha='9'</b>. Em que pedaço ele para de ler o comando?",
        op: ["nome='rui'", "--", "AND senha='9'"],
        ok: 1,
        codigo: true,
        sim: "O estranho pôs -- logo depois de rui. Dali em diante é comentário: o banco nem olha a senha.",
        nao: "Procure os dois tracinhos que o estranho digitou. O <b>--</b> abre um comentário, e tudo depois dele é ignorado.",
      },
      {
        t: "A defesa: nome é nome, comando é comando",
        jeito: "param",
        txt: "Caio muda o site: o que se digita vai numa caixa separada. O banco procura alguém chamado <b>ana'--</b>, e não existe ninguém. Isso se chama <b>consulta parametrizada</b>.",
        bt: "E o outro golpe?",
      },
      {
        t: "XSS: o golpe no visitante",
        jeito: "xss",
        txt: "O recado trazia um código, um <b>script</b>. O site mostrou sem tratar, e o navegador do Beto <b>executou</b>. É o <b>cross-site scripting</b>, ou XSS. A defesa é outra: o site trata o texto antes de mostrar.",
        bt: "Comparar os dois",
      },
      {
        t: "Quem lê o comando do golpista?",
        jeito: "quem",
        txt: "No <b>SQL injection</b>, o <b>banco</b> obedece. No <b>XSS</b>, o <b>navegador</b> (S de script): o alvo é quem visita. Há um terceiro, o <b>CSRF</b>: faz o navegador de quem já entrou num site mandar um pedido sem a pessoa querer.",
        bt: "Agora eu tento",
      },
      {
        t: "Que golpe foi esse?",
        jeito: "quem",
        txt: "O script posto numa avaliação de bolo rodou para Dona Lúcia, Seu Jorge e Beto quando abriram a página. Que golpe é esse?",
        op: ["SQL injection", "XSS"],
        ok: 1,
        sim: "O código rodou no <b>navegador</b> de quem visitou. É XSS.",
        nao: "Pergunte <b>quem leu o comando</b>. Não foi o banco: foi o navegador de quem abriu a página. É XSS.",
      },
      {
        real: "sql1",
        antes: `<div class="cod url">http://prova.com/busca?<wbr>username=admin'--</div><p class="obs">Na prova, antes vinha uma busca por nome feita em PHP.</p>`,
        arte: S(
          90,
          cx(4, 4, 120, 42, "admin'", AM) +
            cx(132, 4, 44, 42, "--", CO) +
            `<rect x="184" y="4" width="112" height="42" rx="12" fill="#e3e8f5"/>` +
            T(240, 30, "ignorado") +
            M(150, 78, "daqui em diante, nada é lido"),
        ),
        por: "O <b>--</b> abre um comentário, e o resto da consulta deixa de valer.",
      },
      {
        real: "sql2",
        arte: S(
          112,
          cx(4, 6, 292, 44, "a pergunta que o site escreveu", LI) +
            L("M150 56V66") +
            cx(4, 70, 292, 40, "a pergunta que o golpista quis", CO),
        ),
        por: "Foi o que aconteceu no login da Ana: o golpe mudou a <b>própria pergunta</b> feita ao banco.",
      },
      {
        real: "xss1",
        arte: liga(["XSS", CO, "navegador", VE], ["SQL injection", CO, "banco", VE]),
        por: "Mexer nas consultas ao banco é <b>SQL injection</b>. O XSS injeta script na página, e ele roda no navegador.",
      },
    ],
    jeitos: {
      pergunta: [
        [
          {
            t: "É como uma frase com lacunas",
            txt: "O site já tem a frase pronta. O que a Ana digita <b>entra nos espaços</b>, e o banco responde sim ou não.",
            d: [
              "frases",
              ["Existe alguém chamado <mark>ana</mark> com a senha <mark>1234</mark>?", "só os marcados mudam"],
            ],
          },
        ],
        [
          {
            t: "Ana digita",
            txt: "Ela escreve o nome e a senha na tela de entrada.",
            bt: "E o site?",
            d: [
              "caminho",
              [
                ["ana", "Ana"],
                ["tela", "a tela de entrada"],
              ],
            ],
          },
          {
            t: "O site monta a pergunta",
            txt: "Ele junta a frase pronta com o que ela digitou e manda para o <b>banco</b>.",
            bt: "O que o banco confere?",
            d: [
              "caminho",
              [
                ["tela", "o site"],
                ["banco", "o banco recebe a pergunta"],
              ],
            ],
          },
          {
            t: "O banco confere os dois",
            txt: "O <b>AND</b> quer dizer “e”. Precisa bater o nome <b>e</b> a senha.",
            d: ["lista", ["=ana+ok", "O nome", "existe no banco"], ["=1234+ok", "A senha", "é a dela"]],
          },
        ],
      ],
      tracos: [
        [
          {
            t: "É como um bilhete adulterado",
            txt: "O golpista escreveu no meio: <b>pode parar de ler aqui</b>. Quem recebeu obedeceu e não viu o resto.",
            d: [
              "frases",
              [
                "Entregue o bolo à Ana. <mark>Pare de ler aqui.</mark> <s>Só se ela mostrar o documento.</s>",
                "o resto não foi lido",
              ],
            ],
          },
        ],
        [
          {
            t: "O golpista digita isto",
            txt: "No lugar do nome, ele põe <b>ana</b>, uma aspa e dois tracinhos.",
            bt: "O que a aspa faz?",
            d: ["frases", ["<mark>ana'--</mark>", "no campo do nome"]],
          },
          {
            t: "A aspa fecha o nome",
            txt: "Para o banco, o nome <b>acabou ali</b>. O que vem depois já é comando.",
            bt: "E os tracinhos?",
            d: ["frases", ["nome = <mark>'ana'</mark> --", "o nome termina na aspa"]],
          },
          {
            t: "Os tracinhos calam o resto",
            txt: "O banco <b>ignora</b> tudo depois deles. A senha nem é conferida.",
            d: ["frases", ["nome = 'ana' <mark>--</mark> <s>e senha...</s>", "o banco parou de ler aqui"]],
          },
        ],
      ],
      param: [
        [
          {
            t: "É como um formulário de papel",
            txt: "Se alguém escrever “me dê tudo de graça” no campo <b>Nome</b>, o padeiro só acha o nome estranho. Ele não obedece.",
            d: [
              "compara",
              ["=ordem+x", "solto na frase", "vira uma ordem", "perigo"],
              ["=nome+ok", "no campo dele", "é só um nome", "seguro"],
            ],
          },
        ],
        [
          {
            t: "A pergunta vai antes",
            txt: "O site manda a frase com <b>espaços vazios</b>. O banco já entende o que é comando.",
            bt: "E o que foi digitado?",
            d: ["frases", ["nome = <mark> ? </mark> e senha = <mark> ? </mark>", "a frase já está fechada"]],
          },
          {
            t: "O valor vai depois",
            txt: "Ele chega separado e só pode preencher o espaço. É tratado como <b>texto</b>, nunca como comando.",
            bt: "E o golpe?",
            d: [
              "caminho",
              [
                ["=ana'--", "o que foi digitado"],
                ["banco", "chega como texto"],
              ],
            ],
          },
          {
            t: "O golpe não funciona",
            txt: "O banco procura uma pessoa com esse nome esquisito. <b>Não existe</b>, e ninguém entra.",
            d: [
              "caminho",
              [
                ["banco", "procura ana'--"],
                ["errado", "ninguém com esse nome"],
              ],
            ],
          },
        ],
      ],
      xss: [
        [
          {
            t: "É como um recado no mural",
            txt: "Qualquer um pode pregar um papel. O golpista prega uma <b>ordem</b>, e quem passa e lê acaba obedecendo.",
            d: [
              "caminho",
              [
                ["golpista", "prega a ordem"],
                ["=mural", "todos veem"],
                ["beto", "Beto obedece"],
              ],
            ],
          },
        ],
        [
          {
            t: "O golpista deixa um código",
            txt: "Ele escreve um <b>script</b> no lugar de um comentário. O site guarda sem conferir.",
            bt: "E quando o Beto entra?",
            d: [
              "caminho",
              [
                ["golpista", "escreve o script"],
                ["tela", "o site guarda"],
              ],
            ],
          },
          {
            t: "Beto abre a página",
            txt: "A página chega com o script <b>no meio dela</b>.",
            bt: "Quem executa?",
            d: [
              "caminho",
              [
                ["tela", "o site mostra"],
                ["pc", "o navegador do Beto recebe"],
              ],
            ],
          },
          {
            t: "O navegador obedece",
            txt: "Ele acha que o script é parte do site e <b>executa</b>. O atingido é o Beto, não o banco.",
            d: [
              "caminho",
              [
                ["pc", "o navegador executa"],
                ["beto", "o Beto é atingido"],
              ],
            ],
          },
        ],
      ],
      quem: [
        [
          {
            t: "É como enganar duas pessoas",
            txt: "Um golpe engana quem trabalha <b>lá dentro</b>, com as coisas guardadas. O outro engana <b>o cliente</b> no balcão.",
            d: [
              "compara",
              ["padeiro", "lá dentro", "quem guarda tudo", "SQL injection"],
              ["betoFeliz", "no balcão", "quem visita", "XSS"],
            ],
          },
        ],
        [
          {
            t: "Siga o comando do SQL injection",
            txt: "Ele vai do campo de texto até o <b>banco</b>, e é o banco que obedece.",
            bt: "E o do XSS?",
            d: [
              "caminho",
              [
                ["golpista", "digita um comando"],
                ["banco", "o banco obedece"],
              ],
            ],
          },
          {
            t: "Siga o script do XSS",
            txt: "Ele fica na página e chega ao <b>navegador</b> de quem visita. É o navegador que obedece.",
            d: [
              "caminho",
              [
                ["golpista", "deixa um script"],
                ["pc", "o navegador obedece"],
              ],
            ],
          },
        ],
      ],
    },
    reais: {
      sql1: { jeito: "tracos", dicas: ["URL"] },
      sql2: { jeito: "tracos", dicas: ["sintaxe", "semântica", "query"] },
      xss1: { jeito: "quem", dicas: ["vulnerabilidades"] },
      dupla: { jeito: "quem", dicas: ["vulnerável", "maliciosos"] },
      sofre: { jeito: "xss", dicas: ["aplicativo da Web"] },
      basta: { jeito: "quem", dicas: ["CSRF"] },
    },
    porques: {
      dupla: "Cada golpe no seu alvo: SQL injection no <b>banco</b>, XSS nas <b>páginas</b> que outros visitam.",
      sofre: "Quem executa o script é o navegador de quem visita. Por isso o alvo são os <b>usuários</b>.",
      basta:
        "São golpes diferentes, com defesas diferentes. O <b>CSRF</b> é outro: engana o navegador para enviar um pedido em seu nome.",
    },
  },

  {
    id: "muralha",
    nome: "O porteiro e o alarme",
    depois: "injecao",
    chaves: ["Segurança de redes e defesa cibernética|Firewall", "Segurança de redes e defesa cibernética|IDS e IPS"],
    revisao: ["fwbasta", "ipsinline", "idsbloq"],
    fontes: [
      ["NIST SP 800-41, firewalls", "https://csrc.nist.gov/pubs/sp/800/41/r1/final"],
      ["NIST SP 800-94, IDS e IPS", "https://csrc.nist.gov/pubs/sp/800/94/final"],
    ],
    passos: () => [
      {
        t: "Quem entra na rede da padaria?",
        blocos: [
          "<b>Firewall</b> é o porteiro. <b>IDS</b> é o alarme. <b>IPS</b> é o segurança que barra.",
          "A banca troca IDS por IPS e diz que o firewall resolve tudo.",
          "Pacote é um pedaço de dado com endereço de origem e destino.",
        ],
        bt: "Falar com o porteiro",
      },
      {
        t: "A lista do porteiro",
        jeito: "firewall",
        txt: "Caio põe um <b>firewall</b> na entrada da rede. Ele segue <b>regras</b> em ordem: vale a primeira que combina. O mais seguro é negar tudo o que ninguém liberou.",
        bt: "Ele lê o conteúdo?",
        d: [
          "caminho",
          [
            ["env", "o pacote"],
            ["caderno", "as regras"],
            ["certo", "passa ou não"],
          ],
        ],
      },
      {
        t: "Olhar o envelope ou abrir a carta",
        jeito: "tipos",
        txt: "O <b>filtro de pacotes</b> vê só endereço e <b>porta</b> (o número do serviço; a do site é a 443). O firewall de <b>aplicação</b> abre o conteúdo: controle <b>mais fino</b>. O <b>WAF</b> faz isso para sites.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["env", "filtro de pacotes", "endereço e porta", "por fora"],
          ["doc", "de aplicação", "lê o pedido", "por dentro"],
        ],
      },
      {
        t: "Um ataque dentro do formulário",
        jeito: "tipos",
        txt: "O pedido do estranho usa a porta liberada, mas leva um comando no recado. Que firewall pode barrar isso?",
        op: ["Filtro de pacotes", "WAF"],
        ok: 1,
        d: [
          "caminho",
          [
            ["golpista", "o golpista"],
            ["tela", "o formulário"],
          ],
        ],
        sim: "O WAF <b>lê o que vai no pedido</b> ao site, e o comando está no recado.",
        nao: "O filtro vê só endereço e porta, e a porta do site está <b>liberada</b>. O comando está no recado.",
      },
      {
        t: "O alarme e o segurança",
        jeito: "idsips",
        txt: "Ana quer saber e barrar. <b>IDS</b> (sistema de <b>detecção</b> de intrusão): passivo, olha uma cópia do tráfego e <b>avisa</b>. <b>IPS</b> (de <b>prevenção</b>): ativo, fica <b>no caminho</b> (inline), faz <b>inspeção profunda</b> e <b>bloqueia</b>.",
        bt: "Como eles percebem?",
        d: ["compara", ["olho", "IDS", "olha de lado", "avisa"], ["escudo", "IPS", "no meio do caminho", "bloqueia"]],
      },
      {
        t: "Pela foto ou pelo jeito",
        jeito: "como",
        txt: "Por <b>assinatura</b>: compara com ataques conhecidos. Por <b>anomalia</b>: estranha o que foge do normal, como o caixa às 3h. Tráfego criptografado atrapalha os dois.",
        bt: "E um só resolve?",
        d: [
          "compara",
          ["quadro", "assinatura", "já conhece o rosto", "conhecido"],
          ["lupa", "anomalia", "age estranho", "talvez novo"],
        ],
      },
      {
        t: "Uma camada não basta",
        jeito: "camadas",
        txt: "O firewall não conserta o programa do caixa, nem barra sozinho um ataque avançado. Ana precisa de defesa em <b>várias camadas</b>.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["escudo", "firewall"],
            ["olho", "IDS e IPS"],
            ["cad", "programa em dia"],
          ],
        ],
      },
      {
        t: "O aparelho queimou e parou tudo",
        jeito: "idsips",
        txt: "O aparelho do Caio ficava no meio do caminho, analisando cada pacote. Queimou, e os pedidos pararam. O que ele era?",
        op: ["IPS", "IDS"],
        ok: 0,
        d: [
          "caminho",
          [
            ["roteador", "a internet"],
            ["errado", "parou"],
            ["loja", "a padaria"],
          ],
        ],
        sim: "Ele estava <b>inline</b>: todo pedido tinha de passar por dentro dele.",
        nao: "O IDS olha <b>de lado</b>, só uma cópia. Se ele queima, os pedidos continuam chegando.",
      },
      {
        real: "fwapp",
        arte: liga(["pacotes", LI, "por fora", VE], ["aplicação", AM, "por dentro", VE]),
        por: "O de aplicação <b>lê o conteúdo</b>, por isso controla melhor.",
      },
      {
        real: "idspassa",
        arte: liga(["IDS", LI, "observa e avisa", VE]),
        por: "O IDS <b>observa sem interferir</b> no fluxo.",
      },
      {
        real: "ipsfora",
        arte: liga(["IPS", LI, "no caminho", VE], ["fora", AM, "só IDS", VE]),
        por: "Para bloquear, o IPS precisa estar <b>dentro do caminho</b>.",
      },
    ],
    jeitos: {
      firewall: [
        [
          {
            t: "É como a lista da festa",
            txt: "O porteiro lê <b>de cima para baixo</b> e para na primeira linha que serve.",
            d: [
              "caminho",
              [
                ["beto", "chega"],
                ["caderno", "a lista"],
                ["certo", "entra"],
              ],
            ],
          },
        ],
        [
          {
            t: "Qual regra combina primeiro?",
            txt: "Ela <b>decide</b>. As de baixo nem são lidas.",
            bt: "E se nenhuma combina?",
            d: ["frases", ["1. Libera <mark>porta 443</mark>"]],
          },
          {
            t: "O mais seguro é negar",
            txt: "Fica fora o que ninguém liberou.",
            d: ["frases", ["Última: <s>nega o resto</s>"]],
          },
        ],
      ],
      tipos: [
        [
          {
            t: "É como o carteiro e o detetive",
            txt: "Um lê o <b>envelope</b>. O outro <b>abre a carta</b>.",
            d: [
              "compara",
              ["env", "carteiro", "de quem, para quem", "rápido"],
              ["lupa", "detetive", "o que está escrito", "detalhado"],
            ],
          },
        ],
        [
          {
            t: "A regra fala de IP e porta?",
            txt: "<b>Filtro de pacotes</b>.",
            bt: "E de conteúdo?",
            d: ["frases", ["Bloqueie a porta <mark>23</mark>"]],
          },
          {
            t: "Aplicação",
            txt: "Bloqueia um <b>pedido suspeito</b> dentro do site.",
            d: ["frases", ["Campo com <mark>comando estranho</mark>"]],
          },
        ],
      ],
      idsips: [
        [
          {
            t: "É como a câmera e a catraca",
            txt: "A câmera <b>filma</b> e avisa. A catraca <b>trava</b>.",
            d: ["compara", ["olho", "câmera", "filma", "IDS"], ["cad", "catraca", "trava", "IPS"]],
          },
        ],
        [
          {
            t: "Qual é a letra?",
            txt: "<b>D</b> de detectar. <b>P</b> de prevenir.",
            bt: "Onde cada um fica?",
            d: ["frases", ["I<mark>D</mark>S detecta, I<mark>P</mark>S previne"]],
          },
          {
            t: "Ao lado ou no meio",
            txt: "IDS ao <b>lado</b>. IPS no <b>meio</b>.",
            d: ["frases", ["Meio do caminho", "IPS"]],
          },
        ],
      ],
      como: [
        [
          {
            t: "É como o segurança da loja",
            txt: "Ele conhece as <b>fotos</b> dos ladrões. E estranha quem usa <b>casaco no calor</b>.",
            d: [
              "compara",
              ["quadro", "foto na parede", "já roubou", "assinatura"],
              ["caio", "casaco no calor", "estranho", "anomalia"],
            ],
          },
        ],
        [
          {
            t: "Já é conhecido?",
            txt: "<b>Assinatura</b> pega rápido, com pouco engano.",
            bt: "E se é novo?",
            d: ["frases", ["Igual ao ataque <mark>nº 512</mark>"]],
          },
          {
            t: "Anomalia",
            txt: "Pode achar o novo, mas dá mais <b>alarme falso</b>.",
            d: ["frases", ["Cópia enorme <mark>às 3h</mark>"]],
          },
        ],
      ],
      camadas: [
        [
          {
            t: "É como proteger a casa",
            txt: "Portão, tranca, cachorro e vizinho. Se um falha, <b>há outro</b>.",
            d: [
              "lista",
              ["cad", "Portão", "firewall"],
              ["olho", "Câmera", "IDS"],
              ["extintor", "Plano", "se der errado"],
            ],
          },
        ],
        [
          {
            t: "O item diz “suficiente”?",
            txt: "<b>Desconfie</b>. Uma ferramenta só quase nunca basta.",
            d: ["frases", ["É <s>suficiente</s> para tudo"]],
          },
        ],
      ],
    },
    reais: {
      fwapp: { jeito: "tipos", dicas: ["granular"] },
      idspassa: { jeito: "idsips" },
      ipsfora: { jeito: "idsips" },
      fwbasta: { jeito: "camadas" },
      ipsinline: { jeito: "idsips" },
      idsbloq: { jeito: "idsips" },
    },
    porques: {
      fwbasta: "Filtrar pacotes ajuda, mas <b>não é proteção completa</b>.",
      ipsinline: "Ativo, <b>no caminho</b> e lendo o pacote por dentro: é o IPS.",
      idsbloq: "O erro é <b>em ambos os casos</b>: no modo passivo, o IDS só avisa.",
    },
  },

  {
    id: "vigia",
    capa: [["hospital"], "caio", "aluna2"],
    nome: "O vigia do computador",
    depois: "muralha",
    chaves: [
      "Segurança de redes e defesa cibernética|Antivírus, EDR e XDR",
      "Segurança de redes e defesa cibernética|SIEM e SOAR",
    ],
    revisao: ["avheur", "siemfor", "t_soar"],
    fontes: [
      ["CERT.br, cartilha sobre códigos maliciosos", "https://cartilha.cert.br/"],
      ["NIST SP 800-83, prevenção de malware", "https://csrc.nist.gov/pubs/sp/800/83/r1/final"],
      [
        "Microsoft, o que é EDR",
        "https://www.microsoft.com/pt-br/security/business/security-101/what-is-edr-endpoint-detection-response",
      ],
      ["Microsoft, o que é SOAR", "https://www.microsoft.com/pt-br/security/business/security-101/what-is-soar"],
    ],
    passos: () => [
      {
        t: "O Caio recebe mil avisos por dia",
        blocos: [
          "São ferramentas que <b>procuram</b> o problema, <b>juntam</b> os avisos e <b>agem</b>.",
          "As siglas são parecidas, e a banca troca uma pela outra.",
          "Malware é programa feito para causar mal. Log é a anotação do que aconteceu.",
        ],
        bt: "Começar pelo antivírus",
      },
      {
        t: "Conhecido ou suspeito",
        jeito: "antivirus",
        txt: "O <b>antivírus</b> usa <b>assinatura</b>: reconhece o que <b>já está na lista</b>. A <b>heurística</b> procura sinais suspeitos e o comportamento: pode pegar o <b>novo</b>, que ninguém conhece ainda (ameaça <b>zero-day</b>).",
        bt: "É igual ao firewall?",
        d: [
          "compara",
          ["quadro", "assinatura", "está na lista?", "conhecido"],
          ["lupa", "heurística", "parece perigoso?", "talvez novo"],
        ],
      },
      {
        t: "Cada um no seu lugar",
        jeito: "lugar",
        txt: "No hospital, o <b>firewall</b> controla o que passa <b>entre redes</b>. O <b>antivírus</b> acha e remove o malware <b>no aparelho</b>, como no computador de Lúcia.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["escudo", "firewall", "na porta da rede", "tráfego"],
          ["pc", "antivírus", "dentro do aparelho", "arquivos"],
        ],
      },
      {
        t: "Um vírus criado hoje cedo",
        jeito: "antivirus",
        txt: "O programa mau foi criado hoje. O antivírus de Lúcia só compara com a lista de ontem. O que acontece?",
        op: ["A lista reconhece", "A lista não reconhece"],
        ok: 1,
        d: [
          "caminho",
          [
            ["golpista", "criou hoje"],
            ["pc", "de Lúcia"],
          ],
        ],
        sim: "Ele nasceu hoje, e ainda não há <b>assinatura</b> dele na lista.",
        nao: "A lista só tem o que <b>já foi visto</b>. Para o novo, é preciso olhar o comportamento.",
      },
      {
        t: "Do aparelho para o todo",
        jeito: "edr",
        txt: "O <b>EDR</b> vigia cada <b>aparelho</b> (o <b>endpoint</b>, a ponta) o tempo todo, investiga e responde. O <b>XDR</b> junta aparelho, e-mail, rede e nuvem.",
        bt: "E os registros?",
        d: [
          "compara",
          ["pc", "EDR", "só os aparelhos", "ponta"],
          ["grupo", "XDR", "aparelho, e-mail, nuvem", "estendido"],
        ],
      },
      {
        t: "Tudo no mesmo painel",
        jeito: "siem",
        txt: "O <b>SIEM</b> reúne os logs do hospital, põe no <b>mesmo formato</b> (normaliza), cruza e gera <b>relatórios e alertas</b>. Serve também para <b>investigar</b> depois.",
        bt: "E quem age?",
        d: [
          "caminho",
          [
            ["caderno", "muitos logs"],
            ["lupa", "cruza"],
            ["voz", "alerta"],
          ],
        ],
      },
      {
        t: "O roteiro automático",
        jeito: "soar",
        txt: "O <b>SOAR</b> executa <b>roteiros</b> no lugar do Caio: bloqueia a conta, isola o aparelho, abre o chamado. O SIEM mostra. O SOAR <b>automatiza a resposta</b>.",
        bt: "Agora eu tento",
        d: ["compara", ["olho", "SIEM", "junta e alerta", "mostra"], ["extintor", "SOAR", "segue o roteiro", "age"]],
      },
      {
        t: "O alerta tocou às 3 da manhã",
        jeito: "soar",
        txt: "Às 3h, a conta de Lúcia foi bloqueada sozinha, seguindo um roteiro pronto. Que ferramenta fez o bloqueio?",
        op: ["SIEM", "SOAR"],
        ok: 1,
        d: [
          "caminho",
          [
            ["voz", "o alerta"],
            ["=bloqueio", "na hora"],
          ],
        ],
        sim: "Bloquear a conta por roteiro é <b>resposta automática</b>, do SOAR.",
        nao: "O SIEM junta os logs e <b>avisa</b>. Quem executou o bloqueio foi o SOAR.",
      },
      {
        real: "avassin",
        arte: liga(["assinatura", LI, "conhecido", VE], ["zero-day", AM, "não pega", CO]),
        por: "Só com <b>assinatura</b>, o desconhecido passa.",
      },
      {
        real: "siemdois",
        arte: liga(["junta", LI, "alertas", VE], ["junta", AM, "relatórios", VE]),
        por: "Relatórios e <b>alertas</b>, a partir de dados reunidos e padronizados.",
      },
      {
        real: "fwav",
        arte: liga(["tráfego", LI, "firewall", VE], ["praga", AM, "antivírus", VE]),
        por: "Firewall cuida do <b>tráfego</b>. Antivírus cuida da <b>praga</b>.",
      },
    ],
    jeitos: {
      antivirus: [
        [
          {
            t: "É como o médico",
            txt: "Uma doença ele conhece pela <b>foto</b>. A outra, pelos <b>sintomas</b>.",
            d: [
              "compara",
              ["quadro", "pela foto", "já viu antes", "assinatura"],
              ["coracao", "pelos sintomas", "febre, tosse", "heurística"],
            ],
          },
        ],
        [
          {
            t: "Está na lista?",
            txt: "<b>Assinatura</b> encontra rápido.",
            bt: "E se não está?",
            d: ["frases", ["Igual ao vírus <mark>da lista</mark>"]],
          },
          {
            t: "Olhe o que ele faz",
            txt: "Tentou <b>embaralhar</b> todos os arquivos? Suspeito.",
            d: ["frases", ["Mexeu em <mark>mil arquivos</mark>"]],
          },
        ],
      ],
      lugar: [
        [
          {
            t: "É como o porteiro e o dedetizador",
            txt: "Um fica na <b>portaria</b>. O outro entra no <b>apartamento</b>.",
            d: [
              "compara",
              ["escudo", "porteiro", "quem entra?", "firewall"],
              ["lupa", "dedetizador", "tem praga?", "antivírus"],
            ],
          },
        ],
        [
          {
            t: "Fala de conexão?",
            txt: "<b>Firewall</b>.",
            bt: "E de arquivo infectado?",
            d: ["frases", ["Barrar <mark>o acesso</mark>", "firewall"]],
          },
          {
            t: "Antivírus",
            txt: "Detecta, remove, previne.",
            d: ["frases", ["Limpar <mark>o arquivo</mark>", "antivírus"]],
          },
        ],
      ],
      edr: [
        [
          {
            t: "É como a babá e a escola",
            txt: "A babá olha <b>uma criança</b>. A escola junta o que <b>todos</b> contam.",
            d: ["compara", ["ana", "a babá", "uma criança", "EDR"], ["grupo", "a escola", "junta os relatos", "XDR"]],
          },
        ],
        [
          {
            t: "O E é de endpoint",
            txt: "Quer dizer <b>ponta</b>: computador, celular, servidor.",
            bt: "E o X?",
            d: ["frases", ["<mark>E</mark>DR", "aparelhos"]],
          },
          {
            t: "X de estendido",
            txt: "Vai <b>além</b> do aparelho.",
            d: ["frases", ["E-mail <mark>+</mark> nuvem <mark>+</mark> aparelho"]],
          },
        ],
      ],
      siem: [
        [
          {
            t: "É como o quadro do detetive",
            txt: "Fotos, bilhetes e horários no mesmo quadro. Juntos, <b>fazem sentido</b>.",
            d: [
              "caminho",
              [
                ["doc", "pistas"],
                ["quadro", "um quadro"],
                ["lupa", "ligação"],
              ],
            ],
          },
        ],
        [
          {
            t: "Os logs são diferentes?",
            txt: "Primeiro <b>normaliza</b>: tudo no mesmo formato.",
            bt: "E depois?",
            d: ["frases", ["10h, 10:00, 10 AM", "<mark>10:00</mark>"]],
          },
          {
            t: "Cruza e avisa",
            txt: "Dez erros de senha e um acerto? <b>Alerta</b>.",
            d: ["frases", ["10 erros <mark>+ 1 acerto</mark>"]],
          },
        ],
      ],
      soar: [
        [
          {
            t: "É como o plano de incêndio",
            txt: "Tocou? Ninguém pergunta: <b>cada passo já está escrito</b>.",
            d: [
              "caminho",
              [
                ["voz", "tocou"],
                ["caderno", "o plano"],
                ["extintor", "age"],
              ],
            ],
          },
        ],
        [
          {
            t: "Só mostrou?",
            txt: "<b>SIEM</b>.",
            bt: "E se fez algo?",
            d: ["frases", ["Veja: <mark>acesso estranho</mark>", "SIEM"]],
          },
          { t: "SOAR", txt: "R de <b>resposta</b>.", d: ["frases", ["Bloqueei <mark>e avisei</mark>", "SOAR"]] },
        ],
      ],
    },
    reais: {
      avassin: { jeito: "antivirus" },
      siemdois: { jeito: "siem", dicas: ["normalização"] },
      fwav: { jeito: "lugar" },
      avheur: { jeito: "antivirus" },
      siemfor: { jeito: "siem", dicas: ["forenses"] },
      t_soar: { jeito: "soar" },
    },
    porques: {
      avheur: "A heurística procura <b>sinais de perigo</b>, mesmo em ameaça desconhecida.",
      siemfor: "O começo está certo. O erro é o fim: os logs do SIEM <b>servem para investigar</b>.",
      t_soar: "Quem automatiza a resposta por roteiros é o <b>SOAR</b>.",
    },
  },

  {
    id: "tunel",
    capa: [["escola"], "aluna2", "caio"],
    nome: "O túnel pela internet",
    depois: "vigia",
    chaves: [
      "Segurança de redes e defesa cibernética|NAT, proxy e VPN",
      "Segurança de redes e defesa cibernética|IPSEC e DNSSEC",
    ],
    revisao: ["ipsectunel", "dnssecval", "ipsecv6"],
    fontes: [
      ["RFC 3022, NAT", "https://www.rfc-editor.org/rfc/rfc3022"],
      ["RFC 4301, IPsec", "https://www.rfc-editor.org/rfc/rfc4301"],
      ["RFC 4033, DNSSEC", "https://www.rfc-editor.org/rfc/rfc4033"],
    ],
    passos: () => [
      {
        t: "Dois campi, uma rede só",
        blocos: [
          "<b>NAT</b> troca endereço. <b>Proxy</b> vai no seu lugar. <b>VPN</b> cria um túnel.",
          "A banca diz que DNSSEC esconde a consulta. Não esconde.",
          "IP público vale na internet. IP privado, só dentro de casa.",
        ],
        bt: "Começar pela saída",
      },
      {
        t: "Muitos aparelhos, um endereço",
        jeito: "nat",
        txt: "Na saída do campus, o <b>NAT</b> troca o IP privado por um <b>público</b>. Todos usam <b>o mesmo</b>, e isso economiza endereços <b>IPv4</b>, que são poucos.",
        bt: "E o proxy?",
        d: [
          "caminho",
          [
            ["grupo", "IPs privados"],
            ["roteador", "NAT"],
            ["=1 IP", "público"],
          ],
        ],
      },
      {
        t: "Alguém vai por você",
        jeito: "proxy",
        txt: "Na biblioteca, o <b>proxy</b> recebe o pedido do aluno e busca no site <b>no lugar dele</b>. Pode filtrar, guardar cópia e esconder o IP do aluno.",
        bt: "E o túnel?",
        d: [
          "caminho",
          [
            ["jovem", "pede"],
            ["caio", "o proxy vai"],
            ["tela", "o site"],
          ],
        ],
      },
      {
        t: "Um túnel no meio da rua",
        jeito: "vpn",
        txt: "A <b>VPN</b> cria um <b>túnel criptografado</b> pela internet pública. Entre os dois campi, é <b>site-to-site</b>. De uma pessoa para a rede, <b>acesso remoto</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["escola", "site-to-site", "campus com campus", "duas redes"],
          ["caio", "acesso remoto", "de casa", "uma pessoa"],
        ],
      },
      {
        t: "Caio trabalha de casa",
        jeito: "vpn",
        txt: "De casa, Caio precisa abrir o sistema de notas sem expor os dados a quem escuta a internet. O que usar?",
        op: ["NAT", "VPN"],
        ok: 1,
        d: [
          "caminho",
          [
            ["caio", "Caio"],
            ["escola", "o campus"],
          ],
        ],
        sim: "O <b>túnel</b> liga a casa dele à rede do campus, com criptografia.",
        nao: "O NAT só <b>troca endereço</b>. Não esconde dos curiosos o que passa.",
      },
      {
        t: "IPsec: tudo ou só o miolo",
        jeito: "ipsec",
        txt: "O <b>IPsec</b> criptografa e protege pacotes, no <b>IPv4 e no IPv6</b>. Modo <b>túnel</b>: o pacote <b>inteiro</b> vai dentro de outro, comum em VPN entre redes: só os roteadores configuram. <b>Transporte</b>: protege só o conteúdo.",
        bt: "E o DNSSEC?",
        d: [
          "compara",
          ["env", "túnel", "o pacote inteiro", "entre redes"],
          ["doc", "transporte", "só o conteúdo", "entre máquinas"],
        ],
      },
      {
        t: "Assinado, mas à vista",
        jeito: "dnssec",
        txt: "O <b>DNS</b> troca o nome do site pelo IP. Forjar a resposta é <b>DNS spoofing</b>. O <b>DNSSEC</b> <b>assina</b> a resposta; quem recebe confere (valida): <b>origem</b> certa, <b>nada mudou</b>. Mas <b>não esconde</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["certo", "garante", "origem e integridade", "autêntico"],
          ["errado", "não garante", "sigilo da consulta", "visível"],
        ],
      },
      {
        t: "Alguém escuta a consulta",
        jeito: "dnssec",
        txt: "O site da universidade usa DNSSEC. Quem escuta a rede de Rita vê o nome que ela consultou?",
        op: ["Vê", "Não vê"],
        ok: 0,
        d: [
          "caminho",
          [
            ["aluna2", "Rita"],
            ["olho", "alguém escuta"],
            ["agenda", "o DNS"],
          ],
        ],
        sim: "O DNSSEC <b>assina</b> a resposta, mas não criptografa a consulta de Rita.",
        nao: "Ele garante que a resposta é <b>verdadeira</b>, não que ela é secreta.",
      },
      {
        real: "natum",
        arte: liga(["muitos privados", LI, "um público", VE]),
        por: "Vários aparelhos, <b>um IP público</b>. É para isso que o NAT serve.",
      },
      {
        real: "vpnsite",
        arte: liga(["rede + rede", LI, "site-to-site", VE]),
        por: "Liga <b>duas redes</b> por um túnel criptografado na internet.",
      },
      {
        real: "dnssecconf",
        arte: liga(["origem", LI, "garante", VE], ["sigilo", AM, "não", CO]),
        por: "O DNSSEC dá <b>autenticidade e integridade</b>. Não dá confidencialidade.",
      },
    ],
    jeitos: {
      nat: [
        [
          {
            t: "É como o ramal da empresa",
            txt: "Todos ligam para fora pelo <b>mesmo número</b>. A telefonista sabe quem ligou.",
            d: [
              "caminho",
              [
                ["grupo", "ramais"],
                ["fone", "telefonista"],
                ["=1 nº", "para fora"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem vê os números de dentro?",
            txt: "Só a <b>rede interna</b>.",
            bt: "E quando volta a resposta?",
            d: ["frases", ["192.168.0.<mark>10</mark>", "interno"]],
          },
          {
            t: "A tabela lembra",
            txt: "O roteador anota <b>endereço e porta</b> de cada um.",
            d: ["frases", ["Porta 5001 = <mark>celular da Ana</mark>"]],
          },
        ],
      ],
      proxy: [
        [
          {
            t: "É como pedir ao colega",
            txt: "“Vai lá e compra para mim?” A loja vê <b>o colega</b>, não você.",
            d: [
              "caminho",
              [
                ["ana", "pede"],
                ["beto", "vai"],
                ["loja", "vende a ele"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem fala com o site?",
            txt: "O <b>proxy</b>.",
            bt: "Para que serve?",
            d: ["frases", ["O site vê <mark>o IP do proxy</mark>"]],
          },
          {
            t: "Filtrar e guardar",
            txt: "Bloqueia site proibido e guarda o que é <b>repetido</b>.",
            d: ["frases", ["Já tenho <mark>essa página</mark>"]],
          },
        ],
      ],
      vpn: [
        [
          {
            t: "É como o corredor secreto",
            txt: "Por fora é a rua. Por dentro, ninguém <b>vê nem entra</b>.",
            d: [
              "caminho",
              [
                ["loja", "padaria 1"],
                ["cad", "o túnel"],
                ["loja", "padaria 2"],
              ],
            ],
          },
        ],
        [
          {
            t: "Liga o quê?",
            txt: "Rede com rede: <b>site-to-site</b>.",
            bt: "E pessoa com rede?",
            d: ["frases", ["Matriz <mark>e</mark> filial"]],
          },
          {
            t: "Acesso remoto",
            txt: "O computador se conecta como se <b>estivesse lá</b>.",
            d: ["frases", ["Notebook <mark>em casa</mark>"]],
          },
        ],
      ],
      ipsec: [
        [
          {
            t: "É como embalar o presente",
            txt: "Pôr a <b>caixa inteira</b> dentro de outra, ou só <b>embrulhar o que vai dentro</b>.",
            d: [
              "compara",
              ["env", "caixa na caixa", "nem o endereço aparece", "túnel"],
              ["bolo", "só o conteúdo", "endereço à vista", "transporte"],
            ],
          },
        ],
        [
          {
            t: "Protege o endereço de dentro?",
            txt: "Se sim, é <b>túnel</b>.",
            bt: "Quem precisa configurar?",
            d: ["frases", ["Novo cabeçalho <mark>por fora</mark>", "túnel"]],
          },
          {
            t: "Só as pontas",
            txt: "No túnel entre redes, os <b>roteadores</b> cuidam. Os computadores nem sabem.",
            d: ["frases", ["Roteador 1 <mark>e</mark> roteador 2"]],
          },
        ],
      ],
      dnssec: [
        [
          {
            t: "É como o cartão-postal assinado",
            txt: "Todo mundo <b>lê</b>. Mas a <b>assinatura</b> prova quem mandou.",
            d: [
              "compara",
              ["doc", "cartão assinado", "todos leem", "autêntico"],
              ["cad", "carta fechada", "ninguém lê", "secreta"],
            ],
          },
        ],
        [
          {
            t: "A resposta é verdadeira?",
            txt: "O DNSSEC <b>confere</b> a assinatura.",
            bt: "E é secreta?",
            d: ["frases", ["Assinado por <mark>padaria.com.br</mark>"]],
          },
          {
            t: "Não é",
            txt: "Quem escuta <b>vê o nome</b>. Para esconder há outras técnicas.",
            d: ["frases", ["Consulta: <mark>padaria.com.br</mark>", "visível"]],
          },
        ],
      ],
    },
    reais: {
      natum: { jeito: "nat" },
      vpnsite: { jeito: "vpn" },
      dnssecconf: { jeito: "dnssec" },
      ipsectunel: { jeito: "ipsec" },
      dnssecval: { jeito: "dnssec", dicas: ["mitigação"] },
      ipsecv6: { jeito: "ipsec" },
    },
    porques: {
      ipsectunel: "Tudo trocado: o modo túnel protege o <b>pacote inteiro</b> e é muito usado em VPN.",
      dnssecval: "Autenticidade da <b>origem</b> e <b>integridade</b>: é o que o DNSSEC oferece.",
      ipsecv6: "O IPsec funciona no <b>IPv4 e no IPv6</b>.",
    },
  },

  {
    id: "isca",
    capa: [["env"], "golpista", "betoFeliz"],
    nome: "O e-mail do falso banco",
    depois: "tunel",
    chaves: [
      "Segurança de redes e defesa cibernética|E-mail seguro: SPF, DKIM e DMARC",
      "Segurança de redes e defesa cibernética|Phishing e zero-day",
    ],
    revisao: ["spfdkim", "phishmal", "spearpers"],
    fontes: [
      ["RFC 7208, SPF", "https://www.rfc-editor.org/rfc/rfc7208"],
      ["RFC 6376, DKIM", "https://www.rfc-editor.org/rfc/rfc6376"],
      ["RFC 7489, DMARC", "https://www.rfc-editor.org/rfc/rfc7489"],
      ["CERT.br, cartilha sobre phishing", "https://cartilha.cert.br/fasciculos/"],
    ],
    passos: () => [
      {
        t: "Seu cartão será bloqueado!",
        blocos: [
          "É como o golpista engana por <b>mensagem</b> e como o e-mail prova <b>quem mandou</b>.",
          "Três siglas parecidas e três tipos de golpe. É só saber separar.",
          "Domínio é o nome depois do @, como cidade.gov.br.",
        ],
        bt: "Ver o golpe",
      },
      {
        t: "Phishing é enganar",
        jeito: "phishing",
        txt: "O e-mail do banco era falso. Isso é <b>phishing</b>: fingir ser alguém de confiança para você <b>entregar dados</b> ou clicar. É <b>golpe</b>, não é vírus, mas pode trazer um.",
        bt: "E quando é sob medida?",
        d: [
          "caminho",
          [
            ["golpista", "finge"],
            ["env", "a isca"],
            ["betoFeliz", "Beto"],
          ],
        ],
      },
      {
        t: "Rede, arpão e baleia",
        jeito: "alvo",
        txt: "<b>Phishing</b> comum: para todo mundo. <b>Spear phishing</b>: <b>personalizado</b> para um grupo ou pessoa. <b>Whaling</b>: mira o <b>chefe</b>, como o prefeito (numa empresa, o <b>CEO</b>, chefe geral, ou o <b>CFO</b>, das finanças).",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["grupo", "Phishing", "mensagem para milhares"],
          ["caio", "Spear phishing", "com o seu nome e cargo"],
          ["=chefe", "Whaling", "o prefeito, o diretor"],
        ],
      },
      {
        t: "Oi, Caio! Sobre o servidor novo",
        jeito: "alvo",
        txt: "O e-mail falso cita o nome, o cargo e o projeto de Caio, um técnico da prefeitura. Que golpe é?",
        op: ["Spear phishing", "Whaling"],
        ok: 0,
        d: [
          "caminho",
          [
            ["golpista", "o golpista"],
            ["caio", "Caio"],
          ],
        ],
        sim: "Foi <b>feito para o Caio</b>, com detalhes reais do trabalho dele.",
        nao: "Whaling mira o <b>alto comando</b>. O Caio é técnico da TI.",
      },
      {
        t: "A falha que ninguém conhece",
        jeito: "zero",
        txt: "O programa da prefeitura estava em dia e caiu mesmo assim. <b>Zero-day</b> é a falha usada <b>antes de existir correção</b>: o dono teve <b>zero dias</b> para arrumar. Assinatura não ajuda.",
        bt: "E como provar quem mandou?",
        d: [
          "caminho",
          [
            ["prego", "falha"],
            ["golpista", "ataque"],
            ["pc", "sem correção"],
          ],
        ],
      },
      {
        t: "A lista e o selo",
        jeito: "spfdkim",
        txt: "<b>SPF</b>: lista de <b>servidores que podem enviar</b> e-mail pelo domínio. <b>DKIM</b>: <b>assinatura digital</b> na mensagem; o servidor assina com uma chave secreta, e quem recebe confere com a <b>chave pública</b>.",
        bt: "E se falhar?",
        d: [
          "compara",
          ["caderno", "SPF", "quem pode enviar", "lista"],
          ["cad", "DKIM", "não foi alterada", "assinatura"],
        ],
      },
      {
        t: "O que fazer com o falso",
        jeito: "dmarc",
        txt: "Caio usa o <b>DMARC</b>. Ele usa SPF e DKIM e diz <b>o que fazer</b> se falharem: nada, <b>quarentena</b> ou <b>rejeitar</b>. E manda relatórios ao dono.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["olho", "none", "só observa"],
          ["extintor", "quarantine", "separa, como spam"],
          ["errado", "reject", "recusa"],
        ],
      },
      {
        t: "Um servidor de fora da lista",
        jeito: "spfdkim",
        txt: "Um e-mail diz ser da prefeitura, mas veio de um servidor que não está na lista publicada. Quem acusa?",
        op: ["O SPF acusa", "O DKIM acusa"],
        ok: 0,
        d: [
          "caminho",
          [
            ["servidor", "de fora"],
            ["env", "@cidade"],
          ],
        ],
        sim: "O SPF confere se o servidor que enviou <b>está na lista</b> da prefeitura.",
        nao: "O DKIM olha a <b>assinatura</b>. Quem compara o servidor com a lista é o SPF.",
      },
      {
        real: "spfassina",
        arte: liga(["assina", LI, "DKIM", VE], ["lista", AM, "SPF", VE]),
        por: "O item descreveu o <b>DKIM</b>. O SPF é a <b>lista</b> de quem pode enviar.",
      },
      {
        real: "spearwhale",
        arte: liga(["spear", LI, "alvo escolhido", VE], ["whaling", AM, "chefia", VE]),
        por: "<b>Spear</b>: grupo ou pessoa escolhida. <b>Whaling</b>: a chefia.",
      },
      {
        real: "t_dmarc",
        arte: liga(["SPF e DKIM", LI, "conferem", VE], ["DMARC", AM, "decide", VE]),
        por: "O DMARC <b>depende</b> dos outros dois e define a política.",
      },
    ],
    jeitos: {
      phishing: [
        [
          {
            t: "É como a pescaria",
            txt: "A <b>isca</b> parece comida. O anzol está <b>escondido</b>.",
            d: [
              "caminho",
              [
                ["golpista", "joga"],
                ["env", "a isca"],
                ["beto", "o peixe"],
              ],
            ],
          },
        ],
        [
          {
            t: "Tem pressa ou prêmio?",
            txt: "“Só hoje”, “último aviso”: <b>desconfie</b>.",
            bt: "E o link?",
            d: ["frases", ["Sua conta <mark>será bloqueada</mark>!"]],
          },
          {
            t: "Não clique",
            txt: "Entre pelo <b>endereço que você já conhece</b>.",
            d: ["frases", ["banc<s>0</s>-seguro.com"]],
          },
        ],
      ],
      alvo: [
        [
          {
            t: "É como pescar",
            txt: "Com <b>rede</b> vem de tudo. Com <b>arpão</b>, um peixe. Atrás da <b>baleia</b>, só o maior.",
            d: [
              "caminho",
              [
                ["=rede", "phishing"],
                ["=arpão", "spear"],
                ["=baleia", "whaling"],
              ],
            ],
          },
        ],
        [
          {
            t: "Serve para qualquer um?",
            txt: "<b>Phishing</b> comum.",
            bt: "Sabe o seu nome?",
            d: ["frases", ["Prezado <mark>cliente</mark>", "comum"]],
          },
          {
            t: "Spear",
            txt: "Pesquisou você antes, talvez por <b>OSINT</b>.",
            bt: "E o presidente?",
            d: ["frases", ["Caio, sobre <mark>o servidor</mark>", "spear"]],
          },
          {
            t: "Whaling",
            txt: "<b>CEO</b> é o presidente. <b>CFO</b>, o diretor financeiro.",
            d: ["frases", ["Senhora <mark>presidente</mark>", "whaling"]],
          },
        ],
      ],
      zero: [
        [
          {
            t: "É como a porta com defeito",
            txt: "O ladrão descobriu <b>antes do dono</b>. Não dá para trocar o que ninguém sabe.",
            d: ["muda", ["golpista", "Hoje", "só o ladrão sabe"], ["cad", "Depois do aviso", "troca-se a fechadura"]],
          },
        ],
        [
          {
            t: "Já existe correção?",
            txt: "Se não, é <b>zero-day</b>.",
            bt: "E como se proteger?",
            d: ["frases", ["Correção: <s>não existe</s>"]],
          },
          {
            t: "Camadas",
            txt: "Olhar o <b>comportamento</b>, limitar acesso, atualizar logo que der.",
            d: ["frases", ["Saiu a correção? <mark>Instale</mark>"]],
          },
        ],
      ],
      spfdkim: [
        [
          {
            t: "É como a carta da empresa",
            txt: "Só <b>dois carteiros</b> trabalham para ela. E a carta vai com <b>lacre</b>.",
            d: ["compara", ["carro", "carteiro", "está na lista?", "SPF"], ["cad", "lacre", "está inteiro?", "DKIM"]],
          },
        ],
        [
          {
            t: "Olha o servidor?",
            txt: "<b>SPF</b>.",
            bt: "E a mensagem?",
            d: ["frases", ["IP <mark>200.1.1.1</mark> pode enviar", "SPF"]],
          },
          {
            t: "DKIM",
            txt: "Chave <b>privada assina</b>, chave <b>pública</b> confere.",
            d: ["frases", ["Assinatura <mark>confere</mark>", "DKIM"]],
          },
        ],
      ],
      dmarc: [
        [
          {
            t: "É como a ordem ao porteiro",
            txt: "“Sem crachá: <b>anote</b>, <b>faça esperar</b> ou <b>mande embora</b>.”",
            d: [
              "caminho",
              [
                ["olho", "anota"],
                ["=espera", "separa"],
                ["errado", "recusa"],
              ],
            ],
          },
        ],
        [
          {
            t: "Passou no SPF ou no DKIM?",
            txt: "E com o <b>mesmo domínio</b> que aparece? Entra.",
            bt: "E se não?",
            d: ["frases", ["De: ana@<mark>padaria.com.br</mark>"]],
          },
          {
            t: "Vale a política do dono",
            txt: "Quem escolhe é o <b>dono do domínio</b>.",
            d: ["frases", ["p=<mark>reject</mark>", "recusa"]],
          },
        ],
      ],
    },
    reais: {
      spfassina: { jeito: "spfdkim", dicas: ["matematicamente"] },
      spearwhale: { jeito: "alvo", dicas: ["CFO"] },
      t_dmarc: { jeito: "dmarc" },
      spfdkim: { jeito: "spfdkim" },
      phishmal: { jeito: "phishing" },
      spearpers: { jeito: "alvo" },
    },
    porques: {
      spfdkim: "Os dois ajudam a conferir o <b>remetente</b>.",
      phishmal: "Isso é <b>ransomware</b>. Phishing é o golpe da mensagem falsa.",
      spearpers: "No spear phishing, a <b>personalização</b> é justamente o que engana.",
    },
  },

  {
    id: "wifiseg",
    capa: [["wifi"], "aluna2", "golpista"],
    nome: "A senha do Wi-Fi",
    depois: "isca",
    chaves: [
      "Segurança de redes e defesa cibernética|Wi-Fi seguro: WEP, WPA, WPA2 e WPA3",
      "Segurança de redes e defesa cibernética|EAP, 802.1X e autenticação por contexto",
    ],
    revisao: ["owe", "wpa3ent", "radius3"],
    fontes: [
      ["Wi-Fi Alliance, segurança", "https://www.wi-fi.org/discover-wi-fi/security"],
      ["RFC 3748, EAP", "https://www.rfc-editor.org/rfc/rfc3748"],
      ["RFC 2865, RADIUS", "https://www.rfc-editor.org/rfc/rfc2865"],
    ],
    passos: () => [
      {
        t: "Quem está no Wi-Fi do prédio?",
        blocos: [
          "É a proteção do <b>Wi-Fi</b>: como embaralha os dados e como confere quem entra.",
          "Ordem das versões e a novidade do WPA3 são os itens que caem.",
          "Força bruta é tentar todas as senhas. Dicionário é tentar as mais usadas.",
        ],
        bt: "Ver a linha do tempo",
      },
      {
        t: "Do pior ao melhor",
        jeito: "versoes",
        txt: "O roteador oferece padrões de proteção. O <b>WEP</b> é o primeiro e é <b>inseguro</b>. O <b>WPA</b> foi um remendo. O <b>WPA2</b> trouxe o <b>AES</b>. O <b>WPA3</b> é o atual.",
        bt: "O que o WPA3 tem?",
        d: [
          "lista",
          ["errado", "WEP", "RC4, quebrado"],
          ["=WPA", "WPA", "TKIP, provisório"],
          ["=WPA2", "WPA2", "AES"],
          ["certo", "WPA3", "SAE"],
        ],
      },
      {
        t: "Uma tentativa de cada vez",
        jeito: "sae",
        txt: "No WPA3, o <b>SAE</b> (simultaneous authentication of equals) impede que o estranho capture o começo da conversa e teste senhas <b>em casa</b>. Resiste a <b>dicionário e força bruta</b>.",
        bt: "E o Wi-Fi sem senha?",
        d: [
          "compara",
          ["golpista", "sem SAE", "testa milhões em casa", "fácil"],
          ["cad", "com SAE", "precisa tentar na rede", "difícil"],
        ],
      },
      {
        t: "Que configuração escolher?",
        jeito: "versoes",
        txt: "O roteador novo do salão oferece WEP e WPA3. Qual Caio deve marcar para Dona Neide?",
        op: ["WEP", "WPA3"],
        ok: 1,
        d: [
          "caminho",
          [
            ["caio", "Caio"],
            ["roteador", "o salão"],
          ],
        ],
        sim: "É a <b>mais nova</b> e não deixa o estranho testar senhas em casa.",
        nao: "O WEP foi <b>quebrado</b> há muitos anos. Não deve ser usado.",
      },
      {
        t: "Aberto, mas embaralhado",
        jeito: "aberta",
        txt: "Para os convidados, há o <b>OWE</b> (opportunistic wireless encryption), do WPA3: rede <b>aberta</b>, <b>sem senha</b> compartilhada, mas cada conexão é criptografada.",
        bt: "E na empresa?",
        d: [
          "compara",
          ["loja", "aberta comum", "todos podem ler", "exposta"],
          ["cad", "aberta com OWE", "sem senha, com sigilo", "melhor"],
        ],
      },
      {
        t: "Pessoal ou da empresa",
        jeito: "empresa",
        txt: "<b>Personal</b>: uma senha para todos. <b>Enterprise</b>: cada um com <b>seu login</b>, bom para a administradora. O modo de <b>192 bits</b> é para redes <b>sensíveis</b>, como governo e indústria.",
        bt: "Quem confere o login?",
        d: [
          "compara",
          ["loja", "Personal", "a mesma senha", "casa"],
          ["crach", "Enterprise", "cada um com a sua", "empresa"],
        ],
      },
      {
        t: "O porteiro, a conversa e a lista",
        jeito: "porta",
        txt: "O <b>802.1X</b> tranca a porta da rede até a pessoa provar quem é. O <b>EAP</b> é a <b>conversa</b> do login. O <b>RADIUS</b> confere: <b>autentica</b> (quem é), <b>autoriza</b> (o que pode) e <b>contabiliza</b> (anota o uso).",
        bt: "O RADIUS esconde tudo?",
        d: [
          "caminho",
          [
            ["jovem", "a pessoa"],
            ["roteador", "802.1X"],
            ["agenda", "RADIUS"],
          ],
        ],
      },
      {
        t: "Só a senha vai escondida",
        jeito: "radius",
        txt: "O <b>RADIUS</b> viaja por <b>UDP</b> (envio sem confirmar a chegada): porta <b>1812</b> para entrar, <b>1813</b> para contabilizar. No padrão básico, esconde <b>só a senha</b>, não tudo.",
        bt: "E se o login for estranho?",
        d: [
          "compara",
          ["cad", "a senha", "vai escondida", "protegida"],
          ["olho", "o resto", "nome e outros dados", "visível"],
        ],
      },
      {
        t: "O contexto também conta",
        jeito: "contexto",
        txt: "Na <b>autenticação por contexto</b>, o sistema olha <b>lugar, hora e aparelho</b>. Se algo foge do normal, pede mais uma prova.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["fone", "aparelho novo"],
            ["lupa", "estranhou"],
            ["=+1", "prova a mais"],
          ],
        ],
      },
      {
        t: "Login às 3h, em outro país",
        jeito: "contexto",
        txt: "São 3h. A conta do Caio entra com a senha certa, mas de um país onde ele nunca esteve. O que o sistema faz?",
        op: ["Libera", "Pede outra prova"],
        ok: 1,
        d: [
          "caminho",
          [
            ["sombra", "alguém"],
            ["tela", "o sistema"],
          ],
        ],
        sim: "A senha bate, mas <b>hora e lugar</b> fogem do normal do Caio.",
        nao: "Senha certa pode ser <b>senha roubada</b>. Lugar e hora estranhos pedem mais uma prova.",
      },
      {
        real: "saewpa3",
        arte: liga(["SAE", LI, "WPA3", VE], ["teste em casa", AM, "não funciona", VE]),
        por: "É o <b>SAE</b>, do WPA3: resiste a dicionário e força bruta.",
      },
      {
        real: "wpaantigo",
        arte: liga(["mais antigo", LI, "WEP", VE], ["WPA", AM, "veio depois", VE]),
        por: "O mais antigo é o <b>WEP</b>, não o WPA.",
      },
      {
        real: "radiustudo",
        arte: liga(["senha", LI, "escondida", VE], ["todo o resto", AM, "não", CO]),
        por: "O RADIUS básico esconde <b>só a senha</b>. “Completamente” e “todas” entregam o erro.",
      },
    ],
    jeitos: {
      versoes: [
        [
          {
            t: "É como as fechaduras",
            txt: "A primeira abria com um <b>grampo</b>. Cada nova corrigiu a anterior.",
            d: [
              "caminho",
              [
                ["prego", "WEP"],
                ["chave", "WPA2"],
                ["cad", "WPA3"],
              ],
            ],
          },
        ],
        [
          {
            t: "Tem a letra E?",
            txt: "W<b>E</b>P: o velho, que ficou para trás.",
            bt: "E entre os WPA?",
            d: ["frases", ["<s>WEP</s>", "nunca use"]],
          },
          {
            t: "Quanto maior, melhor",
            txt: "WPA, depois <b>2</b>, depois <b>3</b>.",
            d: ["frases", ["WPA<mark>3</mark>", "atual"]],
          },
        ],
      ],
      sae: [
        [
          {
            t: "É como o cadeado da mala",
            txt: "Se ele <b>leva a mala</b>, testa a noite toda. Se fica na sua mão, <b>só tenta na sua frente</b>.",
            d: [
              "compara",
              ["golpista", "levou a mala", "testa à vontade", "sem SAE"],
              ["ana", "a mala é sua", "uma tentativa", "com SAE"],
            ],
          },
        ],
        [
          {
            t: "Dá para testar longe da rede?",
            txt: "Com SAE, <b>não</b>.",
            bt: "E a senha fraca?",
            d: ["frases", ["Tente <mark>aqui, uma por vez</mark>"]],
          },
          {
            t: "Ainda escolha uma boa",
            txt: "O SAE ajuda, mas senha óbvia <b>pode ser adivinhada</b>.",
            d: ["frases", ["<s>12345678</s>"]],
          },
        ],
      ],
      aberta: [
        [
          {
            t: "É como conversar no café",
            txt: "Mesa ao lado ouve tudo. Com o OWE, cada mesa tem uma <b>cabine</b>.",
            d: ["compara", ["grupo", "salão", "todos ouvem", "aberta"], ["fone", "cabine", "só vocês", "OWE"]],
          },
        ],
        [
          {
            t: "Pede senha?",
            txt: "<b>Não</b>. Esse é o ponto.",
            bt: "Então protege o quê?",
            d: ["frases", ["Rede <mark>sem senha</mark>", "OWE"]],
          },
          {
            t: "A escuta",
            txt: "Mas <b>não prova</b> que o café é quem diz ser.",
            d: ["frases", ["Sigilo <mark>sim</mark>, identidade <s>não</s>"]],
          },
        ],
      ],
      empresa: [
        [
          {
            t: "É como a chave da casa e o crachá",
            txt: "Em casa, <b>uma chave</b> para todos. Na empresa, <b>um crachá</b> por pessoa.",
            d: [
              "compara",
              ["chave", "em casa", "a mesma para todos", "Personal"],
              ["crach", "na empresa", "um por pessoa", "Enterprise"],
            ],
          },
        ],
        [
          {
            t: "Alguém saiu?",
            txt: "Na Enterprise, desliga <b>só a conta dele</b>.",
            bt: "E os 192 bits?",
            d: ["frases", ["Conta do Caio: <s>ativa</s>"]],
          },
          {
            t: "Para o mais delicado",
            txt: "Governo, indústria, defesa.",
            d: ["frases", ["<mark>192 bits</mark>", "rede sensível"]],
          },
        ],
      ],
      porta: [
        [
          {
            t: "É como entrar no prédio",
            txt: "A <b>catraca</b> trava. Você <b>se apresenta</b>. A <b>portaria</b> confere a lista.",
            d: [
              "lista",
              ["cad", "Catraca", "802.1X"],
              ["voz", "Apresentação", "EAP"],
              ["agenda", "Portaria", "RADIUS"],
            ],
          },
        ],
        [
          {
            t: "Quem tranca?",
            txt: "<b>802.1X</b>, no switch ou no Wi-Fi.",
            bt: "Quem conversa?",
            d: ["frases", ["Porta <mark>fechada</mark> até o login"]],
          },
          {
            t: "EAP",
            txt: "Um molde que aceita <b>senha, certificado</b> e outros.",
            bt: "Quem decide?",
            d: ["frases", ["Quem é você? <mark>Sou o Caio</mark>"]],
          },
          {
            t: "RADIUS",
            txt: "Diz <b>quem é</b>, <b>o que pode</b> e <b>anota o uso</b>.",
            d: ["frases", ["Entrou <mark>às 9h</mark>, saiu às 18h"]],
          },
        ],
      ],
      radius: [
        [
          {
            t: "É como o formulário com tarja",
            txt: "A <b>senha</b> está coberta. O resto da folha <b>dá para ler</b>.",
            d: [
              "caminho",
              [
                ["doc", "a folha"],
                ["cad", "a senha"],
                ["olho", "o resto"],
              ],
            ],
          },
        ],
        [
          {
            t: "O item diz “tudo”?",
            txt: "<b>Errado</b>: é só a senha.",
            bt: "Que portas?",
            d: ["frases", ["Usuário: <mark>caio</mark>", "visível"]],
          },
          {
            t: "1812 e 1813",
            txt: "A primeira para <b>entrar</b>, a segunda para <b>contabilizar</b>.",
            d: ["frases", ["UDP <mark>1812</mark> e <mark>1813</mark>"]],
          },
        ],
      ],
      contexto: [
        [
          {
            t: "É como o cartão do banco",
            txt: "Compra em <b>outro país</b>? O banco liga: “é você?”",
            d: [
              "caminho",
              [
                ["cart", "compra longe"],
                ["fone", "é você?"],
                ["certo", "libera"],
              ],
            ],
          },
        ],
        [
          {
            t: "Está igual a sempre?",
            txt: "Mesmo aparelho, mesma cidade: <b>entra direto</b>.",
            bt: "E se não?",
            d: ["frases", ["Rio, 9h, <mark>seu celular</mark>"]],
          },
          {
            t: "Pede mais",
            txt: "Um código, uma <b>digital</b>, ou bloqueia.",
            d: ["frases", ["Aparelho novo: <mark>digite o código</mark>"]],
          },
        ],
      ],
    },
    reais: {
      saewpa3: { jeito: "sae", dicas: ["equals"] },
      wpaantigo: { jeito: "versoes" },
      radiustudo: { jeito: "radius" },
      owe: { jeito: "aberta" },
      wpa3ent: { jeito: "empresa" },
      radius3: { jeito: "porta", dicas: ["contabilidade"] },
    },
    porques: {
      owe: "O OWE é para rede <b>aberta</b>, sem senha compartilhada.",
      wpa3ent: "É o contrário: 192 bits é para redes <b>sensíveis</b>, como governo e indústria.",
      radius3: "<b>Autenticar, autorizar e contabilizar</b>, em UDP 1812 e 1813.",
    },
  },

  {
    id: "enxurrada",
    capa: [["loja"], "aluna2", "golpista"],
    nome: "Cliente falso demais",
    depois: "wifiseg",
    chaves: ["Segurança de redes e defesa cibernética|DoS, DDoS, botnets, ping da morte e UDP flood"],
    revisao: ["ddoscamada", "ddosautent", "t_pingmorte"],
    fontes: [
      ["Cloudflare, o que é um ataque DDoS", "https://www.cloudflare.com/pt-br/learning/ddos/what-is-a-ddos-attack/"],
      ["Cloudflare, SYN flood", "https://www.cloudflare.com/pt-br/learning/ddos/syn-flood-ddos-attack/"],
      ["Cloudflare, ping da morte", "https://www.cloudflare.com/pt-br/learning/ddos/ping-of-death-ddos-attack/"],
    ],
    passos: () => [
      {
        t: "O site caiu no Dia das Mães",
        blocos: [
          "É lotar um serviço com pedidos falsos até ele <b>parar</b>.",
          "A banca troca os nomes dos ataques e o que eles derrubam.",
          "O TCP começa com SYN, SYN-ACK e ACK.",
        ],
        bt: "Ver a enxurrada",
      },
      {
        t: "Um atacante ou milhares",
        jeito: "dois",
        txt: "<b>DoS</b> (negação de serviço): <b>uma</b> origem. <b>DDoS</b> (distribuído): <b>muitas</b>. Os dois atingem a <b>disponibilidade</b>, o serviço estar no ar. Não é a autenticidade, que é ser mesmo de quem diz ser.",
        bt: "De onde vêm tantos?",
        d: [
          "compara",
          ["golpista", "DoS", "uma origem", "bloqueia fácil"],
          ["grupo", "DDoS", "muitas origens", "difícil de barrar"],
        ],
      },
      {
        t: "Um exército sem saber",
        jeito: "botnet",
        txt: "Os milhares são uma <b>botnet</b>: aparelhos <b>infectados</b>, como câmeras. O <b>botmaster</b> dá a ordem, e todos atacam a <b>vítima</b>.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["golpista", "botmaster"],
            ["grupo", "os bots"],
            ["loja", "a vítima"],
          ],
        ],
      },
      {
        t: "Quem fica sobrecarregado?",
        jeito: "botnet",
        txt: "O golpista manda dez mil câmeras infectadas acessarem o site da floricultura. Quem fica sobrecarregado?",
        op: ["O botmaster", "O site da floricultura"],
        ok: 1,
        d: [
          "caminho",
          [
            ["golpista", "dá a ordem"],
            ["camera", "câmeras"],
            ["loja", "o site"],
          ],
        ],
        sim: "Os dez mil acessos vão para o <b>alvo</b>: o site de Rosa.",
        nao: "O botmaster só <b>dá a ordem</b>. O peso cai sobre quem recebe os acessos.",
      },
      {
        t: "Meio aperto de mão",
        jeito: "syn",
        txt: "No TCP, a conversa abre com <b>SYN</b> (posso?), <b>SYN-ACK</b> e <b>ACK</b>; <b>FIN</b> é o que encerra. No <b>SYN flood</b>, chegam muitos SYN, o servidor guarda lugar, o <b>ACK nunca vem</b> e a fila de conexões enche.",
        bt: "E com outros protocolos?",
        d: [
          "caminho",
          [
            ["=SYN", "posso?"],
            ["=SYN-ACK", "pode!"],
            ["errado", "silêncio"],
          ],
        ],
      },
      {
        t: "Pacote gigante e porta fechada",
        jeito: "outros",
        txt: "<b>UDP flood</b>: enxurrada de pacotes UDP (sem aperto de mão) em portas ao acaso. <b>Ping da morte</b>: ping é a mensagem <b>ICMP</b> “está aí?”; um <b>maior que o permitido</b> trava sistema antigo.",
        bt: "Como se defender?",
        d: [
          "compara",
          ["grupo", "UDP flood", "muitos pacotes", "quantidade"],
          ["env", "ping da morte", "um pacote defeituoso", "tamanho"],
        ],
      },
      {
        t: "Várias barreiras",
        jeito: "defesa",
        txt: "Para o próximo Dia das Mães: <b>limite de pedidos</b>, <b>filtro</b> e uma <b>rede de distribuição</b> grande, que absorve o volume. Firewall sozinho não resolve.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["escudo", "filtra"],
            ["=limite", "segura"],
            ["grupo", "distribui"],
          ],
        ],
      },
      {
        t: "Mil pedidos e nenhuma volta",
        jeito: "syn",
        txt: "O servidor de Rosa recebeu mil pedidos, respondeu a todos e ficou esperando o último passo. Que ataque é?",
        op: ["SYN flood", "UDP flood"],
        ok: 0,
        d: [
          "caminho",
          [
            ["grupo", "mil pedidos"],
            ["pc", "o servidor"],
          ],
        ],
        sim: "Faltou o <b>ACK</b>: as mil conexões ficaram pela metade.",
        nao: "O UDP <b>não tem</b> aperto de mão. Não haveria último passo para esperar.",
      },
      {
        real: "ddosdif",
        arte: liga(["DoS", LI, "uma origem", VE], ["DDoS", AM, "muitas", VE]),
        por: "A diferença é essa: <b>múltiplas origens</b> no DDoS.",
      },
      {
        real: "synfin",
        arte: liga(["SYN flood", LI, "flag SYN", VE], ["FIN", AM, "trocaram", CO]),
        por: "O pacote é <b>SYN</b>, não FIN. E enche a fila de conexões do <b>servidor</b>.",
      },
      {
        real: "botmaster",
        arte: liga(["botmaster", LI, "comanda", VE], ["vítima", AM, "satura", VE]),
        por: "Quem satura é a <b>vítima</b>. O botmaster só comanda.",
      },
    ],
    jeitos: {
      dois: [
        [
          {
            t: "É como o balcão lotado",
            txt: "<b>Uma pessoa</b> perguntando sem parar, ou <b>um ônibus inteiro</b> que não compra nada.",
            d: [
              "compara",
              ["beto", "um chato", "dá para tirar", "DoS"],
              ["grupo", "um ônibus", "quem é cliente?", "DDoS"],
            ],
          },
        ],
        [
          {
            t: "Quantas origens?",
            txt: "O segundo D é de <b>distribuído</b>.",
            bt: "O que se perde?",
            d: ["frases", ["<mark>D</mark>DoS", "distribuído"]],
          },
          {
            t: "O serviço para",
            txt: "Ninguém leu nem mudou nada: caiu a <b>disponibilidade</b>.",
            d: ["frases", ["Site <s>fora do ar</s>"]],
          },
        ],
      ],
      botnet: [
        [
          {
            t: "É como marionetes",
            txt: "Os bonecos se mexem. A <b>mão</b> está escondida.",
            d: [
              "caminho",
              [
                ["golpista", "a mão"],
                ["grupo", "os bonecos"],
                ["loja", "o alvo"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem está infectado?",
            txt: "Os <b>bots</b>: câmera, roteador, computador. O dono nem percebe.",
            bt: "E o rootkit?",
            d: ["frases", ["Sua <mark>câmera</mark> pode ser um bot"]],
          },
          {
            t: "É outra coisa",
            txt: "O rootkit <b>esconde</b> o invasor. Botnet é a <b>rede</b> comandada.",
            d: ["frases", ["Rede de bots", "<mark>botnet</mark>"]],
          },
        ],
      ],
      syn: [
        [
          {
            t: "É como reservar e não vir",
            txt: "Mil reservas falsas. Mesas <b>guardadas</b>, restaurante vazio.",
            d: [
              "caminho",
              [
                ["voz", "reserva"],
                ["agenda", "mesa guardada"],
                ["errado", "não vem"],
              ],
            ],
          },
        ],
        [
          {
            t: "Que passo falta?",
            txt: "O <b>terceiro</b>, o ACK.",
            bt: "O que enche?",
            d: ["frases", ["SYN, SYN-ACK, <s>ACK</s>"]],
          },
          {
            t: "A fila de conexões",
            txt: "Memória reservada para quem <b>nunca responde</b>.",
            d: ["frases", ["Meia conexão <mark>× 10 mil</mark>"]],
          },
        ],
      ],
      outros: [
        [
          {
            t: "É como a caixa de correio",
            txt: "<b>Mil panfletos</b> entopem. Ou <b>uma caixa enorme</b> quebra a portinha.",
            d: [
              "compara",
              ["doc", "mil panfletos", "entope", "UDP flood"],
              ["env", "caixa enorme", "quebra", "ping da morte"],
            ],
          },
        ],
        [
          {
            t: "É muita coisa?",
            txt: "<b>Flood</b> é enchente.",
            bt: "E se é uma só?",
            d: ["frases", ["UDP para <mark>portas ao acaso</mark>"]],
          },
          {
            t: "Tamanho errado",
            txt: "Acima de <b>65.535 bytes</b>. Sistemas atuais já se protegem.",
            d: ["frases", ["Ping de <s>70 mil bytes</s>"]],
          },
        ],
      ],
      defesa: [
        [
          {
            t: "É como o dia de promoção",
            txt: "Senha na porta, segurança na fila e <b>mais lojas</b> abertas.",
            d: [
              "caminho",
              [
                ["=senha", "limite"],
                ["escudo", "filtro"],
                ["loja", "mais lojas"],
              ],
            ],
          },
        ],
        [
          {
            t: "O item diz “apenas”?",
            txt: "Uma medida só <b>não basta</b>.",
            bt: "Qual delas aguenta volume?",
            d: ["frases", ["<s>Apenas</s> o firewall"]],
          },
          {
            t: "A rede grande",
            txt: "Muitos servidores pelo mundo <b>dividem</b> a enxurrada.",
            d: ["frases", ["100 cidades <mark>dividem</mark> o ataque"]],
          },
        ],
      ],
    },
    reais: {
      ddosdif: { jeito: "dois" },
      synfin: { jeito: "syn", dicas: ["flag"] },
      botmaster: { jeito: "botnet", dicas: ["saturação"] },
      ddoscamada: { jeito: "defesa" },
      ddosautent: { jeito: "dois" },
      t_pingmorte: { jeito: "outros" },
    },
    porques: {
      ddoscamada: "Limite, filtro e distribuição, <b>juntos</b>. É a defesa em camadas.",
      ddosautent: "Parar o serviço atinge a <b>disponibilidade</b>, não a autenticidade.",
      t_pingmorte: "O problema é o <b>tamanho</b> do pacote, não a quantidade.",
    },
  },

  {
    id: "disfarce",
    capa: [["escola"], "aluna2", "golpista"],
    nome: "Fingir ser outro",
    depois: "enxurrada",
    chaves: [
      "Segurança de redes e defesa cibernética|Sniffers e traffic shaping",
      "Segurança de redes e defesa cibernética|MAC flooding, IP spoofing, ARP spoofing e DNS poisoning",
    ],
    revisao: ["balde", "emailspoof", "t_macflood"],
    fontes: [
      ["CERT.br, Cartilha de Segurança para Internet", "https://cartilha.cert.br/livro/"],
      ["Cloudflare, envenenamento de DNS", "https://www.cloudflare.com/pt-br/learning/dns/dns-cache-poisoning/"],
      ["Cloudflare, IP spoofing", "https://www.cloudflare.com/pt-br/learning/ddos/glossary/ip-spoofing/"],
      ["RFC 2475, controle de tráfego", "https://www.rfc-editor.org/rfc/rfc2475"],
    ],
    passos: () => [
      {
        t: "Quem está ouvindo a rede?",
        blocos: [
          "<b>Sniffer</b> escuta. <b>Spoofing</b> finge. <b>Flooding</b> lota.",
          "São nomes em inglês parecidos. Pegue o verbo e você acerta.",
          "MAC é o número da placa de rede. O switch entrega só ao MAC certo; o ARP liga IP a MAC.",
        ],
        bt: "Primeiro, escutar",
      },
      {
        t: "O ouvido da rede",
        jeito: "sniffer",
        txt: "Para escutar a rede, Caio usa um <b>sniffer</b>: captura e mostra pacotes. Serve para <b>consertar</b> ou para <b>espionar</b>. Precisa de <b>permissão</b> no sistema e de uma placa que aceite.",
        bt: "E controlar o fluxo?",
        d: [
          "compara",
          ["caio", "administrador", "acha o defeito", "bom uso"],
          ["golpista", "atacante", "lê o que passa aberto", "mau uso"],
        ],
      },
      {
        t: "A torneira do tráfego",
        jeito: "shaping",
        txt: "<b>Traffic shaping</b> regula o <b>ritmo</b>: guarda e solta aos poucos. No <b>balde furado</b>, entra em rajada e sai em <b>taxa fixa</b>. <b>Policiamento</b> é outra coisa: descarta o excesso. O balde serve aos dois.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["grupo", "entra em rajada"],
            ["banco", "o balde"],
            ["=1, 1, 1", "sai igual"],
          ],
        ],
      },
      {
        t: "A rede trava com o vídeo",
        jeito: "shaping",
        txt: "O vídeo chega em rajada e trava a escola. Caio quer que o tráfego saia em ritmo constante. O que ligar?",
        op: ["Sniffer", "Traffic shaping"],
        ok: 1,
        d: [
          "caminho",
          [
            ["caio", "Caio"],
            ["roteador", "a saída"],
          ],
        ],
        sim: "Ele segura a rajada do vídeo e <b>molda</b> o ritmo da saída.",
        nao: "O sniffer só <b>observa</b>. Quem regula o ritmo é o shaping.",
      },
      {
        t: "Fingir é spoofing",
        jeito: "spoof",
        txt: "O aviso parecia da diretora. Fingir é <b>spoofing</b>. No <b>IP</b>, origem falsa. No <b>ARP</b>, “esse IP é meu” na rede local. No <b>e-mail</b>, remetente falso.",
        bt: "E no DNS?",
        d: [
          "lista",
          ["env", "IP spoofing", "remetente falso no pacote"],
          ["roteador", "ARP spoofing", "finge ser o roteador"],
          ["=@", "E-mail spoofing", "remetente falso na mensagem"],
        ],
      },
      {
        t: "A placa trocada",
        jeito: "dns",
        txt: "No <b>DNS poisoning</b> (um tipo de DNS spoofing), uma resposta falsa entra no <b>cache</b>, a memória de respostas. Você digita certo e cai no <b>site errado</b>, que rouba dados ou instala malware.",
        bt: "E no switch?",
        d: [
          "muda",
          ["loja", "Resposta certa", "o site verdadeiro"],
          ["golpista", "Cache envenenado", "cópia do golpista"],
        ],
      },
      {
        t: "Lotar a memória do switch",
        jeito: "mac",
        txt: "<b>MAC flooding</b>: chegam <b>milhares de MACs falsos</b>. A tabela do switch enche, e ele passa a mandar <b>para todos</b>, como um hub (aparelho que só repete tudo).",
        bt: "Agora eu tento",
        d: [
          "muda",
          ["switch", "Tabela normal", "só para a porta certa"],
          ["grupo", "Tabela cheia", "para todo mundo"],
        ],
      },
      {
        t: "Digitou certo e caiu no site falso",
        jeito: "dns",
        txt: "Rita digitou o endereço do banco sem erro nenhum e caiu numa cópia. O que aconteceu?",
        op: ["MAC flooding", "DNS poisoning"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna2", "digita certo"],
            ["tela", "site falso"],
          ],
        ],
        sim: "O <b>nome</b> certo levou Rita ao <b>IP errado</b>: a resposta do DNS era falsa.",
        nao: "MAC flooding mexe na <b>tabela do switch</b>. Quem troca nome por IP é o DNS.",
      },
      {
        real: "snifferlim",
        arte: liga(["captura", LI, "sim", VE], ["sem limite", AM, "não", CO]),
        por: "Ele captura, sim. Mas <b>depende</b> de permissão, placa e programa.",
      },
      {
        real: "dosniff",
        arte: liga(["DoS", LI, "derruba", VE], ["sniffing e spoofing", AM, "escuta e finge", VE]),
        por: "DoS <b>derruba</b>. Sniffing <b>escuta</b>. Spoofing <b>finge</b>.",
      },
      {
        real: "dnsefeito",
        arte: liga(["site falso", LI, "roubo", VE], ["site falso", AM, "malware", VE]),
        por: "O site falso pode <b>roubar dados</b> e também <b>infectar</b>.",
      },
    ],
    jeitos: {
      sniffer: [
        [
          {
            t: "É como o estetoscópio",
            txt: "O médico <b>ouve</b> para curar. Mas dá para encostar na <b>parede do vizinho</b>.",
            d: [
              "compara",
              ["coracao", "no peito", "para ajudar", "autorizado"],
              ["olho", "na parede", "para bisbilhotar", "espionagem"],
            ],
          },
        ],
        [
          {
            t: "O que ele consegue ler?",
            txt: "O que passa <b>sem criptografia</b>.",
            bt: "E o resto?",
            d: ["frases", ["http: <mark>senha à vista</mark>"]],
          },
          { t: "Só embaralhado", txt: "Por isso o <b>HTTPS</b> importa.", d: ["frases", ["https: <s>x9$k2</s>"]] },
        ],
      ],
      shaping: [
        [
          {
            t: "É como o semáforo da estrada",
            txt: "Em vez de todos juntos, <b>um carro por vez</b>. Ninguém é jogado fora: espera.",
            d: [
              "caminho",
              [
                ["carro", "muitos"],
                ["=sinal", "regula"],
                ["carro", "um a um"],
              ],
            ],
          },
        ],
        [
          {
            t: "Guarda ou joga fora?",
            txt: "<b>Shaping</b> guarda e solta depois.",
            bt: "E se jogar fora?",
            d: ["frases", ["Espera <mark>um pouco</mark>", "shaping"]],
          },
          {
            t: "Isso é policiamento",
            txt: "O excesso é <b>descartado</b>.",
            d: ["frases", ["Passou do limite: <s>fora</s>"]],
          },
        ],
      ],
      spoof: [
        [
          {
            t: "É como a fantasia",
            txt: "O golpista veste a roupa do <b>entregador</b>.",
            d: [
              "caminho",
              [
                ["golpista", "veste"],
                ["crach", "crachá falso"],
                ["ana", "abre a porta"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que foi falsificado?",
            txt: "IP, ARP, e-mail: o nome diz <b>onde</b>.",
            bt: "Como lembrar?",
            d: ["frases", ["<mark>ARP</mark> spoofing", "no ARP"]],
          },
          {
            t: "Spoof é fingir",
            txt: "Sniff é <b>cheirar</b>, farejar.",
            d: ["frases", ["Sni<mark>ff</mark> fareja, <mark>spoof</mark> finge"]],
          },
        ],
      ],
      dns: [
        [
          {
            t: "É como a placa da estrada",
            txt: "Alguém <b>virou a placa</b>. Você dirige certo e chega errado.",
            d: [
              "caminho",
              [
                ["carro", "você"],
                ["errado", "placa virada"],
                ["golpista", "lugar errado"],
              ],
            ],
          },
        ],
        [
          {
            t: "Você digitou errado?",
            txt: "Se digitou <b>certo</b>, desconfie do DNS.",
            bt: "Como evitar?",
            d: ["frases", ["banco.com.br → <s>IP do golpista</s>"]],
          },
          {
            t: "DNSSEC",
            txt: "A resposta <b>assinada</b> não pode ser trocada sem ninguém notar.",
            d: ["frases", ["Assinatura <mark>confere</mark>?"]],
          },
        ],
      ],
      mac: [
        [
          {
            t: "É como o porteiro com a lista cheia",
            txt: "Tantos nomes falsos que ele desiste e <b>grita o recado</b> para o prédio todo.",
            d: ["muda", ["caio", "Lista normal", "entrega na porta"], ["voz", "Lista lotada", "grita para todos"]],
          },
        ],
        [
          {
            t: "Quem é atacado?",
            txt: "O <b>switch</b>.",
            bt: "E o que o atacante ganha?",
            d: ["frases", ["MAC 1, MAC 2, <mark>MAC 9.999</mark>"]],
          },
          {
            t: "Ele ouve tudo",
            txt: "O tráfego chega <b>em todas as portas</b>, e o sniffer dele lê.",
            d: ["frases", ["Para a Ana <s>e para todos</s>"]],
          },
        ],
      ],
    },
    reais: {
      snifferlim: { jeito: "sniffer" },
      dosniff: { jeito: "spoof", dicas: ["sniffing", "indisponibilizar"] },
      dnsefeito: { jeito: "dns" },
      balde: { jeito: "shaping", dicas: ["policiamento", "assíncrona"] },
      emailspoof: { jeito: "spoof" },
      t_macflood: { jeito: "mac" },
    },
    porques: {
      balde: "Entra variável, sai com <b>taxa definida</b>: é o balde furado.",
      emailspoof: "Remetente <b>falsificado</b> no e-mail: é spoofing.",
      t_macflood: "O alvo é a tabela do <b>switch</b>. Quem é enganado no ARP é o computador.",
    },
  },

  {
    id: "transborda",
    nome: "O copo que transborda",
    depois: "disfarce",
    chaves: ["Segurança de redes e defesa cibernética|Buffer overflow"],
    revisao: ["bofteste", "t_bofcanario", "t_bofdisp"],
    fontes: [
      ["OWASP, buffer overflow", "https://owasp.org/www-community/vulnerabilities/Buffer_Overflow"],
      ["MITRE, CWE-120", "https://cwe.mitre.org/data/definitions/120.html"],
    ],
    passos: () => [
      {
        t: "O nome tinha 300 letras",
        blocos: [
          "<b>Buffer overflow</b> é pôr mais dados do que cabe em um espaço da memória.",
          "A banca pergunta o que é, o que causa e como evitar.",
          "Memória é onde o programa guarda o que usa. CWE é um catálogo de tipos de falha.",
        ],
        bt: "Ver o que é",
      },
      {
        t: "Um espaço com tamanho certo",
        jeito: "buffer",
        txt: "O campo do nome é um <b>buffer</b>: um espaço reservado na memória. Se cabem 20 e chegam 20, <b>tudo bem</b>. Se chegam <b>mais</b>, transborda e escreve no espaço <b>vizinho</b>.",
        bt: "E o que há ao lado?",
        d: [
          "compara",
          ["certo", "20 em 20", "coube certinho", "sem problema"],
          ["errado", "300 em 20", "invade o vizinho", "overflow"],
        ],
      },
      {
        t: "O bilhete de volta",
        jeito: "pilha",
        txt: "A <b>pilha</b> é a memória onde o programa anota o que está fazendo. Ali, perto dos dados, fica o <b>endereço de retorno</b>: para onde voltar. O atacante escreve por cima e desvia para o <b>código dele</b>.",
        bt: "Agora eu tento",
        d: [
          "muda",
          ["caderno", "Endereço certo", "volta ao programa"],
          ["golpista", "Sobrescrito", "vai ao código do golpista"],
        ],
      },
      {
        t: "Cabem 20 letras e chegaram 20",
        jeito: "buffer",
        txt: "O campo do nome tem 20 espaços. Beto digitou exatamente 20 letras. O que houve?",
        op: ["Transbordou", "Coube"],
        ok: 1,
        d: [
          "caminho",
          [
            ["betoFeliz", "20 letras"],
            ["=20", "o espaço"],
          ],
        ],
        sim: "As 20 letras encheram o campo, mas <b>não passaram</b> do limite.",
        nao: "Overflow é quando chega <b>mais</b> do que cabe. Aqui foi igual.",
      },
      {
        t: "Nem toda linguagem confere",
        jeito: "linguagem",
        txt: "<b>C</b> e C++ são compiladas e <b>não conferem o tamanho</b> sozinhas. Java, Python e outras conferem. Ser compilada <b>não protege</b>.",
        bt: "E o estrago?",
        d: [
          "compara",
          ["errado", "C e C++", "quem confere é você", "risco"],
          ["certo", "Java, Python", "a linguagem confere", "barra"],
        ],
      },
      {
        t: "Trava, vaza ou obedece",
        jeito: "estrago",
        txt: "O programa pode <b>travar</b>, mostrar o que não devia ou <b>executar comandos</b> do atacante.",
        bt: "Como evitar?",
        d: [
          "lista",
          ["errado", "Trava", "o serviço cai"],
          ["olho", "Vaza", "mostra a memória"],
          ["golpista", "Obedece", "roda código do atacante"],
        ],
      },
      {
        t: "Conferir antes de guardar",
        jeito: "defesa",
        txt: "<b>Confira o tamanho</b> da entrada. Use funções seguras e o <b>canário</b>, um valor vigia que avisa se a pilha foi mexida. Teste com <b>entradas longas</b> e o programa <b>rodando</b>: é o <b>teste dinâmico</b>.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["lupa", "confere"],
            ["escudo", "protege"],
            ["pc", "testa rodando"],
          ],
        ],
      },
      {
        t: "Onde está o erro?",
        jeito: "linguagem",
        txt: "O terminal, escrito em C, guardou o nome de 300 letras sem olhar o tamanho. O que explica o erro?",
        op: ["Faltou conferir", "C já confere"],
        ok: 0,
        d: [
          "caminho",
          [
            ["caio", "Caio"],
            ["pc", "programa em C"],
          ],
        ],
        sim: "Em C, o <b>programador</b> precisa checar o limite, e ninguém checou.",
        nao: "A linguagem C <b>não confere o tamanho</b> por você.",
      },
      {
        real: "bofpilha",
        arte: liga(["excesso", LI, "cobre o retorno", VE], ["retorno", AM, "vai ao atacante", VE]),
        por: "O excesso cobre o <b>endereço de retorno</b> e desvia o programa.",
      },
      {
        real: "bofcomp",
        arte: liga(["C e C++", LI, "não conferem", VE], ["compilada", AM, "não protege", CO]),
        por: "Ser compilada não garante nada. <b>C</b> é compilada e não confere limites.",
      },
      {
        real: "bofigual",
        arte: liga(["igual", LI, "cabe", VE], ["maior", AM, "overflow", VE]),
        por: "Se a quantidade é <b>a mesma</b>, coube. Overflow é quando <b>passa</b>.",
      },
    ],
    jeitos: {
      buffer: [
        [
          {
            t: "É como o copo",
            txt: "Até a borda, <b>coube</b>. Uma gota a mais, <b>molha a mesa</b>.",
            d: [
              "compara",
              ["certo", "até a borda", "cheio, sem derramar", "coube"],
              ["errado", "uma gota a mais", "molha a mesa", "overflow"],
            ],
          },
        ],
        [
          {
            t: "Quanto cabe?",
            txt: "O tamanho é <b>definido antes</b>.",
            bt: "Quanto chegou?",
            d: ["frases", ["Nome: <mark>20 espaços</mark>"]],
          },
          {
            t: "Compare",
            txt: "Igual ou menor: <b>cabe</b>. Maior: <b>transborda</b>.",
            d: ["frases", ["21 em 20", "<s>transborda</s>"]],
          },
        ],
      ],
      pilha: [
        [
          {
            t: "É como o bilhete na mesa",
            txt: "“Depois, volte para a <b>cozinha</b>.” O suco derrama, e alguém reescreve: “volte para o <b>cofre</b>”.",
            d: [
              "caminho",
              [
                ["doc", "o bilhete"],
                ["golpista", "reescreve"],
                ["banco", "o cofre"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que é a pilha?",
            txt: "Área da memória com dados de <b>cada função</b> em uso.",
            bt: "O que há no fim dela?",
            d: ["frases", ["Dados, dados, <mark>retorno</mark>"]],
          },
          {
            t: "O caminho de volta",
            txt: "Mudou o retorno, mudou o <b>destino</b>.",
            d: ["frases", ["Retorno: <s>programa</s> <mark>golpista</mark>"]],
          },
        ],
      ],
      linguagem: [
        [
          {
            t: "É como dois confeiteiros",
            txt: "Um <b>mede a forma</b> antes. O outro despeja e torce.",
            d: [
              "compara",
              ["ana", "mede antes", "não derrama", "Java, Python"],
              ["padeiro", "despeja", "pode derramar", "C e C++"],
            ],
          },
        ],
        [
          {
            t: "Compilada ou não?",
            txt: "<b>Não importa</b>. O que importa é conferir o limite.",
            bt: "Então em C?",
            d: ["frases", ["Compilada = segura? <s>Sim</s>"]],
          },
          {
            t: "Você confere",
            txt: "Um <b>se</b> antes de copiar já resolve.",
            d: ["frases", ["Se tamanho <mark>≤ 20</mark>, copie"]],
          },
        ],
      ],
      estrago: [
        [
          {
            t: "É como a água na tomada",
            txt: "Pode <b>apagar a luz</b> ou coisa bem pior.",
            d: [
              "caminho",
              [
                ["=água", "derrama"],
                ["errado", "apaga"],
                ["golpista", "pior"],
              ],
            ],
          },
        ],
        [
          {
            t: "Só parou?",
            txt: "Atingiu a <b>disponibilidade</b>.",
            bt: "Pode ser pior?",
            d: ["frases", ["O programa <mark>fechou sozinho</mark>"]],
          },
          {
            t: "Sim, o controle",
            txt: "Rodar código com o <b>poder do programa</b> atacado.",
            d: ["frases", ["Comando do atacante: <mark>executado</mark>"]],
          },
        ],
      ],
      defesa: [
        [
          {
            t: "É como o canário na mina",
            txt: "Se o passarinho <b>cai</b>, todos saem. Ele avisa <b>antes</b>.",
            d: [
              "caminho",
              [
                ["=canário", "caiu"],
                ["voz", "alarme"],
                ["errado", "para o programa"],
              ],
            ],
          },
        ],
        [
          {
            t: "Conferiu a entrada?",
            txt: "É a <b>primeira</b> defesa.",
            bt: "E a memória?",
            d: ["frases", ["Máximo de <mark>20 letras</mark>"]],
          },
          {
            t: "Proteções do sistema",
            txt: "Canário, endereços sorteados e área de dados que <b>não executa</b>.",
            bt: "Como testar?",
            d: ["frases", ["Dado <mark>não vira</mark> comando"]],
          },
          {
            t: "Exagere na entrada",
            txt: "Mande <b>mil letras</b> e veja.",
            d: ["frases", ["AAAAAAAA<mark>AAAA...</mark>"]],
          },
        ],
      ],
    },
    reais: {
      bofpilha: { jeito: "pilha", dicas: ["arbitrário"] },
      bofcomp: { jeito: "linguagem" },
      bofigual: { jeito: "buffer" },
      bofteste: { jeito: "defesa" },
      t_bofcanario: { jeito: "defesa" },
      t_bofdisp: { jeito: "estrago" },
    },
    porques: {
      bofteste: "Mandar entradas longas a um programa <b>em execução</b> é teste dinâmico.",
      t_bofcanario: "O canário <b>detecta</b> que a pilha foi alterada, antes do retorno.",
      t_bofdisp: "Além de travar, pode <b>executar código</b> do atacante.",
    },
  },

  {
    id: "manual",
    nome: "O manual do inimigo",
    depois: "transborda",
    chaves: [
      "Segurança de redes e defesa cibernética|MITRE ATT&CK",
      "Segurança de redes e defesa cibernética|Ameaças persistentes avançadas (APTs)",
    ],
    revisao: ["attcktodas", "t_aptapt", "t_attcktatica"],
    fontes: [
      ["MITRE ATT&CK", "https://attack.mitre.org/"],
      ["MITRE ATT&CK, perguntas frequentes", "https://attack.mitre.org/resources/faq/"],
      ["NIST, definição de APT", "https://csrc.nist.gov/glossary/term/advanced_persistent_threat"],
    ],
    passos: () => [
      {
        t: "O golpe, passo a passo",
        blocos: [
          "<b>ATT&CK</b> é um catálogo do que os atacantes fazem. <b>APT</b> é o ataque paciente, com alvo certo.",
          "A banca some com uma das peças ou diz que o APT é rápido.",
          "Malware é programa mau. Vulnerabilidade é a falha que ele usa.",
        ],
        bt: "Abrir o catálogo",
      },
      {
        t: "Por que, como, de que jeito",
        jeito: "ttp",
        txt: "O catálogo é o <b>ATT&CK</b>. <b>Tática</b>: o objetivo, o <b>porquê</b>. <b>Técnica</b>: o <b>como</b>. <b>Procedimento</b>: o jeito exato que um grupo usou. São três.",
        bt: "Mostra um exemplo?",
        d: [
          "lista",
          ["=porquê", "Tática", "entrar na rede"],
          ["=como", "Técnica", "phishing"],
          ["=qual", "Procedimento", "e-mail com nota fiscal falsa"],
        ],
      },
      {
        t: "Para que serve",
        jeito: "uso",
        txt: "Serve para entender ameaças, fazer <b>teste de penetração</b> (invasão autorizada), caçar invasores, responder a incidentes, avaliar defesas e <b>priorizar</b>. Ninguém cobre toda a tabela (a <b>matriz</b>): comece pelo seu setor.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["lupa", "quem me ataca?"],
            ["caderno", "quais técnicas?"],
            ["escudo", "defende essas"],
          ],
        ],
      },
      {
        t: "O golpista quer a senha",
        jeito: "ttp",
        txt: "Com a página falsa, o estranho quer conseguir a senha do servidor. “Obter credenciais”, o que ele quer naquele momento, é o quê?",
        op: ["Tática", "Técnica"],
        ok: 0,
        d: [
          "caminho",
          [
            ["golpista", "o estranho"],
            ["chave", "a senha"],
          ],
        ],
        sim: "Conseguir a senha é o <b>objetivo</b> dele: o porquê.",
        nao: "A técnica seria <b>como</b> ele consegue, por exemplo testando senhas.",
      },
      {
        t: "Paciente e com alvo",
        jeito: "apt",
        txt: "<b>APT</b> (ameaça persistente avançada): grupo com <b>recursos</b>, <b>um alvo</b>, silêncio e <b>muito tempo</b> lá dentro, para espionar ou sabotar. O <b>ataque em massa</b> é o oposto: atira em qualquer um e quer resultado rápido.",
        bt: "Como ele age?",
        d: [
          "compara",
          ["grupo", "ataque comum", "qualquer um serve", "rápido"],
          ["sombra", "APT", "alvo escolhido", "meses"],
        ],
      },
      {
        t: "Entra, fica e leva aos poucos",
        jeito: "fases",
        txt: "Foi assim no ministério: entrou, muitas vezes é por <b>spear phishing</b>, criou outras portas, <b>andou pela rede</b> e tirou os dados devagar, sem barulho.",
        bt: "E como perceber?",
        d: [
          "caminho",
          [
            ["env", "entra"],
            ["sombra", "se esconde"],
            ["banco", "leva os dados"],
          ],
        ],
      },
      {
        t: "Procurar o que está quieto",
        jeito: "caca",
        txt: "Como ele se esconde, vale <b>cruzar logs</b>, separar a rede, limitar acessos e <b>procurar ativamente</b>, sem esperar o alarme.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["caderno", "cruza logs"],
            ["lupa", "procura"],
            ["cad", "limita"],
          ],
        ],
      },
      {
        t: "Oito meses sem ninguém notar",
        jeito: "apt",
        txt: "Um grupo ficou oito meses na rede do ministério, copiando documentos sem ninguém notar. Que tipo de ataque é?",
        op: ["Ataque em massa", "APT"],
        ok: 1,
        d: [
          "caminho",
          [
            ["sombra", "o grupo"],
            ["predio", "o ministério"],
          ],
        ],
        sim: "<b>Alvo certo</b>, silêncio e <b>oito meses</b> lá dentro.",
        nao: "Ataque em massa é barulhento e pega <b>qualquer um</b>.",
      },
      {
        real: "attckdois",
        arte: liga(["o item", LI, "só duas", CO], ["ATT&CK", AM, "são três", VE]),
        por: "Faltaram as <b>técnicas</b>. São três: táticas, técnicas e procedimentos.",
      },
      {
        real: "attckuso",
        arte: liga(["ATT&CK", LI, "entender, priorizar", VE]),
        por: "Tudo isso entra: entender, testar, <b>priorizar</b>, caçar e responder.",
      },
      {
        real: "aptrapido",
        arte: liga(["alvo", LI, "escolhido", VE], ["tempo", AM, "longo", VE]),
        por: "APT tem <b>alvo escolhido</b> e quer <b>ficar</b>, não sair rápido.",
      },
    ],
    jeitos: {
      ttp: [
        [
          {
            t: "É como a receita",
            txt: "Quero um <b>bolo</b>. Vou <b>assar</b>. Com a <b>receita da minha avó</b>.",
            d: [
              "lista",
              ["bolo", "Quero um bolo", "tática"],
              ["extintor", "Vou assar", "técnica"],
              ["caderno", "Receita da avó", "procedimento"],
            ],
          },
        ],
        [
          {
            t: "É um objetivo?",
            txt: "<b>Tática</b>.",
            bt: "É um meio?",
            d: ["frases", ["<mark>Entrar</mark> na rede", "tática"]],
          },
          {
            t: "Técnica",
            txt: "Vários grupos usam a <b>mesma</b>.",
            bt: "E o detalhe?",
            d: ["frases", ["<mark>Phishing</mark>", "técnica"]],
          },
          {
            t: "Procedimento",
            txt: "Aquele e-mail, <b>daquele grupo</b>.",
            d: ["frases", ["Nota fiscal <mark>nº 881.pdf</mark>"]],
          },
        ],
      ],
      uso: [
        [
          {
            t: "É como estudar o adversário",
            txt: "O time vê os <b>jogos do rival</b> e treina contra as jogadas dele.",
            d: [
              "caminho",
              [
                ["olho", "assiste"],
                ["caderno", "anota"],
                ["grupo", "treina"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem costuma atacar você?",
            txt: "Banco, governo e hospital têm <b>rivais diferentes</b>.",
            bt: "E depois?",
            d: ["frases", ["Setor: <mark>governo</mark>"]],
          },
          {
            t: "Escolha poucas",
            txt: "Defenda primeiro as técnicas <b>mais usadas</b> contra você.",
            d: ["frases", ["<s>Todas de uma vez</s>"]],
          },
        ],
      ],
      apt: [
        [
          {
            t: "É como o espião e o ladrão de rua",
            txt: "Um corre com a bolsa. O outro <b>arruma emprego</b> na empresa.",
            d: [
              "compara",
              ["golpista", "ladrão de rua", "pega e foge", "comum"],
              ["sombra", "espião", "trabalha lá um ano", "APT"],
            ],
          },
        ],
        [
          {
            t: "Veja as três letras",
            txt: "<b>A</b>vançado, <b>P</b>ersistente, ameaça (<b>T</b>hreat).",
            bt: "O que é persistente?",
            d: ["frases", ["<mark>P</mark> de persistente", "fica"]],
          },
          {
            t: "Fica e insiste",
            txt: "Barrado aqui, tenta <b>ali</b>.",
            d: ["frases", ["Entrou em <mark>março</mark>, achado em <mark>novembro</mark>"]],
          },
        ],
      ],
      fases: [
        [
          {
            t: "É como o cupim",
            txt: "Entra por um <b>furinho</b>, se espalha <b>por dentro</b>. Quando você vê, já foi.",
            d: [
              "caminho",
              [
                ["=furinho", "entra"],
                ["quadro", "por dentro"],
                ["errado", "estrago"],
              ],
            ],
          },
        ],
        [
          {
            t: "Já entrou?",
            txt: "Ele cria <b>outra entrada</b>, para o caso de perder a primeira.",
            bt: "E depois?",
            d: ["frases", ["Conta nova: <mark>suporte2</mark>"]],
          },
          {
            t: "Anda e copia",
            txt: "De máquina em máquina, até o que interessa.",
            d: ["frases", ["10 MB <mark>por noite</mark>"]],
          },
        ],
      ],
      caca: [
        [
          {
            t: "É como procurar goteira",
            txt: "Não espere o teto cair: <b>suba e olhe</b>.",
            d: [
              "caminho",
              [
                ["olho", "olha"],
                ["lupa", "acha"],
                ["prego", "conserta"],
              ],
            ],
          },
        ],
        [
          {
            t: "O alarme tocou?",
            txt: "Com APT, muitas vezes <b>não toca</b>.",
            bt: "Então?",
            d: ["frases", ["Tudo quieto <mark>demais</mark>?"]],
          },
          {
            t: "Faça perguntas",
            txt: "Quem entrou de madrugada? Que conta <b>nunca</b> foi usada antes?",
            d: ["frases", ["Login às <mark>3h12</mark>, por quê?"]],
          },
        ],
      ],
    },
    reais: {
      attckdois: { jeito: "ttp" },
      attckuso: { jeito: "uso" },
      aptrapido: { jeito: "apt" },
      attcktodas: { jeito: "uso" },
      t_aptapt: { jeito: "fases" },
      t_attcktatica: { jeito: "ttp" },
    },
    porques: {
      attcktodas: "Usar <b>todas</b> não é priorizar. Escolhem-se as que mais ameaçam você.",
      t_aptapt: "A meta é <b>permanecer sem ser notado</b>.",
      t_attcktatica: "Está trocado: tática é o <b>porquê</b>; técnica é o <b>como</b>.",
    },
  },

  {
    id: "pais",
    capa: [["predio"], "aluna1", "caio"],
    nome: "Quem cuida do Brasil na internet",
    depois: "manual",
    chaves: [
      "Segurança de redes e defesa cibernética|Política Nacional de Cibersegurança (PNCiber)",
      "Segurança de redes e defesa cibernética|Estratégia Nacional de Cibersegurança (E-Ciber)",
    ],
    revisao: ["t_pncinstr", "t_cncpres", "t_ecibereixo"],
    fontes: [
      [
        "Decreto 11.856/2023, PNCiber",
        "https://www.in.gov.br/en/web/dou/-/decreto-n-11.856-de-26-de-dezembro-de-2023-533845289",
      ],
      [
        "Decreto 12.573/2025, E-Ciber",
        "https://www2.camara.leg.br/legin/fed/decret/2025/decreto-12573-4-agosto-2025-797813-publicacaooriginal-176048-pe.html",
      ],
    ],
    nota: "A E-Ciber de 2025 substituiu a de 2020. Questões sobre a antiga ficaram de fora.",
    passos: () => [
      {
        t: "E se atacarem a luz do país?",
        blocos: [
          "<b>PNCiber</b> é a política: o que o país quer. <b>E-Ciber</b> é a estratégia: por quais caminhos.",
          "São decretos curtos e novos: bons para uma prova de 2027.",
          "Cibersegurança é proteger redes e sistemas de ataques. Infraestrutura crítica é o essencial ao país: energia, água, telefonia.",
        ],
        bt: "Ver a política",
      },
      {
        t: "Política, estratégia, plano",
        jeito: "tres",
        txt: "A <b>PNCiber</b>, de 2023, é a <b>política</b>: princípios (ideias que guiam) e objetivos. Seus <b>dois instrumentos</b>: a <b>Estratégia</b> (os caminhos) e o <b>Plano</b> Nacional de Cibersegurança (as ações, uma a uma).",
        bt: "Vale para quem?",
        d: [
          "caminho",
          [
            ["=política", "o que queremos"],
            ["=estratégia", "por onde"],
            ["=plano", "cada ação"],
          ],
        ],
      },
      {
        t: "Vale para o país inteiro",
        jeito: "todos",
        txt: "A PNCiber orienta a segurança cibernética <b>no País</b>. Quer troca de informações entre <b>União, estados, municípios, os três Poderes, empresas e sociedade</b>.",
        bt: "Quais são os princípios?",
        d: [
          "caminho",
          [
            ["predio", "governos"],
            ["loja", "empresas"],
            ["grupo", "sociedade"],
          ],
        ],
      },
      {
        t: "A empresa privada pode entrar?",
        jeito: "todos",
        txt: "Uma empresa privada de energia quer trocar alertas de ataque com o governo. A PNCiber permite?",
        op: ["Só órgãos públicos", "Pode"],
        ok: 1,
        d: [
          "caminho",
          [
            ["predio", "a empresa"],
            ["escudo", "a política"],
          ],
        ],
        sim: "O decreto quer a troca também com o <b>setor privado</b> e a <b>sociedade</b>.",
        nao: "Restringir ao governo é o <b>contrário</b> do objetivo: a troca é com todos.",
      },
      {
        t: "Os princípios em três ideias",
        jeito: "ideias",
        txt: "<b>Soberania</b> nacional. <b>Direitos</b>: expressão, privacidade, dados, acesso à informação. <b>Prevenção e resiliência</b> (aguentar o ataque e voltar logo), com educação e cooperação.",
        bt: "E quem acompanha?",
        d: [
          "lista",
          ["escudo", "Soberania", "interesse nacional primeiro"],
          ["voz", "Direitos", "expressão e privacidade"],
          ["extintor", "Prevenção e resiliência", "evitar e voltar logo"],
        ],
      },
      {
        t: "O comitê acompanha",
        jeito: "comite",
        txt: "O <b>CNCiber</b> acompanha a política e propõe mudanças. É presidido pelo <b>GSI</b>, o Gabinete de Segurança Institucional. Tem governo, <b>sociedade, ciência e empresas</b>.",
        bt: "E a estratégia?",
        d: [
          "caminho",
          [
            ["escudo", "GSI preside"],
            ["grupo", "25 membros"],
            ["doc", "propõe"],
          ],
        ],
      },
      {
        t: "Os quatro caminhos da E-Ciber",
        jeito: "eixos",
        txt: "A <b>E-Ciber</b>, de 2025, tem <b>quatro eixos</b> (grandes frentes): cidadão e sociedade; serviços essenciais; cooperação entre público e privado; soberania e governança. As ações ficam no <b>Plano</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["grupo", "1. Cidadão e sociedade", "proteger e conscientizar"],
          ["=luz", "2. Serviços essenciais", "resistir a ataques"],
          ["beto", "3. Cooperação", "público e privado juntos"],
          ["escudo", "4. Soberania nacional", "e governança"],
        ],
      },
      {
        t: "Quem recebe mais cuidado",
        jeito: "vulneravel",
        txt: "A E-Ciber cita <b>crianças e adolescentes</b>, <b>pessoas idosas</b> e <b>neurodivergentes</b>. E <b>ciberdefesa</b> é outra coisa: coordenada pela <b>Defesa</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["grupo", "cibersegurança", "proteger a todos", "geral"],
          ["escudo", "ciberdefesa", "Ministério da Defesa", "defesa nacional"],
        ],
      },
      {
        t: "A campanha contra golpes",
        jeito: "eixos",
        txt: "A campanha ensina idosos a reconhecer mensagem falsa. Em qual eixo da E-Ciber ela entra?",
        op: ["Cidadão e sociedade", "Serviços essenciais"],
        ok: 0,
        d: [
          "caminho",
          [
            ["voz", "a campanha"],
            ["grupo", "os idosos"],
          ],
        ],
        sim: "Ensinar idosos é <b>proteger e conscientizar</b> pessoas: o primeiro eixo.",
        nao: "Serviços essenciais são <b>luz, água, telefonia</b>. A campanha cuida das pessoas.",
      },
      {
        real: "pncrestr",
        arte: liga(["troca", LI, "com todos", VE], ["só órgãos", AM, "falso", CO]),
        por: "O objetivo é <b>ampliar</b> a troca, inclusive com empresas e sociedade.",
      },
      {
        real: "t_eixos4",
        arte: liga(["E-Ciber", LI, "quatro eixos", VE]),
        por: "São esses <b>quatro eixos</b>, no art. 1º do Decreto 12.573.",
      },
      {
        real: "t_ciberdef",
        arte: liga(["ciberdefesa", LI, "Defesa", VE]),
        por: "Ciberdefesa é do <b>Ministério da Defesa</b>.",
      },
    ],
    jeitos: {
      tres: [
        [
          {
            t: "É como a viagem",
            txt: "“Quero conhecer o Nordeste.” “Vou <b>de carro, pelo litoral</b>.” “Dia 1: Salvador.”",
            d: [
              "lista",
              ["voz", "O desejo", "política"],
              ["carro", "O caminho", "estratégia"],
              ["agenda", "O dia a dia", "plano"],
            ],
          },
        ],
        [
          {
            t: "Diz princípios?",
            txt: "<b>Política</b>.",
            bt: "Diz eixos?",
            d: ["frases", ["São <mark>princípios</mark>", "política"]],
          },
          {
            t: "Estratégia",
            txt: "E o <b>plano</b> traz as ações.",
            d: ["frases", ["Quatro <mark>eixos</mark>", "estratégia"]],
          },
        ],
      ],
      todos: [
        [
          {
            t: "É como o grupo do bairro",
            txt: "Se só <b>uma casa</b> sabe do ladrão, as outras são roubadas.",
            d: [
              "caminho",
              [
                ["voz", "um avisa"],
                ["grupo", "todos sabem"],
                ["cad", "se protegem"],
              ],
            ],
          },
        ],
        [
          {
            t: "O item restringe?",
            txt: "“Só”, “exclusivamente”, “restringir”: <b>cuidado</b>.",
            bt: "Quem entra?",
            d: ["frases", ["<s>Somente</s> órgãos públicos"]],
          },
          {
            t: "Todo mundo",
            txt: "União, estados, municípios, Poderes, empresas e sociedade.",
            d: ["frases", ["Público <mark>e</mark> privado"]],
          },
        ],
      ],
      ideias: [
        [
          {
            t: "É como as regras da casa",
            txt: "A casa é <b>nossa</b>. Cada um tem o seu <b>quarto</b>. E há um <b>extintor</b>.",
            d: [
              "caminho",
              [
                ["loja", "soberania"],
                ["cad", "direitos"],
                ["extintor", "prevenção"],
              ],
            ],
          },
        ],
        [
          {
            t: "Segurança tira direitos?",
            txt: "Não. A política <b>garante</b> liberdade de expressão e privacidade.",
            bt: "E a resiliência?",
            d: ["frases", ["Seguro <mark>e</mark> livre"]],
          },
          {
            t: "Cair e levantar",
            txt: "<b>Resiliência</b> é continuar ou voltar logo depois do ataque.",
            d: ["frases", ["Caiu às 10h, <mark>voltou às 11h</mark>"]],
          },
        ],
      ],
      comite: [
        [
          {
            t: "É como o conselho do prédio",
            txt: "Ele <b>acompanha e propõe</b>. Tem presidente e moradores de vários andares.",
            d: [
              "caminho",
              [
                ["ana", "preside"],
                ["grupo", "conselho"],
                ["voz", "propõe"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem é o presidente?",
            txt: "O representante do <b>GSI</b>.",
            bt: "De quanto em quanto tempo se reúne?",
            d: ["frases", ["Preside: <mark>GSI</mark>"]],
          },
          {
            t: "A cada três meses",
            txt: "E em caso de empate, o presidente <b>desempata</b>.",
            d: ["frases", ["Reunião <mark>trimestral</mark>"]],
          },
        ],
      ],
      eixos: [
        [
          {
            t: "É como a mesa de quatro pés",
            txt: "Pessoas, serviços, parceria e país. Tire um, e <b>balança</b>.",
            d: [
              "caminho",
              [
                ["grupo", "pessoas"],
                ["=luz", "serviços"],
                ["beto", "parceria"],
              ],
            ],
          },
        ],
        [
          {
            t: "Fala de gente?",
            txt: "Eixo <b>1</b>: cidadão e sociedade.",
            bt: "De luz, água, telefone?",
            d: ["frases", ["Ensinar <mark>nas escolas</mark>", "eixo 1"]],
          },
          {
            t: "Eixo 2",
            txt: "Resistir e <b>responder</b> a incidentes.",
            bt: "E os outros dois?",
            d: ["frases", ["Usina <mark>protegida</mark>", "eixo 2"]],
          },
          {
            t: "3 e 4",
            txt: "<b>Juntar forças</b> e cuidar do <b>interesse nacional</b>.",
            d: ["frases", ["Trocar avisos", "eixo 3"]],
          },
        ],
      ],
      vulneravel: [
        [
          {
            t: "É como a faixa de pedestre",
            txt: "Todos atravessam. Mas há <b>mais cuidado</b> com quem precisa.",
            d: [
              "caminho",
              [
                ["grupo", "crianças"],
                ["=idosos", "mais tempo"],
                ["=neuro", "mais claro"],
              ],
            ],
          },
        ],
        [
          {
            t: "É proteção ou defesa militar?",
            txt: "Proteger pessoas e sistemas: <b>cibersegurança</b>.",
            bt: "E a outra?",
            d: ["frases", ["Uso seguro <mark>para todos</mark>"]],
          },
          {
            t: "Ciberdefesa",
            txt: "Ligada à <b>defesa nacional</b>.",
            d: ["frases", ["Ministério da <mark>Defesa</mark>"]],
          },
        ],
      ],
    },
    reais: {
      pncrestr: { jeito: "todos" },
      t_eixos4: { jeito: "eixos" },
      t_ciberdef: { jeito: "vulneravel" },
      t_pncinstr: { jeito: "tres" },
      t_cncpres: { jeito: "comite" },
      t_ecibereixo: { jeito: "eixos" },
    },
    porques: {
      t_pncinstr: "Os instrumentos são a <b>Estratégia</b> e o <b>Plano</b>. O comitê não é instrumento.",
      t_cncpres: "Quem preside é o <b>GSI</b>.",
      t_ecibereixo: "Os detalhes ficam no <b>Plano</b> Nacional de Cibersegurança.",
    },
  },

  {
    id: "governo",
    capa: [["predio"], "aluna2", "caio"],
    nome: "A segurança dentro do governo",
    depois: "pais",
    chaves: [
      "Segurança de redes e defesa cibernética|Política Nacional de Segurança da Informação (PNSI)",
      "Segurança de redes e defesa cibernética|Programa de Privacidade e Segurança da SGD/MGI",
    ],
    revisao: ["t_pnsiinstr", "t_ppsigov", "t_ppsiciclo"],
    fontes: [
      [
        "Decreto 12.572/2025, PNSI",
        "https://www2.camara.leg.br/legin/fed/decret/2025/decreto-12572-4-agosto-2025-797812-publicacaooriginal-176047-pe.html",
      ],
      [
        "Portaria SGD/MGI 9.511/2025, PPSI",
        "https://www.in.gov.br/en/web/dou/-/portaria-sgd/mgi-n-9.511-de-28-de-outubro-de-2025-665815455",
      ],
    ],
    nota: "A PNSI de 2025 revogou o Decreto 9.637/2018. Questões sobre a antiga ficaram de fora.",
    passos: () => [
      {
        t: "Primeiro dia na ANPD",
        blocos: [
          "<b>PNSI</b> é a política de segurança da informação do governo federal. <b>PPSI</b> é o programa que faz sair do papel.",
          "Um é decreto, o outro é portaria. A banca vai trocar quem faz o quê.",
          "As quatro qualidades: disponibilidade, integridade, confidencialidade e autenticidade.",
        ],
        bt: "Entrar no prédio",
      },
      {
        t: "Mais do que computador",
        jeito: "abrange",
        txt: "Marina abre o decreto. A PNSI vale na <b>administração pública federal</b> e cobre <b>dados e processos</b>, o <b>ambiente</b> físico e eletrônico e as <b>pessoas</b>.",
        bt: "Quem coordena?",
        d: [
          "lista",
          ["banco", "Dados e processos", "os ativos de informação"],
          ["predio", "Ambiente", "físico e eletrônico"],
          ["grupo", "Pessoas", "todo o ciclo da informação"],
        ],
      },
      {
        t: "O papel esquecido na impressora",
        jeito: "abrange",
        txt: "Um servidor da agência esqueceu uma ficha sigilosa na bandeja da impressora. A PNSI trata disso?",
        op: ["Não, é papel", "Sim"],
        ok: 1,
        d: [
          "caminho",
          [
            ["doc", "a ficha"],
            ["predio", "o órgão"],
          ],
        ],
        sim: "Ela cobre o ambiente <b>físico</b>, onde está a bandeja, e as <b>pessoas</b>.",
        nao: "A informação é a mesma, em papel ou na tela. O ambiente <b>físico</b> também conta.",
      },
      {
        t: "O GSI coordena, o órgão faz",
        jeito: "quem",
        txt: "No decreto, o <b>GSI</b> coordena e edita normas. Cada <b>órgão</b> tem a sua política, um <b>comitê interno</b> e um <b>gestor</b> de segurança da informação. O controle interno <b>audita</b>.",
        bt: "Quais são os instrumentos?",
        d: [
          "compara",
          ["escudo", "GSI", "coordena e normatiza", "no governo"],
          ["predio", "cada órgão", "política, comitê, gestor", "em casa"],
        ],
      },
      {
        t: "Três instrumentos",
        jeito: "instr",
        txt: "Os instrumentos da PNSI são a <b>Estratégia</b> Nacional de Segurança da Informação, o <b>Plano</b> Nacional e os <b>normativos do GSI</b>.",
        bt: "E o programa?",
        d: [
          "caminho",
          [
            ["=estratégia", "caminho"],
            ["=plano", "ações"],
            ["=normas", "do GSI"],
          ],
        ],
      },
      {
        t: "O PPSI sobe o nível",
        jeito: "ppsi",
        txt: "O <b>PPSI</b>, da <b>SGD</b> (Secretaria de Governo Digital do MGI), quer elevar a <b>maturidade</b> (o preparo) e a <b>resiliência</b> (aguentar e voltar) dos órgãos do <b>SISP</b>, que reúne as áreas de TI federais.",
        bt: "O que ele faz?",
        d: [
          "caminho",
          [
            ["predio", "SGD/MGI"],
            ["escudo", "PPSI"],
            ["grupo", "órgãos do SISP"],
          ],
        ],
      },
      {
        t: "Apoia e avisa",
        jeito: "inic",
        txt: "O programa mantém uma lista de <b>controles</b>, mede como cada órgão está, <b>apoia em incidentes</b> e <b>espalha avisos</b> sobre ameaças e vulnerabilidades.",
        bt: "E quem responde no órgão?",
        d: [
          "lista",
          ["agenda", "Controles", "de privacidade e de segurança"],
          ["voz", "Avisos", "ameaças e vulnerabilidades"],
          ["extintor", "Apoio", "prevenir e responder"],
        ],
      },
      {
        t: "Cinco responsáveis",
        jeito: "gov",
        txt: "A <b>governança</b> (quem decide e responde) tem: <b>alta administração</b>, gestor de <b>TI</b>, gestor de <b>segurança</b>, <b>encarregado</b> pelos dados pessoais e responsável pela <b>integridade</b>.",
        bt: "Como começa?",
        d: [
          "lista",
          ["=chefia", "Alta administração", "recursos e decisões"],
          ["pc", "Gestores", "de TI e de segurança"],
          ["caio", "Encarregado", "diagnóstico de privacidade"],
          ["certo", "Integridade", "base da governança"],
        ],
      },
      {
        t: "Diagnóstico, lacuna, plano, ação",
        jeito: "ciclo",
        txt: "O <b>framework</b> (roteiro) do PPSI tem <b>quatro etapas</b>: diagnóstico (como está), análise de <b>lacunas</b> (o que falta), planejamento e implementação.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["lupa", "mede"],
            ["agenda", "planeja"],
            ["prego", "faz"],
          ],
        ],
      },
      {
        t: "Por onde Marina começa?",
        jeito: "ciclo",
        txt: "O chefe quer aplicar o PPSI na agência, e ninguém sabe quais medidas já são cumpridas. Qual é a primeira etapa?",
        op: ["Diagnóstico", "Implementação"],
        ok: 0,
        d: [
          "caminho",
          [
            ["aluna2", "Marina"],
            ["predio", "a agência"],
          ],
        ],
        sim: "Primeiro Marina precisa ver <b>como a agência está</b>.",
        nao: "Sem diagnóstico, não dá para saber <b>o que falta</b>. Implementar é a última etapa.",
      },
      {
        real: "pnsipess",
        arte: liga(["dados", LI, "entra", VE], ["pessoas", AM, "entra", VE]),
        por: "O decreto inclui a segurança do <b>pessoal</b> no ciclo da informação.",
      },
      {
        real: "ppsiinfo",
        arte: liga(["acha a falha", LI, "avisa a todos", VE]),
        por: "<b>Identificar e disseminar</b> avisos é uma das iniciativas do programa.",
      },
      {
        real: "t_pnsigsi",
        arte: liga(["PNSI", LI, "GSI", VE], ["PPSI", AM, "SGD", VE]),
        por: "Quem coordena é o <b>GSI</b>. A SGD cuida do PPSI.",
      },
    ],
    jeitos: {
      abrange: [
        [
          {
            t: "É como cuidar da receita secreta",
            txt: "No caderno, na parede da cozinha e na <b>cabeça do padeiro</b>.",
            d: [
              "caminho",
              [
                ["caderno", "o dado"],
                ["loja", "o lugar"],
                ["padeiro", "a pessoa"],
              ],
            ],
          },
        ],
        [
          {
            t: "Está em papel?",
            txt: "<b>Conta</b>.",
            bt: "E a pessoa?",
            d: ["frases", ["Ficha <mark>na mesa</mark>", "ambiente físico"]],
          },
          {
            t: "Também conta",
            txt: "Quem coleta, usa e <b>descarta</b>.",
            d: ["frases", ["Treinar <mark>a equipe</mark>"]],
          },
        ],
      ],
      quem: [
        [
          {
            t: "É como a rede de escolas",
            txt: "A <b>secretaria</b> define as regras. Cada <b>escola</b> aplica e tem quem cuide.",
            d: ["compara", ["predio", "secretaria", "faz as regras", "GSI"], ["loja", "a escola", "aplica", "órgão"]],
          },
        ],
        [
          {
            t: "É norma para todos?",
            txt: "<b>GSI</b>.",
            bt: "E dentro de casa?",
            d: ["frases", ["Instrução <mark>normativa</mark>", "GSI"]],
          },
          {
            t: "O órgão",
            txt: "Escreve a <b>própria política</b> e escolhe o <b>gestor</b>.",
            bt: "Quem confere?",
            d: ["frases", ["Política <mark>da ANPD</mark>", "órgão"]],
          },
          {
            t: "O controle interno",
            txt: "Faz a <b>auditoria</b>.",
            d: ["frases", ["<mark>Auditoria</mark> do ano"]],
          },
        ],
      ],
      instr: [
        [
          {
            t: "É como montar um móvel",
            txt: "O <b>desenho</b>, o <b>passo a passo</b> e as <b>regras de segurança</b>.",
            d: [
              "caminho",
              [
                ["quadro", "estratégia"],
                ["agenda", "plano"],
                ["caderno", "normas"],
              ],
            ],
          },
        ],
        [
          {
            t: "É da PNSI ou da PNCiber?",
            txt: "As duas têm <b>Estratégia e Plano</b>, cada uma o seu.",
            bt: "E o que a PNSI tem a mais?",
            d: ["frases", ["Estratégia <mark>+</mark> Plano"]],
          },
          {
            t: "Normas do GSI",
            txt: "É a <b>terceira</b> peça.",
            d: ["frases", ["<mark>+</mark> normativos do GSI"]],
          },
        ],
      ],
      ppsi: [
        [
          {
            t: "É como a academia",
            txt: "O programa <b>mede</b>, dá o treino e acompanha. A meta é <b>evoluir de nível</b>.",
            d: [
              "caminho",
              [
                ["lupa", "mede"],
                ["agenda", "treina"],
                ["certo", "evolui"],
              ],
            ],
          },
        ],
        [
          {
            t: "De quem é?",
            txt: "Da <b>SGD</b>, no Ministério da Gestão.",
            bt: "Para quem?",
            d: ["frases", ["<mark>P</mark>rivacidade <mark>e</mark> segurança"]],
          },
          {
            t: "Órgãos do SISP",
            txt: "Administração direta, autarquias e fundações federais. A ANPD é <b>federal</b>.",
            d: ["frases", ["Portaria <mark>9.511/2025</mark>"]],
          },
        ],
      ],
      inic: [
        [
          {
            t: "É como o posto de saúde",
            txt: "Tem a <b>lista de vacinas</b>, atende a emergência e <b>avisa do surto</b>.",
            d: [
              "lista",
              ["agenda", "Lista de vacinas", "os controles"],
              ["extintor", "Emergência", "apoio a incidentes"],
              ["voz", "Aviso de surto", "ameaças novas"],
            ],
          },
        ],
        [
          {
            t: "Achou uma falha perigosa?",
            txt: "<b>Espalha o aviso</b> para os órgãos.",
            d: ["frases", ["Atualizem <mark>hoje</mark>!"]],
          },
        ],
      ],
      gov: [
        [
          {
            t: "É como a equipe da cozinha",
            txt: "A <b>dona</b> decide, e cada um cuida do <b>seu pedaço</b>.",
            d: [
              "caminho",
              [
                ["ana", "decide"],
                ["caio", "sistemas"],
                ["beto", "dados"],
              ],
            ],
          },
        ],
        [
          {
            t: "É sobre dado pessoal?",
            txt: "O <b>encarregado</b> conduz o diagnóstico de privacidade.",
            bt: "E sobre segurança?",
            d: ["frases", ["Diagnóstico de <mark>privacidade</mark>"]],
          },
          {
            t: "Gestor de segurança",
            txt: "E a <b>alta administração</b> dá recursos e decide.",
            d: ["frases", ["Diagnóstico de <mark>segurança</mark>"]],
          },
        ],
      ],
      ciclo: [
        [
          {
            t: "É como ir ao médico",
            txt: "<b>Exame</b>, o que está fora, <b>receita</b>, remédio.",
            d: [
              "caminho",
              [
                ["lupa", "exame"],
                ["doc", "receita"],
                ["coracao", "remédio"],
              ],
            ],
          },
        ],
        [
          {
            t: "Já mediu?",
            txt: "Se não, <b>diagnóstico</b>.",
            bt: "E agora?",
            d: ["frases", ["Temos <mark>8 de 18</mark> controles"]],
          },
          {
            t: "O que falta?",
            txt: "Isso é a <b>análise de lacunas</b>.",
            bt: "E depois?",
            d: ["frases", ["Faltam <mark>10</mark>"]],
          },
          {
            t: "Planeje e faça",
            txt: "Com <b>prazo e recurso</b>.",
            d: ["frases", ["Até março: <mark>cópia de segurança</mark>"]],
          },
        ],
      ],
    },
    reais: {
      pnsipess: { jeito: "abrange" },
      ppsiinfo: { jeito: "inic" },
      t_pnsigsi: { jeito: "quem" },
      t_pnsiinstr: { jeito: "instr" },
      t_ppsigov: { jeito: "gov" },
      t_ppsiciclo: { jeito: "ciclo" },
    },
    porques: {
      t_pnsiinstr: "São a <b>Estratégia</b>, o <b>Plano</b> e os <b>normativos do GSI</b>.",
      t_ppsigov: "O <b>encarregado</b> faz parte da estrutura de governança do PPSI.",
      t_ppsiciclo: "A primeira etapa é o <b>diagnóstico</b>.",
    },
  },
];
