import { AM, CO, L, LI, S, VE, cx, liga } from "../drawings/board";
import type { Lesson } from "../types";

/* Aulas de Redes e nuvem. O formato está explicado em ../aulas.js */
export const lessons: Lesson[] = [
  {
    id: "rede",
    nome: "Tamanhos e formatos de uma rede",
    chaves: ["Redes e nuvem|Tipos, tecnologias e topologias"],
    revisao: ["wan", "lanusa", "estrela"],
    fontes: [
      ["NIST: LAN", "https://csrc.nist.gov/glossary/term/local_area_network"],
      ["NIST: WAN", "https://csrc.nist.gov/glossary/term/wide_area_network"],
      [
        "Computer Networks: A Systems Approach, livro aberto: PAN e malha",
        "https://book.systemsapproach.org/direct/wireless.html",
      ],
      ["O mesmo livro: rede em estrela", "https://book.systemsapproach.org/internetworking/switching.html"],
      ["O mesmo livro: vários aparelhos no mesmo cabo", "https://book.systemsapproach.org/direct/ethernet.html"],
      ["IEEE 802: redes locais e metropolitanas", "https://www.ieee802.org/"],
    ],
    nota: "A topologia em anel é conceito geral: ainda não achei fonte aberta para ela.",
    capa: [["escola", "impressora"], "aluna1", "caio"],
    passos: () => [
      {
        t: "O que é uma rede?",
        blocos: [
          "São aparelhos ligados entre si para trocar dados.",
          "Para a prova do notebook sair na impressora, perto ou longe.",
          "Nada. Vamos começar pela escola da professora Rita.",
        ],
        bt: "Ver os tamanhos",
      },
      {
        t: "O tamanho dá o nome",
        jeito: "tamanho",
        txt: "A prova saiu no mesmo prédio: é uma <b>LAN</b>, rede local, que divide impressora, arquivos e internet. Entre cidades é <b>WAN</b>. Há ainda a <b>PAN</b>, de uma pessoa, e a <b>MAN</b>, de uma cidade.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["fone", "PAN", "perto de uma pessoa"],
          ["escola", "LAN", "um lugar, como a escola"],
          ["predio", "MAN", "uma cidade"],
          ["=longe", "WAN", "liga lugares distantes"],
        ],
      },
      {
        t: "Duas escolas, duas cidades",
        jeito: "tamanho",
        txt: "Caio ligou a rede da escola de Niterói à da escola de Campinas. Que nome tem essa ligação?",
        d: [
          "caminho",
          [
            ["escola", "de Niterói"],
            ["=?", "ligação"],
            ["escola", "de Campinas"],
          ],
        ],
        op: ["LAN", "WAN"],
        ok: 1,
        sim: "Cada escola tem a sua rede local. O que liga as duas, em cidades distantes, é a <b>WAN</b>.",
        nao: "A LAN fica em um lugar só. Aqui a ligação vai de Niterói a Campinas: é <b>WAN</b>.",
      },
      {
        t: "O fone da Rita",
        jeito: "pan",
        txt: "Rita ligou o fone sem fio ao celular que está na mão dela. Que rede é essa?",
        d: [
          "caminho",
          [
            ["fone", "o celular na mão"],
            ["fones", "o fone no ouvido"],
          ],
        ],
        op: ["PAN", "LAN"],
        ok: 0,
        sim: "São aparelhos da Rita, bem perto dela: <b>PAN</b>.",
        nao: "A LAN liga a escola inteira. Fone e celular ficam <b>perto de uma pessoa</b>: é PAN.",
      },
      {
        t: "O desenho dos fios: topologia",
        jeito: "forma",
        txt: "O desenho das ligações é a <b>topologia</b>. <b>Estrela:</b> tudo passa pelo centro. <b>Anel:</b> fecha um círculo. <b>Barramento:</b> um cabo só. <b>Malha:</b> vários caminhos.",
        bt: "Agora eu tento",
      },
      {
        t: "Na estrela, qual falha para tudo?",
        jeito: "forma",
        txt: "A sala de informática da Rita é uma estrela. Qual falha deixa a turma inteira sem rede?",
        op: ["O cabo de um computador", "O aparelho do centro"],
        ok: 1,
        sim: "Os dados de toda a turma passam por ele. Se só um cabo quebra, só aquele computador fica fora.",
        nao: "Se um cabo quebra, só aquele computador fica fora. Se o <b>centro</b> para, ninguém da sala conversa.",
      },
      {
        t: "Que formato é este?",
        jeito: "forma",
        txt: "Na sala antiga de Campinas há um cabo só, e todos os computadores se penduram nele.",
        op: ["Barramento", "Malha"],
        ok: 0,
        sim: "Todos dividem <b>o mesmo cabo</b>: barramento.",
        nao: "Na malha há vários caminhos entre os aparelhos. Na sala antiga há <b>um cabo só</b>: barramento.",
      },
      {
        real: "lanpf",
        arte: liga(["um lugar só", AM, "LAN", VE]),
        por: "Um escritório ou uma escola é <b>um lugar só</b>. É a LAN, a rede local.",
      },
      {
        real: "lantce",
        arte: liga(["um lugar só", AM, "LAN", VE], ["outros estados", LI, "WAN", VE]),
        por: "Filiais em outros estados ficam longe. Quem liga lugares distantes é a <b>WAN</b>, não a LAN.",
      },
      {
        real: "fone",
        arte: liga(["mouse e fone", AM, "PAN", VE], ["a escola toda", LI, "LAN", VE]),
        por: "Mouse, teclado e fone ficam <b>perto de uma pessoa</b>. Isso é PAN. A questão pôs o nome de LAN.",
      },
    ],
    jeitos: {
      tamanho: [
        [
          {
            t: "Interfone e telefone",
            txt: "O interfone fica dentro do prédio: <b>LAN</b>. O telefone alcança outra cidade: <b>WAN</b>.",
          },
        ],
        [
          {
            t: "Comece por uma loja só",
            txt: "O caixa e a cozinha trocam dados sem sair do prédio. Isso já é uma <b>LAN</b>.",
            bt: "E a outra loja?",
          },
          {
            t: "A outra loja tem a dela",
            txt: "Em Campinas também há um caixa e uma cozinha. É <b>outra LAN</b>. Por enquanto, uma não fala com a outra.",
            bt: "Ligar as duas",
          },
          {
            t: "Agora ligue as duas",
            txt: "A ligação entre redes distantes é a <b>WAN</b>. As duas LANs continuam existindo dentro dela.",
          },
        ],
      ],
      pan: [
        [
          {
            t: "Olhe a primeira letra",
            txt: "São palavras do inglês. O <b>P</b> é de pessoal, e o <b>L</b> é de local. O final, <b>AN</b>, é sempre “rede de área”.",
          },
        ],
        [
          {
            t: "Primeiro, só a pessoa",
            txt: "Celular, fone e mouse ficam ao alcance da mão. É a <b>PAN</b>.",
            bt: "E a loja toda?",
          },
          {
            t: "Agora, a loja toda",
            txt: "Os computadores ficam em salas diferentes do mesmo prédio. Já passou de uma pessoa: é a <b>LAN</b>.",
          },
        ],
      ],
      forma: [
        [
          {
            t: "Quem fala com quem?",
            txt: "Pense em pessoas passando um recado. O jeito de passar é o formato da rede.",
          },
        ],
        [
          {
            t: "Estrela",
            txt: "Todo recado passa pelo <b>centro</b>. Se o centro para, ninguém conversa.",
            bt: "Ver o anel",
          },
          { t: "Anel", txt: "O recado vai <b>de vizinho em vizinho</b>, até dar a volta.", bt: "Ver o barramento" },
          { t: "Barramento", txt: "Existe <b>um cabo só</b>, e todos se penduram nele.", bt: "Ver a malha" },
          { t: "Malha", txt: "Há <b>vários caminhos</b>. Se um fio cai, o recado vai por outro." },
        ],
      ],
    },
    reais: {
      lanpf: { jeito: "tamanho" },
      lantce: { jeito: "tamanho", dicas: ["rede corporativa", "filiais"] },
      fone: { jeito: "pan", dicas: ["periféricos", "escalabilidade"] },
      wan: { jeito: "tamanho", dicas: ["ondas de rádio"] },
      lanusa: { jeito: "tamanho" },
      estrela: { jeito: "forma", dicas: ["topologia", "TCP/IP", "hub", "switch"] },
    },
    porques: {
      wan: "A <b>LAN</b> fica em um lugar só. A <b>WAN</b> liga várias LANs.",
      lanusa: "É para isso que serve a rede local: <b>dividir</b> a internet, os arquivos e a impressora.",
      estrela: "Na estrela, tudo passa pelo <b>ponto central</b>. É isso que a questão descreve.",
    },
  },

  {
    id: "pecas",
    nome: "As peças de uma rede",
    depois: "rede",
    chaves: ["Redes e nuvem|Hub, switch, roteador e outros equipamentos"],
    revisao: ["hub24", "segmenta", "ponte"],
    fontes: [
      [
        "Computer Networks: A Systems Approach, livro aberto: hub, colisão e endereço da placa",
        "https://book.systemsapproach.org/direct/ethernet.html",
      ],
      ["O mesmo livro: switch", "https://book.systemsapproach.org/internetworking/switching.html"],
      ["O mesmo livro: roteador e endereço IP", "https://book.systemsapproach.org/internetworking/basic-ip.html"],
      ["RFC 4949: ponte, gateway e roteador", "https://www.rfc-editor.org/rfc/rfc4949.txt"],
      ["O mesmo livro: ponto de acesso", "https://book.systemsapproach.org/direct/wireless.html"],
    ],
    capa: [["switch"], "betoFeliz", "aluna2"],
    passos: () => [
      {
        t: "O que são as peças da rede?",
        blocos: [
          "São os aparelhos que levam os dados de um computador a outro.",
          "Para a ficha do paciente chegar a quem deve, na clínica do Beto.",
          "LAN é a rede de um lugar só. Na estrela, tudo passa pelo centro.",
        ],
        bt: "Começar pelo hub",
      },
      {
        t: "O hub repete para todos",
        jeito: "hub",
        txt: "O aparelho do meio é um <b>hub</b>. Cada cabo entra nele por uma <b>porta</b>. Ele só copia o sinal: não sabe para quem é, então manda para <b>todos</b>. O caixa recebe a ficha também.",
        d: [
          "lista",
          ["pc", "Recepção", "Beto manda a ficha"],
          ["pc", "Consultório", "recebe a ficha"],
          ["pc", "Caixa", "recebe também"],
        ],
        bt: "E tem um mais esperto?",
      },
      {
        t: "Como saber para quem é?",
        jeito: "mac",
        txt: "Cada computador da clínica tem um <b>endereço MAC</b>: um número da placa de rede. O número de verdade é maior. Aqui, encurtei.",
        d: [
          "lista",
          ["=A1", "Recepção", "o computador do Beto"],
          ["=B2", "Consultório", "o da doutora"],
          ["=C3", "Caixa", "o do financeiro"],
        ],
        bt: "Ver o switch usar",
      },
      {
        t: "O switch entrega só para um",
        jeito: "switch",
        txt: "O <b>switch</b> também fica no centro, mas lê o <b>MAC</b> de quem vai receber. O MAC vem no <b>quadro</b>, a embalagem do dado dentro da rede local. A ficha sai só pela porta da doutora.",
        d: [
          "caminho",
          [
            ["pc", "Beto manda para B2"],
            ["switch", "o switch lê B2"],
            ["pc", "só o B2 recebe"],
          ],
        ],
        bt: "Agora eu tento",
      },
      {
        t: "Só a doutora recebeu",
        jeito: "switch",
        txt: "Beto mandou a ficha, e só o computador da doutora recebeu. Que aparelho está no centro?",
        d: [
          "caminho",
          [
            ["pc", "a recepção"],
            ["=?", "o centro"],
            ["pc", "só a doutora"],
          ],
        ],
        op: ["Hub", "Switch"],
        ok: 1,
        sim: "Ele leu o MAC do computador da doutora e usou <b>só a porta dele</b>.",
        nao: "O hub teria repetido para o caixa também. Quem entrega <b>só para um</b> é o switch.",
      },
      {
        t: "E se dois falarem juntos?",
        jeito: "colisao",
        txt: "Os sinais batem: é a <b>colisão</b>. O espaço onde isso pode acontecer é o <b>domínio de colisão</b>. O hub tem <b>um só</b>. O switch tem <b>um por porta</b>.",
        bt: "Agora eu tento",
      },
      {
        t: "Um hub com quatro portas",
        jeito: "colisao",
        txt: "Davi ligou quatro computadores do estoque a um hub de quatro portas. Quantos domínios de colisão há ali?",
        op: ["Um", "Quatro"],
        ok: 0,
        sim: "No hub, os quatro dividem o mesmo caminho. É <b>um só</b>, não importa quantas portas.",
        nao: "Quatro seria no switch, um por porta. No hub, os quatro dividem o caminho: <b>um só</b>.",
      },
      {
        t: "O roteador liga redes diferentes",
        jeito: "roteador",
        txt: "O site do convênio está em <b>outra rede</b>. O dado vai num <b>pacote</b>, que leva o <b>endereço IP</b>: o endereço que vale entre redes. O <b>roteador</b> lê o IP e escolhe o caminho.",
        d: [
          "caminho",
          [
            ["pc", "rede da clínica"],
            ["roteador", "lê o IP"],
            ["=internet", "outra rede"],
          ],
        ],
        bt: "Agora eu tento",
      },
      {
        t: "Que aparelho falta?",
        jeito: "roteador",
        txt: "Os computadores da clínica já conversam entre si. Falta ligar a clínica à internet. Que aparelho falta?",
        d: [
          "caminho",
          [
            ["pc", "rede da clínica"],
            ["=?", "falta o quê?"],
            ["=internet", "outra rede"],
          ],
        ],
        op: ["Switch", "Roteador"],
        ok: 1,
        sim: "A clínica e a internet são <b>redes diferentes</b>. Quem leva de uma para a outra é o roteador.",
        nao: "O switch entrega <b>dentro</b> da rede. Para ir a <b>outra rede</b>, entra o roteador.",
      },
      {
        t: "As outras peças",
        jeito: "outras",
        txt: "A clínica cresceu. O <b>repetidor</b> refaz o sinal fraco, e o hub é um repetidor com várias portas. A <b>ponte</b> junta dois pedaços de rede, lê o MAC e <b>separa</b> um do outro: menos colisão.",
        bt: "Questões da prova",
      },
      {
        real: "hub",
        arte: S(96, cx(90, 4, 120, 36, "Hub", CO) + L("M110 46L56 84") + L("M150 46V84") + L("M190 46L244 84")),
        por: "É isso: o hub <b>repete</b> o que chega em uma porta para todas as outras.",
      },
      {
        real: "swtce",
        arte: S(
          70,
          cx(4, 8, 84, 46, "PC", AM) +
            L("M92 31H104") +
            cx(108, 8, 84, 46, "switch", VE) +
            L("M196 31H208") +
            cx(212, 8, 84, 46, "PC", AM),
        ),
        por: "O switch liga os aparelhos <b>de uma mesma rede local</b>.",
      },
      {
        real: "trocados",
        arte: liga(["switch", VE, "MAC", LI], ["roteador", AM, "IP", LI]),
        por: "Os dois foram trocados. O <b>switch</b> usa o MAC. O <b>roteador</b> usa o endereço da rede, o IP.",
      },
    ],
    jeitos: {
      hub: [
        [
          {
            t: "É como gritar na padaria",
            txt: "Beto grita um recado para a Ana. Caio também escuta, mesmo sem precisar. O hub faz assim: <b>todo mundo recebe</b>.",
          },
        ],
        [
          {
            t: "O sinal chega",
            txt: "Beto manda um pedido para a Ana. O sinal entra no hub por <b>uma porta</b>.",
            bt: "O que o hub faz?",
          },
          {
            t: "O hub copia",
            txt: "Ele repete o sinal em <b>todas as outras portas</b>. Não olha para quem é.",
            bt: "E quem não é a Ana?",
          },
          {
            t: "Cada um confere",
            txt: "Ana vê que é para ela e aceita. Caio vê que não é para ele e <b>descarta</b>.",
          },
        ],
      ],
      mac: [
        [
          {
            t: "É como a placa do carro",
            txt: "Cada carro tem a sua placa, e ela já vem com ele. Cada aparelho tem o seu <b>MAC</b>, e é assim que a rede o reconhece.",
          },
        ],
        [
          {
            t: "Dentro há uma placa de rede",
            txt: "É a peça que liga o computador à rede, com cabo ou sem fio.",
            bt: "E o número?",
          },
          {
            t: "A placa tem um número",
            txt: "Ele é gravado na fábrica. São seis pares de números e letras. Esse número é o <b>endereço MAC</b>.",
          },
        ],
      ],
      switch: [
        [
          {
            t: "É como o porteiro do prédio",
            txt: "Chega uma carta para o B2. O porteiro lê o número e entrega <b>só no B2</b>. Os outros nem ficam sabendo.",
          },
        ],
        [
          {
            t: "Chega um pedido",
            txt: "O pedido traz o MAC de quem deve receber: <b>A1</b>.",
            bt: "O que o switch faz?",
          },
          {
            t: "Ele olha na lista",
            txt: "O switch guarda uma lista: qual MAC está em <b>qual porta</b>.",
            bt: "E entrega como?",
          },
          { t: "Usa só aquela porta", txt: "O A1 está na porta 1. O pedido sai <b>só por ela</b>." },
        ],
      ],
      colisao: [
        [
          {
            t: "É como falar ao mesmo tempo",
            txt: "Numa sala só, dois falam juntos e ninguém entende: é o hub. No switch, cada um tem <b>a sua própria sala</b>.",
          },
        ],
        [
          {
            t: "Conte as ruas do hub",
            txt: "Quatro computadores e <b>uma rua só</b>. Um domínio de colisão.",
            bt: "E no switch?",
          },
          { t: "Conte as ruas do switch", txt: "Quatro portas, <b>quatro ruas</b>. Quatro domínios de colisão." },
        ],
      ],
      roteador: [
        [
          {
            t: "É como o correio",
            txt: "Dentro do prédio, basta o nome da pessoa. Para outra cidade, a carta precisa do <b>endereço completo</b>. O IP é esse endereço, e o roteador é o correio.",
          },
        ],
        [
          {
            t: "Dentro da loja",
            txt: "O caixa fala com a cozinha. É a mesma rede, e o <b>switch</b> resolve com o MAC.",
            bt: "E para um site?",
          },
          {
            t: "O site fica fora",
            txt: "O site está em <b>outra rede</b>. O switch passa o pedido para o roteador.",
            bt: "O que o roteador faz?",
          },
          { t: "O roteador lê o IP", txt: "Ele olha o <b>endereço IP</b> do site e escolhe para onde mandar." },
        ],
      ],
      outras: [
        [
          {
            t: "É como a rua da padaria",
            txt: "Cada peça resolve um problema diferente de <b>chegar no outro lado</b>.",
            d: [
              "lista",
              ["=repetidor", "Gritar de novo", "leva o recado mais longe"],
              ["=ponte", "Portão entre pátios", "junta dois lados da rede"],
              ["wifi", "Porta sem cabo", "é o ponto de acesso"],
              ["=gateway", "Intérprete", "entre redes bem diferentes"],
            ],
          },
        ],
        [
          {
            t: "O sinal ficou fraco?",
            txt: "Num cabo comprido, o sinal enfraquece. O <b>repetidor</b> refaz o sinal e manda adiante.",
            bt: "E para juntar redes?",
            d: [
              "muda",
              ["=sinal fraco", "Longe demais", "quase não chega"],
              ["=sinal novo+ok", "Refeito", "chega mais longe"],
            ],
          },
          {
            t: "São duas redes locais?",
            txt: "A <b>ponte</b> junta as duas, mas olha o MAC. O que é de um lado <b>fica daquele lado</b>.",
            bt: "E o celular, sem cabo?",
            d: [
              "caminho",
              [
                ["pc", "um lado"],
                ["=ponte", "confere o MAC"],
                ["pc", "outro lado"],
              ],
            ],
          },
          {
            t: "O aparelho não tem cabo?",
            txt: "O <b>ponto de acesso</b> liga quem está no Wi-Fi à rede da loja.",
            bt: "Falta uma",
            d: [
              "caminho",
              [
                ["fone", "o celular"],
                ["wifi", "ponto de acesso"],
                ["pc", "a rede da loja"],
              ],
            ],
          },
          {
            t: "As redes falam línguas diferentes?",
            txt: "O <b>gateway</b> fica no meio e faz as duas se entenderem.",
            d: [
              "caminho",
              [
                ["=rede A", "de um tipo"],
                ["=gateway", "traduz"],
                ["=rede B", "de outro tipo"],
              ],
            ],
          },
        ],
      ],
    },
    reais: {
      hub: { jeito: "hub", dicas: ["interfaces"] },
      swtce: { jeito: "switch", dicas: ["rede corporativa"] },
      trocados: { jeito: "roteador", dicas: ["pacote de dados", "quadro"] },
      hub24: { jeito: "colisao", dicas: ["segmento de rede"] },
      segmenta: { jeito: "hub", dicas: ["dispendiosa", "segmentá-la"] },
      ponte: { jeito: "colisao", dicas: ["bridge"] },
    },
    porques: {
      hub24:
        "No hub, todas as portas dividem o mesmo caminho: <b>um domínio de colisão só</b>. Um por porta é no switch.",
      segmenta:
        "O hub só <b>repete</b> o sinal para todos. Ele não divide a rede em partes. Quem separa é a ponte ou o switch.",
      ponte:
        "A ponte mantém os lados <b>separados</b>, então há menos batidas. No hub, todos dividem o mesmo caminho.",
    },
  },

  {
    id: "viagem",
    nome: "Como os dados viajam",
    depois: "pecas",
    chaves: [
      "Redes e nuvem|Comunicação e comutação: circuitos, pacotes e células",
      "Redes e nuvem|Cliente-servidor e P2P",
    ],
    revisao: ["fubpac", "trfcli", "celula"],
    fontes: [
      [
        "Computer Networks: A Systems Approach, livro aberto: circuitos e pacotes",
        "https://book.systemsapproach.org/foundation/requirements.html",
      ],
      ["O mesmo livro: células do ATM", "https://book.systemsapproach.org/internetworking/switching.html"],
      ["O mesmo livro: cliente e servidor", "https://book.systemsapproach.org/foundation/software.html"],
      ["RFC 5694: o que é P2P", "https://www.rfc-editor.org/rfc/rfc5694.txt"],
    ],
    capa: [["velho", "fone"], "aluna2"],
    passos: () => [
      {
        t: "Como um dado chega do outro lado?",
        blocos: [
          "<b>Comutação</b> é como a rede leva um dado até o outro lado. Você vai ver dois jeitos, circuitos e pacotes, e quem pede para quem.",
          "A prova troca um tipo de comutação pelo outro e pergunta se está certo.",
          "O switch e o roteador levam os dados. LAN é a rede de um lugar só.",
        ],
        bt: "Ver o primeiro caminho",
      },
      {
        t: "Uma linha só para os dois",
        jeito: "circuito",
        txt: "Antes da conversa, a rede <b>reservou a linha</b> para o Seu Antônio e a Bia. Ninguém mais usa até desligar. Levar dados assim é a <b>comutação de circuitos</b>: um caminho fechado para cada conversa.",
        bt: "E na internet?",
        d: [
          "caminho",
          [
            ["velho", "Seu Antônio"],
            ["=linha", "só dos dois"],
            ["aluna2", "Bia"],
          ],
        ],
      },
      {
        t: "Cortado em pedaços",
        jeito: "pacote",
        txt: "Com a foto, nada foi reservado. Ela foi cortada em <b>pacotes</b>. Cada um leva o endereço e divide o caminho com os dados de outras pessoas. É a <b>comutação de pacotes</b>, a da internet.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["=foto", "inteira"],
            ["=1 2 3", "três pacotes"],
            ["=foto", "montada de novo"],
          ],
        ],
      },
      {
        t: "Como a rede levou esta ligação?",
        jeito: "circuito",
        txt: "Seu Antônio liga para a Bia num telefone fixo antigo. A linha fica só para os dois até desligar. Que comutação é essa?",
        op: ["De circuitos", "De pacotes"],
        ok: 0,
        sim: "O caminho foi <b>reservado</b> antes e ficou só para os dois. É comutação de circuitos.",
        nao: "Pergunte: alguém <b>reservou</b> o caminho? Na ligação do Seu Antônio, sim. Pacotes não reservam nada.",
        d: [
          "caminho",
          [
            ["velho", "Seu Antônio"],
            ["=?", "a linha"],
            ["aluna2", "Bia"],
          ],
        ],
      },
      {
        t: "Pacotes sempre do mesmo tamanho",
        jeito: "celula",
        txt: "Há um terceiro jeito, a <b>comutação por células</b>, do <b>ATM</b>, um tipo de rede. A <b>célula</b> é um pacotinho sempre do <b>mesmo tamanho</b>: <b>53 bytes</b>. Byte é a medida de um dado.",
        bt: "E quem pede os dados?",
      },
      {
        t: "Um pede, o outro atende",
        jeito: "cliente",
        txt: "No site do posto, o celular <b>pediu</b> a página: é o <b>cliente</b>. O computador do site <b>atendeu</b>: é o <b>servidor</b>. É o modelo <b>cliente-servidor</b>.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["fone", "cliente: pede"],
            ["servidor", "servidor: atende"],
          ],
        ],
      },
      {
        t: "Quem é o cliente aqui?",
        jeito: "cliente",
        txt: "Bia abre o site da escola no celular para ver as notas dela.",
        op: ["O celular da Bia", "O computador do site"],
        ok: 0,
        sim: "Foi o celular da Bia que <b>pediu</b> a página. Quem pede é o cliente.",
        nao: "O computador do site <b>atendeu</b> o pedido: é o servidor. Quem pediu foi o celular.",
        d: [
          "caminho",
          [
            ["fone", "o celular da Bia"],
            ["servidor", "o site da escola"],
          ],
        ],
      },
      {
        t: "Todos pedem e todos atendem",
        jeito: "p2p",
        txt: "No <b>P2P</b>, ponto a ponto, cada computador é cliente <b>e</b> servidor. Não precisa de um servidor no meio.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["pc", "primo 1"],
            ["pc", "primo 2"],
            ["pc", "primo 3"],
          ],
        ],
      },
      {
        t: "Que modelo é este?",
        jeito: "p2p",
        txt: "Três primos trocam fotos direto entre os computadores. Cada um envia e recebe.",
        op: ["Cliente-servidor", "P2P"],
        ok: 1,
        sim: "Cada computador pede <b>e</b> oferece, sem ninguém no meio. É P2P.",
        nao: "No cliente-servidor, um só pede e o outro só atende. Aqui <b>todos fazem os dois</b>: P2P.",
        d: [
          "caminho",
          [
            ["pc", "envia e recebe"],
            ["pc", "envia e recebe"],
            ["pc", "envia e recebe"],
          ],
        ],
      },
      {
        real: "fubcirc",
        arte: liga(["divide em partes", LI, "pacotes", VE], ["reserva a linha", AM, "circuitos", VE]),
        por: "Dividir em unidades menores é a comutação de <b>pacotes</b>. A de circuitos reserva um caminho.",
      },
      {
        real: "telcli",
        arte: liga(["pede", LI, "cliente", VE], ["oferece", AM, "servidor", VE]),
        por: "Quem oferece os serviços é o <b>servidor</b>. O cliente pede.",
      },
      {
        real: "p2pal",
        arte: liga(["pede e atende", LI, "P2P", VE]),
        por: "É a definição de <b>P2P</b>: cada ponto é cliente e servidor ao mesmo tempo.",
      },
    ],
    jeitos: {
      circuito: [
        [
          {
            t: "É como fechar a rua",
            txt: "Para a noiva passar, fecharam a rua inteira. Ninguém mais entra, <b>mesmo quando ela para</b> no caminho.",
            d: [
              "compara",
              ["carro", "a noiva", "tem a rua só para ela", "circuito"],
              ["carro+x", "os outros", "esperam a rua abrir", "ficam de fora"],
            ],
          },
        ],
        [
          {
            t: "Primeiro, reserva",
            txt: "Ana disca. A rede separa um caminho entre os dois telefones.",
            bt: "E depois?",
            d: [
              "caminho",
              [
                ["ana", "Ana disca"],
                ["=reservado+ok", "o caminho é deles"],
              ],
            ],
          },
          {
            t: "Depois, conversa",
            txt: "Tudo o que eles falam segue <b>pelo mesmo caminho</b>. Se os dois ficarem calados, ele continua ocupado.",
            bt: "E no fim?",
            d: [
              "caminho",
              [
                ["ana", "Ana"],
                ["=linha", "só dos dois"],
                ["betoFeliz", "Beto"],
              ],
            ],
          },
          {
            t: "Desligou, liberou",
            txt: "Agora outra pessoa pode usar. É por isso que se chama comutação de <b>circuitos</b>: um circuito fechado para cada conversa.",
            d: [
              "muda",
              ["=ocupado+x", "Na ligação", "ninguém mais usa"],
              ["=livre+ok", "Desligou", "outra pessoa pode usar"],
            ],
          },
        ],
      ],
      pacote: [
        [
          {
            t: "É como mandar um livro por carta",
            txt: "Você manda uma página em cada envelope. Cada envelope tem o endereço e o número da página. Quem recebe <b>junta tudo</b>.",
            d: [
              "caminho",
              [
                ["=livro", "o dado"],
                ["env", "os pacotes"],
                ["=livro+ok", "montado de novo"],
              ],
            ],
          },
        ],
        [
          {
            t: "Corta e numera",
            txt: "A foto vira vários pedaços. Cada pedaço leva o <b>endereço</b> de quem vai receber.",
            bt: "E o caminho?",
            d: [
              "caminho",
              [
                ["=foto", "inteira"],
                ["=1 2 3", "três pacotes"],
              ],
            ],
          },
          {
            t: "Cada um segue sem reserva",
            txt: "Os pacotes de muita gente <b>dividem</b> os mesmos caminhos. Se um está cheio, dá para ir por outro.",
            bt: "E na chegada?",
            d: [
              "lista",
              ["=1", "Pacote 1", "foi por um caminho"],
              ["=2", "Pacote 2", "foi por outro"],
              ["=3", "Pacote 3", "dividiu com outra pessoa"],
            ],
          },
          {
            t: "Junta na chegada",
            txt: "Quem recebe põe os pedaços em ordem e vê a foto inteira.",
            d: [
              "caminho",
              [
                ["=1 2 3", "chegam os pacotes"],
                ["=foto+ok", "a foto de novo"],
              ],
            ],
          },
        ],
      ],
      celula: [
        [
          {
            t: "É como a caixa de ovos",
            txt: "Pão vai em sacos de vários tamanhos. Ovo vai em caixa que é <b>sempre igual</b>, e fica fácil de empilhar.",
            d: [
              "compara",
              ["=pão", "saco de pão", "cada um de um tamanho", "pacote"],
              ["=ovos", "caixa de ovos", "sempre igual", "célula"],
            ],
          },
        ],
        [
          {
            t: "O pacote varia",
            txt: "Um pacote pode levar muito ou pouco. O aparelho precisa <b>ver o tamanho</b> de cada um.",
            bt: "E a célula?",
            d: ["lista", ["=pequeno", "Um pacote", "leva pouco"], ["=bem grande", "Outro pacote", "leva muito"]],
          },
          {
            t: "A célula não varia",
            txt: "Sempre 53 bytes. <b>Byte</b> é a medida do tamanho de um dado. Assim, o aparelho trabalha mais rápido.",
            d: ["lista", ["=53", "Uma célula", "53 bytes"], ["=53", "Outra célula", "53 bytes"]],
          },
        ],
      ],
      cliente: [
        [
          {
            t: "É como o balcão da padaria",
            txt: "O freguês pede um pão. Beto pega e entrega. O freguês não faz pão, e o Beto <b>não pede nada</b>.",
            d: ["compara", ["caio", "o freguês", "pede", "cliente"], ["padeiro", "o Beto", "atende", "servidor"]],
          },
        ],
        [
          {
            t: "O cliente pede",
            txt: "O navegador pergunta: me manda a página da padaria?",
            bt: "Quem responde?",
            d: [
              "caminho",
              [
                ["fone", "o cliente"],
                ["=me manda?", "o pedido"],
              ],
            ],
          },
          {
            t: "O servidor atende",
            txt: "É um computador que fica <b>ligado esperando</b> pedidos. Ele guarda o site e entrega a página.",
            d: [
              "caminho",
              [
                ["banco", "o servidor"],
                ["tela", "entrega a página"],
              ],
            ],
          },
        ],
      ],
      p2p: [
        [
          {
            t: "É como trocar figurinhas",
            txt: "Não há uma loja no meio. Cada criança <b>dá</b> uma figurinha e <b>recebe</b> outra.",
            d: [
              "caminho",
              [
                ["caio", "dá e recebe"],
                ["=troca", "sem loja no meio"],
                ["betoFeliz", "dá e recebe"],
              ],
            ],
          },
        ],
        [
          {
            t: "Caio pede",
            txt: "O computador do Caio pede uma foto ao do Beto. Agora o Caio é <b>cliente</b>.",
            bt: "E depois?",
            d: [
              "caminho",
              [
                ["caio", "pede a foto"],
                ["betoFeliz", "entrega a foto"],
              ],
            ],
          },
          {
            t: "Agora é o contrário",
            txt: "O Beto pede outra foto ao Caio. Os papéis <b>trocaram</b>. Quando todos fazem os dois, é <b>P2P</b>.",
            d: [
              "caminho",
              [
                ["betoFeliz", "pede a foto"],
                ["caio", "entrega a foto"],
              ],
            ],
          },
        ],
      ],
    },
    reais: {
      fubcirc: { jeito: "pacote", dicas: ["meio estabelecido"] },
      telcli: { jeito: "cliente", dicas: ["ofertar"] },
      p2pal: { jeito: "p2p", dicas: ["periféricos"] },
      fubpac: { jeito: "circuito", dicas: ["alocando recursos"] },
      trfcli: { jeito: "cliente", dicas: ["recursos"] },
      celula: { jeito: "celula", dicas: ["unidades de dados"] },
    },
    porques: {
      fubpac:
        "Reservar recursos da origem ao destino é a comutação de <b>circuitos</b>. Os pacotes seguem sem reserva.",
      trfcli: "O cliente <b>pede</b>, e o servidor <b>fornece</b>. É isso mesmo.",
      celula: "A célula do ATM tem sempre <b>53 bytes</b>. Tamanho fixo é a marca dela.",
    },
  },

  {
    id: "camadas",
    nome: "As camadas de uma rede",
    depois: "viagem",
    chaves: ["Redes e nuvem|Modelo OSI", "Redes e nuvem|Arquitetura TCP/IP"],
    revisao: ["roteador", "ftpcam", "semsessao"],
    fontes: [
      ["ITU X.200: o modelo OSI, norma oficial", "https://www.itu.int/rec/T-REC-X.200-199407-I/en"],
      ["RFC 1122: as camadas da internet", "https://www.rfc-editor.org/rfc/rfc1122.txt"],
      [
        "Computer Networks: A Systems Approach, livro aberto: as sete camadas",
        "https://book.systemsapproach.org/foundation/architecture.html",
      ],
    ],
    nota: "A frase para decorar a ordem é deste treino.",
    capa: [["predio", "doc"], "aluna2", "caio"],
    passos: () => [
      {
        t: "Por que dividir em camadas?",
        blocos: [
          "É repartir o trabalho da rede. Cada camada cuida de uma parte.",
          "É um dos assuntos de rede que mais caem: quem faz o quê, e em qual camada.",
          "O switch usa o MAC. O roteador usa o IP. O dado viaja em pacotes.",
        ],
        bt: "Ver a divisão",
      },
      {
        t: "Cada um faz a sua parte",
        jeito: "ideia",
        txt: "O relatório da Marina <b>desce</b> as camadas no computador dela, viaja e <b>sobe</b> no destino. Cada camada só cuida do trabalho dela.",
        bt: "Quantas são?",
        d: [
          "caminho",
          [
            ["pc", "desce"],
            ["=viagem", "pela rede"],
            ["pc", "sobe"],
          ],
        ],
      },
      {
        t: "O modelo OSI tem sete",
        jeito: "sete",
        txt: "O <b>modelo OSI</b> divide a rede em sete camadas. A 1, <b>física</b>, é cabo e sinal. A 7, <b>aplicação</b>, atende o programa.<br><b>Pulo do gato:</b> <b>F</b>ui <b>E</b>ntregar <b>R</b>osquinha <b>T</b>oda <b>S</b>egunda <b>A</b>ntes do <b>A</b>lmoço.",
        bt: "Agora eu tento",
      },
      {
        t: "Que camada é esta?",
        jeito: "sete",
        txt: "O sinal do relatório passa pelo cabo do órgão. Ninguém olhou endereço ainda.",
        op: ["Física", "Aplicação"],
        ok: 0,
        sim: "Cabo e sinal são a camada <b>1, física</b>. É a primeira de baixo.",
        nao: "A aplicação fica <b>em cima</b>, perto do programa. Cabo e sinal são a camada 1: física.",
        d: [
          "caminho",
          [
            ["pc", "Marina"],
            ["=cabo", "o sinal passa"],
            ["pc", "o destino"],
          ],
        ],
      },
      {
        t: "Onde trabalha cada peça",
        jeito: "onde",
        txt: "<b>Pulo do gato:</b> leu o <b>MAC</b>, é camada <b>2</b>. Leu o <b>IP</b>, é camada <b>3</b>. O TCP e o UDP ganham uma aula só deles.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=1", "Física: o hub", "só repete o sinal"],
          ["switch", "Enlace, 2: o switch", "lê o MAC do quadro"],
          ["roteador", "Rede, 3: o roteador", "lê o IP do pacote"],
          ["=4", "Transporte: TCP e UDP", "de programa a programa"],
        ],
      },
      {
        t: "Em qual camada ele trabalha?",
        jeito: "onde",
        txt: "No caminho do relatório, um aparelho olha o endereço IP para escolher por onde seguir.",
        op: ["Enlace, a 2", "Rede, a 3"],
        ok: 1,
        sim: "Leu o <b>IP</b>, é a camada <b>3, rede</b>. O aparelho é o roteador.",
        nao: "Na camada 2, o endereço é o <b>MAC</b>. Quem usa o <b>IP</b> é a camada 3, rede.",
        d: [
          "caminho",
          [
            ["pc", "relatório"],
            ["=?", "lê o IP"],
            ["=destino", "outra rede"],
          ],
        ],
      },
      {
        t: "Na internet, são quatro",
        jeito: "quatro",
        txt: "O <b>TCP/IP</b> é o modelo da internet, com quatro camadas. Ele <b>junta</b> aplicação, apresentação e sessão numa só: aplicação. Alguns livros separam a física e contam cinco.",
        bt: "O que fica em cima?",
      },
      {
        t: "Os programas ficam no alto",
        jeito: "alto",
        txt: "Os programas usam <b>protocolos</b>: regras para conversar. Os que atendem o programa são da <b>aplicação</b>. Abaixo, o <b>transporte</b>, com TCP e UDP, só leva os dados de um programa a outro.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=HTTP", "Páginas da internet", "o navegador usa"],
          ["=SMTP", "Enviar e-mail", "o correio usa"],
          ["=FTP", "Passar arquivos", "de um lugar para outro"],
        ],
      },
      {
        t: "Onde fica o HTTP no TCP/IP?",
        jeito: "alto",
        txt: "É o HTTP que traz a página do órgão para o navegador da Marina.",
        op: ["Transporte", "Aplicação"],
        ok: 1,
        sim: "Ele atende um programa, o navegador. É da <b>aplicação</b>.",
        nao: "No transporte ficam o <b>TCP</b> e o <b>UDP</b>. O HTTP atende o navegador: aplicação.",
        d: [
          "caminho",
          [
            ["pc", "o navegador"],
            ["=HTTP", "traz a página"],
          ],
        ],
      },
      {
        real: "osi7",
        arte: liga(["OSI", LI, "7 camadas", VE], ["TCP/IP", AM, "4 camadas", VE]),
        por: "São <b>sete</b>, cada uma com a sua função.",
      },
      {
        real: "switch2",
        arte: liga(["repete a todos", LI, "hub", VE], ["só o destino", AM, "switch", VE]),
        por: "A camada está certa: enlace, a 2. O erro é que replicar para todos é coisa do <b>hub</b>. O switch lê o MAC e entrega a um só.",
      },
      {
        real: "tcpip43",
        arte: liga(["TCP", LI, "camada 4", VE], ["IP", AM, "camada 3", VE]),
        por: "TCP é <b>transporte</b>, a 4. IP é <b>rede</b>, a 3, que cuida do endereço.",
      },
    ],
    jeitos: {
      ideia: [
        [
          {
            t: "É como entregar uma encomenda",
            txt: "Ana escreve o bilhete, Beto embala e o carteiro leva. Quem recebe <b>desfaz na ordem contrária</b>: pega, abre e lê.",
            d: [
              "caminho",
              [
                ["ana", "escreve"],
                ["padeiro", "embala"],
                ["carro", "leva"],
              ],
            ],
          },
        ],
        [
          {
            t: "Desce, ganhando embalagem",
            txt: "Cada camada põe a sua etiqueta por fora: uma com o <b>IP</b>, outra com o <b>MAC</b>.",
            bt: "E do outro lado?",
            d: [
              "caminho",
              [
                ["=dado", "o que você enviou"],
                ["env", "com o IP"],
                ["=quadro", "com o MAC"],
              ],
            ],
          },
          {
            t: "Sobe, perdendo embalagem",
            txt: "Cada camada lê <b>a sua</b> etiqueta, tira e passa para cima. No fim, sobra o dado.",
            d: [
              "caminho",
              [
                ["=quadro", "tira o MAC"],
                ["env", "tira o IP"],
                ["=dado+ok", "chegou"],
              ],
            ],
          },
        ],
      ],
      sete: [
        [
          {
            t: "É como um prédio de sete andares",
            txt: "No térreo passam os fios. No último andar fica o <b>programa</b> que você usa. No meio, cada andar tem um trabalho.",
            d: [
              "lista",
              ["=7, 6, 5", "Andares de cima", "cuidam do programa"],
              ["=4", "Andar do meio", "liga programa a programa"],
              ["=3, 2, 1", "Andares de baixo", "levam até o outro lado"],
            ],
          },
        ],
        [
          {
            t: "Os três de baixo: levar",
            txt: "Do cabo até o endereço. São as camadas <b>1, 2 e 3</b>.",
            bt: "E o meio?",
            d: [
              "lista",
              ["=1", "Física", "o sinal no cabo ou no ar"],
              ["=2", "Enlace", "dentro da rede local"],
              ["=3", "Rede", "entre redes, pelo IP"],
            ],
          },
          {
            t: "A do meio: o transporte",
            txt: "Um computador tem vários programas abertos. A camada <b>4</b> entrega ao <b>programa certo</b>.",
            bt: "E as de cima?",
            d: [
              "caminho",
              [
                ["pc", "chegou aqui"],
                ["=navegador", "é para este"],
              ],
            ],
          },
          {
            t: "As três de cima: o programa",
            txt: "A <b>5</b> controla a conversa, a <b>6</b> acerta o formato e a <b>7</b> atende o programa.",
            d: [
              "lista",
              ["=5", "Sessão", "abre, controla e fecha"],
              ["=6", "Apresentação", "formato e criptografia"],
              ["=7", "Aplicação", "atende o programa"],
            ],
          },
        ],
      ],
      onde: [
        [
          {
            t: "É como ler um envelope",
            txt: "Um só empurra o envelope. Outro lê o <b>nome</b>, para entregar no prédio. Outro lê a <b>cidade</b>, para mandar longe.",
            d: [
              "lista",
              ["=empurra", "Não lê nada", "hub, camada 1"],
              ["=nome", "Lê o nome", "switch, camada 2"],
              ["=cidade", "Lê a cidade", "roteador, camada 3"],
            ],
          },
        ],
        [
          {
            t: "Que endereço ele leu?",
            txt: "É a única pergunta. <b>Nenhum</b>: camada 1.",
            bt: "E se leu um?",
            d: [
              "caminho",
              [
                ["=hub", "não lê nada"],
                ["=camada 1", "física"],
              ],
            ],
          },
          {
            t: "Leu o MAC",
            txt: "O MAC vai no <b>quadro</b> e serve dentro da rede local. É a camada <b>2, enlace</b>.",
            bt: "E se leu o IP?",
            d: [
              "caminho",
              [
                ["switch", "switch lê o MAC"],
                ["=camada 2", "enlace"],
              ],
            ],
          },
          {
            t: "Leu o IP",
            txt: "O IP vai no <b>pacote</b> e serve entre redes. É a camada <b>3, rede</b>.",
            d: [
              "caminho",
              [
                ["roteador", "roteador lê o IP"],
                ["=camada 3", "rede"],
              ],
            ],
          },
        ],
      ],
      quatro: [
        [
          {
            t: "É como a equipe da padaria pequena",
            txt: "Na padaria grande, um atende, um embrulha e um cobra. Na pequena, <b>a mesma pessoa</b> faz os três. O trabalho não sumiu.",
            d: [
              "compara",
              ["grupo", "padaria grande", "três pessoas", "OSI"],
              ["ana", "padaria pequena", "uma faz os três", "TCP/IP"],
            ],
          },
        ],
        [
          {
            t: "Junte as três de cima",
            txt: "Aplicação, apresentação e sessão viram <b>uma só</b>: aplicação.",
            bt: "E o meio?",
            d: ["muda", ["=7, 6, 5", "No OSI", "três camadas"], ["=aplicação", "No TCP/IP", "uma camada"]],
          },
          {
            t: "O meio fica igual",
            txt: "O transporte continua. A de rede ganha o nome de <b>internet</b>.",
            bt: "E embaixo?",
            d: ["lista", ["=4", "Transporte", "continua transporte"], ["=3", "Rede", "vira internet"]],
          },
          {
            t: "Junte as duas de baixo",
            txt: "Enlace e física viram uma: <b>enlace</b>, também chamada de acesso à rede. Total: <b>quatro</b>.",
            d: ["muda", ["=2, 1", "No OSI", "duas camadas"], ["=enlace", "No TCP/IP", "uma camada"]],
          },
        ],
      ],
      alto: [
        [
          {
            t: "É como o balcão e o motoboy",
            txt: "No balcão, há um para cada pedido: pão, bolo, café. O <b>motoboy</b> é o mesmo para todos: só leva.",
            d: [
              "compara",
              ["loja", "o balcão", "HTTP, SMTP, FTP", "aplicação"],
              ["carro", "o motoboy", "TCP e UDP", "transporte"],
            ],
          },
        ],
        [
          {
            t: "Ele atende um programa?",
            txt: "Site, e-mail, arquivo: são coisas que <b>você</b> usa. O protocolo é da aplicação.",
            bt: "E se só leva?",
            d: [
              "lista",
              ["=HTTP", "O navegador", "aplicação"],
              ["=SMTP", "O correio", "aplicação"],
              ["=FTP", "Os arquivos", "aplicação"],
            ],
          },
          {
            t: "Ele só leva?",
            txt: "TCP e UDP levam <b>qualquer coisa</b>, sem saber se é site ou e-mail. São do transporte.",
            d: ["lista", ["=TCP", "Leva e confere", "transporte"], ["=UDP", "Leva sem conferir", "transporte"]],
          },
        ],
      ],
    },
    reais: {
      osi7: { jeito: "sete", dicas: ["padronizados"] },
      switch2: { jeito: "onde", dicas: ["replicado"] },
      tcpip43: { jeito: "onde", dicas: ["endereçamento"] },
      roteador: { jeito: "onde", dicas: ["encaminhamento"] },
      ftpcam: { jeito: "alto" },
      semsessao: { jeito: "quatro", dicas: ["incorporadas"] },
    },
    porques: {
      roteador:
        "Quem liga aparelhos da mesma rede pelo MAC, na camada 2, é o <b>switch</b>. O roteador liga <b>redes diferentes</b>, pelo IP, na camada 3.",
      ftpcam: "O FTP atende um programa que passa arquivos: é da <b>aplicação</b>. No transporte ficam TCP e UDP.",
      semsessao: "O TCP/IP <b>juntou</b> as três de cima numa só. Quem cuida disso é a própria aplicação.",
    },
  },

  {
    id: "ondas",
    nome: "Cabo ou ar?",
    depois: "camadas",
    chaves: ["Redes e nuvem|Ethernet", "Redes e nuvem|Wi-Fi (802.11), Bluetooth e rede celular"],
    revisao: ["beamf", "wifisel", "t_blue"],
    fontes: [
      ["Ethernet", "https://pt.wikipedia.org/wiki/Ethernet"],
      [
        "Como o Wi-Fi evita colisões (CSMA/CA)",
        "https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_avoidance",
      ],
      ["Bluetooth", "https://pt.wikipedia.org/wiki/Bluetooth"],
      ["Rede celular", "https://pt.wikipedia.org/wiki/Rede_celular"],
    ],
    capa: [["hospital", "wifi"], "aluna1", "caio"],
    passos: () => [
      {
        t: "O computador do posto usa cabo",
        blocos: [
          "São os jeitos de ligar aparelhos: por <b>cabo</b> ou por <b>rádio</b>.",
          "A banca troca velocidades e as siglas CD e CA.",
          "Colisão é quando dois falam ao mesmo tempo e os sinais se misturam.",
        ],
        bt: "Começar pelo cabo",
      },
      {
        t: "Ethernet é a rede de cabo",
        jeito: "ethernet",
        txt: "O cabo do posto usa <b>Ethernet</b>, padrão 802.3, com plugue <b>RJ-45</b>. <b>Fast</b> é 100 Mb/s, ou seja, megabits por segundo. <b>Gigabit</b> é 1.000 Mb/s, ou 1 Gb/s.",
        bt: "E as colisões?",
        d: [
          "lista",
          ["=10", "Ethernet", "10 Mb/s"],
          ["=100", "Fast Ethernet", "100 Mb/s"],
          ["=1000", "Gigabit Ethernet", "1 Gb/s"],
        ],
      },
      {
        t: "Canal dividido ou só seu",
        jeito: "comutada",
        txt: "Na Ethernet <b>antiga</b>, todos dividiam <b>um canal</b>. Na <b>comutada</b>, o <b>switch</b> dá um caminho a cada aparelho.",
        bt: "E quando dois falam juntos?",
        d: [
          "compara",
          ["grupo", "tradicional", "um canal para todos", "colide"],
          ["switch", "comutada", "um caminho por porta", "melhor"],
        ],
      },
      {
        t: "Detectar ou evitar",
        jeito: "csma",
        txt: "<b>CSMA</b> é escutar antes de falar. No cabo dividido, o <b>CSMA/CD detecta</b> a colisão e repete. No Wi-Fi, o <b>CSMA/CA tenta evitar</b>: escuta e pede a vez. Reduz, mas <b>não elimina</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=CD", "no cabo", "bateu? tenta de novo", "detecta"],
          ["=CA", "no Wi-Fi", "escuta e pede a vez", "evita"],
        ],
      },
      {
        t: "Dois celulares na mesma rede sem fio",
        jeito: "csma",
        txt: "O celular da Joana e o do médico querem enviar pelo Wi-Fi ao mesmo tempo.",
        op: ["CSMA/CD", "CSMA/CA"],
        ok: 1,
        d: [
          "caminho",
          [
            ["fone", "da Joana"],
            ["wifi", "o mesmo ar"],
            ["fone", "do médico"],
          ],
        ],
        sim: "No ar, cada um <b>escuta</b> e tenta <b>evitar</b> a batida.",
        nao: "O CD, que <b>detecta</b>, é do cabo. No Wi-Fi é difícil ouvir enquanto se fala.",
      },
      {
        t: "Wi-Fi é um selo",
        jeito: "wifi",
        txt: "O <b>802.11</b> é o padrão técnico. <b>Wi-Fi</b> é o selo da Wi-Fi Alliance para aparelhos que <b>conversam entre si</b>. O selo não cobre o padrão inteiro.",
        bt: "E o sinal melhor?",
        d: [
          "compara",
          ["doc", "802.11", "o padrão da IEEE", "a regra"],
          ["crach", "Wi-Fi", "testado e compatível", "o selo"],
        ],
      },
      {
        t: "Sinal na sua direção",
        jeito: "feixe",
        txt: "O sinal chegava fraco à Joana. No <b>beamforming</b>, usado no 802.11ac, a antena <b>direciona</b> o sinal para o aparelho, em vez de espalhar igual.",
        bt: "E o Bluetooth?",
        d: [
          "compara",
          ["=todo lado", "comum", "espalha o sinal", "mais fraco"],
          ["=na mira", "beamforming", "aponta para você", "mais forte"],
        ],
      },
      {
        t: "Perto, na casa, na cidade",
        jeito: "alcance",
        txt: "<b>Bluetooth</b> é de curto alcance e gasta pouco. <b>Wi-Fi</b> cobre a casa. A <b>rede celular</b> divide a cidade em células, cada uma com sua antena.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["relogio", "Bluetooth", "relógio, fone, mouse"],
          ["wifi", "Wi-Fi", "casa, hospital, escritório"],
          ["=4G 5G", "Rede celular", "troca de antena no caminho"],
        ],
      },
      {
        t: "Caio fala com a ambulância andando",
        jeito: "alcance",
        txt: "A ligação do Caio continua, e a antena que o atende vai mudando.",
        op: ["Rede celular", "Wi-Fi do hospital"],
        ok: 0,
        d: [
          "caminho",
          [
            ["caio", "Caio"],
            ["=SAMU", "a ambulância"],
            ["=antena", "outra rua"],
          ],
        ],
        sim: "Cada região é uma <b>célula</b>, e o celular passa de uma para outra.",
        nao: "O Wi-Fi cobre só o <b>hospital</b>. Trocar de antena pela cidade é da rede celular.",
      },
      {
        real: "ethcom",
        arte: liga(["tradicional", LI, "um canal", VE], ["comutada", AM, "switch", VE]),
        por: "Antes era <b>um canal só</b>. Com switches, cada aparelho tem o seu caminho.",
      },
      {
        real: "csmaca",
        arte: liga(["escuta e pede", LI, "reduz", VE], ["colisão", AM, "ainda ocorre", VE]),
        por: "O CSMA/CA <b>reduz</b> as colisões, mas não acaba com elas.",
      },
      {
        real: "fasteth",
        arte: liga(["Fast", LI, "100 Mb/s", VE], ["Gigabit", AM, "1 Gb/s", VE]),
        por: "<b>Fast</b> é 100 Mb/s. Quem chega a 1 Gb/s é o <b>Gigabit</b>.",
      },
    ],
    jeitos: {
      ethernet: [
        [
          {
            t: "É como a largura da rua",
            txt: "Rua, avenida e estrada: a mesma ideia, passando <b>mais carros</b> por vez.",
            d: [
              "caminho",
              [
                ["=10", "rua"],
                ["=100", "avenida"],
                ["=1000", "estrada"],
              ],
            ],
          },
        ],
        [
          {
            t: "Fast ou Giga?",
            txt: "<b>Fast</b>: 100. <b>Giga</b>: mil.",
            bt: "Mb ou Gb?",
            d: ["frases", ["<mark>Fast</mark> Ethernet", "100 Mb/s"]],
          },
          {
            t: "Mil megas dão um giga",
            txt: "1.000 Mb/s é o mesmo que <b>1 Gb/s</b>.",
            d: ["frases", ["<mark>Gigabit</mark> Ethernet", "1 Gb/s"]],
          },
        ],
      ],
      comutada: [
        [
          {
            t: "É como a sala e as cabines",
            txt: "Na sala, um fala por vez. Nas <b>cabines</b>, todos falam ao mesmo tempo.",
            d: [
              "compara",
              ["grupo", "uma sala", "um por vez", "tradicional"],
              ["fone", "cabines", "cada um na sua", "comutada"],
            ],
          },
        ],
        [
          {
            t: "Tem switch no meio?",
            txt: "Então é <b>comutada</b>.",
            bt: "E se é cabo dividido?",
            d: ["frases", ["Ligado no <mark>switch</mark>", "comutada"]],
          },
          {
            t: "Todos no mesmo canal",
            txt: "Quanto mais gente, mais <b>batida</b>.",
            d: ["frases", ["Todos no <mark>mesmo cabo</mark>", "tradicional"]],
          },
        ],
      ],
      csma: [
        [
          {
            t: "É como o cruzamento",
            txt: "Um motorista <b>bate e recua</b>. O outro olha, espera e <b>pede passagem</b>.",
            d: [
              "compara",
              ["carro", "bateu, recuou", "tenta outra vez", "CD"],
              ["olho", "olhou, esperou", "pediu a vez", "CA"],
            ],
          },
        ],
        [
          {
            t: "É cabo ou ar?",
            txt: "Cabo dividido: <b>CD</b>. Ar: <b>CA</b>.",
            bt: "Como lembrar?",
            d: ["frases", ["C<mark>D</mark> de <mark>d</mark>etectar"]],
          },
          {
            t: "CA de evitar",
            txt: "Em inglês, <b>avoidance</b> é evitar. Evitar não é garantir.",
            d: ["frases", ["C<mark>A</mark> tenta evitar, <s>elimina</s>"]],
          },
        ],
      ],
      wifi: [
        [
          {
            t: "É como a receita e o selo",
            txt: "A <b>receita</b> diz como fazer. O <b>selo</b> diz que aquele pão foi testado.",
            d: [
              "caminho",
              [
                ["caderno", "a receita"],
                ["certo", "o selo"],
              ],
            ],
          },
        ],
        [
          {
            t: "É número ou nome?",
            txt: "<b>802.11</b> é o padrão.",
            bt: "E o nome na caixa?",
            d: ["frases", ["IEEE <mark>802.11</mark>", "padrão"]],
          },
          {
            t: "Wi-Fi",
            txt: "Garante que marcas diferentes <b>se entendem</b>.",
            d: ["frases", ["Produto <mark>Wi-Fi Certified</mark>", "selo"]],
          },
        ],
      ],
      feixe: [
        [
          {
            t: "É como a lanterna",
            txt: "A lâmpada ilumina a sala toda. A <b>lanterna</b> aponta para onde você quer.",
            d: [
              "compara",
              ["=lâmpada", "ilumina tudo", "mais fraca longe", "comum"],
              ["lupa", "lanterna", "aponta", "beamforming"],
            ],
          },
        ],
        [
          {
            t: "O sinal tem direção?",
            txt: "<b>Beam</b> é feixe. Feixe aponta.",
            d: ["frases", ["Sinal <mark>só para você</mark>"]],
          },
        ],
      ],
      alcance: [
        [
          {
            t: "É como a voz",
            txt: "Cochicho, conversa na sala, alto-falante na praça.",
            d: [
              "caminho",
              [
                ["=cochicho", "Bluetooth"],
                ["=sala", "Wi-Fi"],
                ["=praça", "celular"],
              ],
            ],
          },
        ],
        [
          {
            t: "Está a poucos metros?",
            txt: "Fone, relógio, mouse: <b>Bluetooth</b>.",
            bt: "E na loja toda?",
            d: ["frases", ["Fone <mark>no ouvido</mark>", "Bluetooth"]],
          },
          {
            t: "Wi-Fi ou celular",
            txt: "Cobre um lugar: <b>Wi-Fi</b>. Cobre a cidade por antenas: <b>celular</b>.",
            d: ["frases", ["No ônibus, <mark>de bairro em bairro</mark>", "celular"]],
          },
        ],
      ],
    },
    reais: {
      ethcom: { jeito: "comutada" },
      csmaca: { jeito: "csma", dicas: ["RTS/CTS"] },
      fasteth: { jeito: "ethernet" },
      beamf: { jeito: "feixe", dicas: ["propagá-lo"] },
      wifisel: { jeito: "wifi", dicas: ["interoperação"] },
      t_blue: { jeito: "alcance" },
    },
    porques: {
      beamf: "É isso: o beamforming <b>direciona</b> o sinal para o aparelho.",
      wifisel: "Wi-Fi é um <b>selo de compatibilidade</b>. Não é a implementação completa do 802.11.",
      t_blue: "Bluetooth é de <b>curto alcance</b>. Quem usa células é a rede do celular.",
    },
  },

  {
    id: "endereco",
    nome: "O endereço do pacote",
    depois: "ondas",
    chaves: ["Redes e nuvem|IP, ARP e ICMP"],
    revisao: ["ttl", "arpveneno", "mascrede"],
    fontes: [
      ["RFC 826, protocolo ARP", "https://www.rfc-editor.org/rfc/rfc826"],
      ["RFC 792, protocolo ICMP", "https://www.rfc-editor.org/rfc/rfc792"],
      ["RFC 8200, IPv6", "https://www.rfc-editor.org/rfc/rfc8200"],
    ],
    capa: [["impressora", "livro"], "aluna2", "caio"],
    passos: () => [
      {
        t: "Para onde vai este pacote?",
        blocos: [
          "<b>IP</b> é o endereço na rede. <b>ARP</b> acha o aparelho na rede local. <b>ICMP</b> dá os avisos.",
          "A banca inverte o ARP e põe o ICMP na camada errada.",
          "MAC é o número de fábrica da placa de rede. Roteador liga redes.",
        ],
        bt: "Ver o endereço",
      },
      {
        t: "32 bits ou 128",
        jeito: "ip",
        txt: "O <b>IPv4</b> tem <b>32 bits</b>, como 192.168.0.10. Esse é um IP <b>privado</b>: só vale na rede de dentro. Na saída para a internet, o <b>NAT</b> deixa muitos usarem um endereço só. O <b>IPv6</b> tem 128.",
        bt: "Como ler o endereço?",
        d: [
          "compara",
          ["=32 bits", "IPv4", "quatro números", "faltam endereços"],
          ["=128 bits", "IPv6", "números e letras", "sobram"],
        ],
      },
      {
        t: "A rua e a casa",
        jeito: "mascara",
        txt: "A <b>máscara de sub-rede</b> divide o IP em duas partes. Os bits <b>1</b> marcam a <b>rede</b>, como a rua. Os bits <b>0</b> marcam o <b>host</b>, o aparelho, como a casa.",
        bt: "E dentro da rua?",
        d: [
          "compara",
          ["=1111", "bits 1", "a parte da rede", "a rua"],
          ["=0000", "bits 0", "a parte do host", "a casa"],
        ],
      },
      {
        t: "Quem tem este IP?",
        jeito: "arp",
        txt: "O computador sabe o <b>IP</b>, mas a rede local entrega pelo <b>MAC</b>. O <b>ARP</b> pergunta a todos e descobre. Do IP para o MAC.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["=IP", "eu sei"],
            ["voz", "pergunta"],
            ["=MAC", "descobre"],
          ],
        ],
      },
      {
        t: "O computador quer imprimir",
        jeito: "arp",
        txt: "Lia só digitou o endereço com números e pontos da impressora nova. O que o computador tem e o que quer?",
        op: ["Tem o MAC, quer o IP", "Tem o IP, quer o MAC"],
        ok: 1,
        d: [
          "caminho",
          [
            ["pc", "da Lia"],
            ["impressora", "a nova"],
          ],
        ],
        sim: "O ARP vai <b>do IP para o MAC</b>.",
        nao: "É o contrário: o endereço que se conhece é o <b>IP</b>.",
      },
      {
        t: "O ARP acredita em todos",
        jeito: "veneno",
        txt: "O que o ARP descobre fica na <b>tabela ARP</b>, uma memória, o <b>cache</b>. E ele <b>não confere</b> quem respondeu. Um atacante diz “esse IP sou eu” e põe o MAC dele ali: é o <b>envenenamento</b>.",
        bt: "E os avisos?",
        d: [
          "muda",
          ["roteador", "Tabela certa", "IP do roteador, MAC dele"],
          ["golpista", "Envenenada", "mesmo IP, MAC do golpista"],
        ],
      },
      {
        t: "Cada parada desconta um",
        jeito: "ttl",
        txt: "O <b>TTL</b> conta saltos: cada roteador <b>tira 1</b>. Ele fica no <b>cabeçalho</b>, o começo do pacote. Mudou o TTL, o IPv4 <b>refaz a conta</b> que confere o cabeçalho. Chegou a zero, o pacote é descartado.",
        bt: "E quem avisa?",
        d: [
          "caminho",
          [
            ["=3", "saiu"],
            ["=2", "um roteador"],
            ["=1", "outro"],
          ],
        ],
      },
      {
        t: "O carteiro que avisa",
        jeito: "icmp",
        txt: "O <b>ICMP</b> leva avisos e erros, como “destino inalcançável”. O <b>ping</b> usa o ICMP. Fica na <b>camada de internet</b>, junto do IP.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["pc", "está aí?"],
            ["voz", "ping"],
            ["tela", "estou aqui"],
          ],
        ],
      },
      {
        t: "Em que camada o ping trabalha?",
        jeito: "icmp",
        txt: "Davi digitou ping para saber se o servidor do acervo responde.",
        op: ["Aplicação", "Internet"],
        ok: 1,
        d: [
          "caminho",
          [
            ["jovem", "Davi"],
            ["servidor", "o servidor"],
          ],
        ],
        sim: "O ping usa <b>ICMP</b>, que fica junto do IP.",
        nao: "Você digita um comando, mas quem viaja é o <b>ICMP</b>, da camada de internet.",
      },
      {
        real: "arpinv",
        arte: liga(["sabe", LI, "IP", VE], ["descobre", AM, "MAC", VE]),
        por: "O item inverteu: o ARP parte do <b>IP</b> e descobre o <b>MAC</b>.",
      },
      {
        real: "ip32",
        arte: liga(["IPv4", LI, "32 bits", VE], ["privado", AM, "sai com NAT", VE]),
        por: "São <b>32 bits</b>. O NAT ajuda os aparelhos privados a sair para a internet.",
      },
      {
        real: "icmpcam",
        arte: liga(["ping", LI, "usa ICMP", VE], ["ICMP", AM, "camada internet", VE]),
        por: "O ping usa ICMP, sim. Mas o ICMP fica na <b>camada de internet</b>.",
      },
    ],
    jeitos: {
      ip: [
        [
          {
            t: "É como o telefone da cidade",
            txt: "Com poucos dígitos, os números acabam. Com <b>mais dígitos</b>, cabe todo mundo.",
            d: ["muda", ["fone", "Número curto", "acabou"], ["fone", "Número longo", "sobra"]],
          },
        ],
        [
          {
            t: "Tem quatro números?",
            txt: "192.168.0.10 é <b>IPv4</b>.",
            bt: "E se faltar endereço?",
            d: ["frases", ["<mark>192.168.0.10</mark>", "IPv4"]],
          },
          {
            t: "O NAT ajuda",
            txt: "A casa toda usa <b>um</b> endereço para fora.",
            bt: "E o novo?",
            d: ["frases", ["Dez aparelhos, <mark>um IP público</mark>"]],
          },
          { t: "IPv6", txt: "Longo, com letras e dois-pontos.", d: ["frases", ["<mark>2001:db8::1</mark>", "IPv6"]] },
        ],
      ],
      mascara: [
        [
          {
            t: "É como o envelope",
            txt: "Primeiro o carteiro olha a <b>rua</b>. Só depois o <b>número</b>.",
            d: [
              "caminho",
              [
                ["env", "a carta"],
                ["=rua", "rede"],
                ["=número", "host"],
              ],
            ],
          },
        ],
        [
          {
            t: "Onde há 255?",
            txt: "255 são oito bits <b>1</b>: é a parte da <b>rede</b>.",
            bt: "E o zero?",
            d: ["frases", ["<mark>255.255.255</mark>.0", "rede"]],
          },
          {
            t: "É o aparelho",
            txt: "O que sobra identifica o <b>host</b>.",
            d: ["frases", ["192.168.0.<mark>10</mark>", "host"]],
          },
        ],
      ],
      arp: [
        [
          {
            t: "É como chamar na sala",
            txt: "Você sabe o <b>nome</b> e grita: “quem é o Beto?” Ele <b>levanta a mão</b>.",
            d: [
              "caminho",
              [
                ["voz", "quem é Beto?"],
                ["grupo", "todos ouvem"],
                ["beto", "sou eu"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que você já sabe?",
            txt: "O <b>IP</b>.",
            bt: "O que falta?",
            d: ["frases", ["Quem tem <mark>192.168.0.10</mark>?"]],
          },
          {
            t: "O MAC",
            txt: "Sem ele, o quadro não chega à placa certa.",
            d: ["frases", ["Sou eu: <mark>AA:BB:CC</mark>"]],
          },
        ],
      ],
      veneno: [
        [
          {
            t: "É como o falso porteiro",
            txt: "“As encomendas do 12 são comigo.” <b>Ninguém conferiu</b> e ele leva tudo.",
            d: [
              "caminho",
              [
                ["env", "encomenda"],
                ["golpista", "pega"],
                ["caioTriste", "fica sem"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem respondeu?",
            txt: "O ARP aceita <b>qualquer resposta</b>.",
            bt: "O que muda?",
            d: ["frases", ["Esse IP <mark>sou eu</mark>.", "mentira"]],
          },
          {
            t: "A tabela fica errada",
            txt: "IP verdadeiro com <b>MAC falso</b>.",
            d: ["frases", ["IP do roteador = <s>MAC do golpista</s>"]],
          },
        ],
      ],
      ttl: [
        [
          {
            t: "É como o cartão de viagens",
            txt: "Cada catraca <b>desconta uma</b>. Acabou, você desce.",
            d: [
              "caminho",
              [
                ["=3", "embarca"],
                ["=2", "baldeia"],
                ["=1", "baldeia"],
              ],
            ],
          },
        ],
        [
          {
            t: "Para que serve?",
            txt: "Para o pacote perdido não <b>rodar para sempre</b>.",
            bt: "E o cabeçalho?",
            d: ["frases", ["TTL 3, 2, 1, <mark>fora</mark>"]],
          },
          {
            t: "Mudou, refaz a conta",
            txt: "O <b>checksum</b> confere o cabeçalho. No IPv4, muda junto com o TTL.",
            d: ["frases", ["Novo TTL, <mark>nova conta</mark>"]],
          },
        ],
      ],
      icmp: [
        [
          {
            t: "É como o recado do carteiro",
            txt: "Ele não traz carta. Traz um <b>aviso</b>: “não achei a casa”.",
            d: [
              "compara",
              ["env", "carta", "o seu conteúdo", "dados"],
              ["voz", "recado", "não achei a casa", "ICMP"],
            ],
          },
        ],
        [
          {
            t: "Leva dado do programa?",
            txt: "Não. Só <b>controle e erro</b>.",
            bt: "Em que camada?",
            d: ["frases", ["Destino <mark>inalcançável</mark>", "ICMP"]],
          },
          {
            t: "Junto do IP",
            txt: "O ping é um programa, mas o <b>ICMP</b> é da camada de internet.",
            d: ["frases", ["ping", "usa ICMP"]],
          },
        ],
      ],
    },
    reais: {
      arpinv: { jeito: "arp" },
      ip32: { jeito: "ip" },
      icmpcam: { jeito: "icmp" },
      ttl: { jeito: "ttl", dicas: ["decrementado", "checksum"] },
      arpveneno: { jeito: "veneno", dicas: ["cache"] },
      mascrede: { jeito: "mascara", dicas: ["extraia"] },
    },
    porques: {
      ttl: "O TTL cai a cada roteador. Como o cabeçalho mudou, a <b>conta é refeita</b>.",
      arpveneno: "É assim mesmo: o ARP <b>não confere</b> quem responde.",
      mascrede: "Está trocado: os bits <b>1</b> marcam a <b>rede</b>, não o host.",
    },
  },

  {
    id: "entrega",
    nome: "Com recibo ou sem recibo",
    depois: "endereco",
    chaves: ["Redes e nuvem|TCP, UDP e SCTP"],
    revisao: ["tcpperde", "udpemail", "t_sctp"],
    fontes: [
      ["RFC 9293, TCP", "https://www.rfc-editor.org/rfc/rfc9293"],
      ["RFC 768, UDP", "https://www.rfc-editor.org/rfc/rfc768"],
      ["RFC 9260, SCTP", "https://www.rfc-editor.org/rfc/rfc9260"],
    ],
    capa: [["fone", "doc"], "aluna1", "caio"],
    passos: () => [
      {
        t: "Entregar a taça ou gritar o gol",
        blocos: [
          "São três jeitos de <b>transportar</b> dados entre dois programas.",
          "A banca dá ao UDP as qualidades do TCP, e ao contrário.",
          "Os três são da camada de <b>transporte</b>, acima do IP.",
        ],
        bt: "Ver os dois principais",
      },
      {
        t: "TCP cuida, UDP corre",
        jeito: "dois",
        txt: "O <b>TCP</b> cria <b>conexão</b>, um acerto antes de enviar, põe em ordem e reenvia o que se perdeu. O <b>UDP</b> só envia, sem acerto nem garantia: é <b>mais leve</b>.",
        bt: "Como começa a conexão?",
        d: ["compara", ["carro", "TCP", "confere e reenvia", "confiável"], ["env", "UDP", "envia e segue", "leve"]],
      },
      {
        t: "Baixar o regulamento",
        jeito: "dois",
        txt: "Duda baixa o regulamento do campeonato. Se faltar um pedaço, o arquivo não abre.",
        op: ["TCP", "UDP"],
        ok: 0,
        d: [
          "caminho",
          [
            ["servidor", "o site da liga"],
            ["doc", "o regulamento"],
            ["aluna", "Duda"],
          ],
        ],
        sim: "Ele <b>reenvia</b> o que se perdeu e entrega em ordem.",
        nao: "O UDP não percebe a perda. Para arquivo, vale a <b>garantia</b> do TCP.",
      },
      {
        t: "Três toques antes de falar",
        jeito: "aperto",
        txt: "O TCP abre a conexão em <b>três passos</b>: SYN, SYN-ACK e ACK. É o <b>aperto de mão em três vias</b>.",
        bt: "O que mais ele controla?",
        d: [
          "caminho",
          [
            ["=SYN", "posso?"],
            ["=SYN-ACK", "pode!"],
            ["=ACK", "então vou"],
          ],
        ],
      },
      {
        t: "Nem rápido demais",
        jeito: "controle",
        txt: "O TCP faz <b>controle de fluxo</b>, para não afogar quem recebe, e de <b>congestionamento</b>, para não entupir a rede. O <b>UDP não faz</b>.",
        bt: "Em que camada?",
        d: [
          "compara",
          ["ana", "fluxo", "quem recebe aguenta?", "o destino"],
          ["roteador", "congestionamento", "a rede aguenta?", "o caminho"],
        ],
      },
      {
        t: "Transporte não é internet",
        jeito: "camada",
        txt: "<b>TCP e UDP</b> são da camada de <b>transporte</b>. Quem fica na camada de internet é o <b>IP</b>.",
        bt: "Agora eu tento",
        d: ["lista", ["=TCP UDP", "Transporte", "de programa a programa"], ["=IP", "Internet", "de rede a rede"]],
      },
      {
        t: "A final ao vivo",
        jeito: "controle",
        txt: "Duda transmite a final. Um pedaço perdido vira um chiado, e esperar por ele trava a imagem.",
        op: ["TCP", "UDP"],
        ok: 1,
        d: [
          "caminho",
          [
            ["fone", "Duda grava"],
            ["=ao vivo", "o jogo"],
            ["fone", "a torcida"],
          ],
        ],
        sim: "Ao vivo, é melhor <b>seguir em frente</b> do que esperar o reenvio.",
        nao: "O TCP pararia para reenviar. Ao vivo, o atraso <b>incomoda mais</b> que o chiado.",
      },
      {
        t: "SCTP: vários trilhos",
        jeito: "sctp",
        txt: "O <b>SCTP</b> também é confiável e orientado à conexão. Leva <b>vários fluxos</b>, que são filas separadas: uma parada não trava as outras. Pode usar <b>mais de um caminho</b>.",
        bt: "Ver as questões",
        d: [
          "compara",
          ["carro", "TCP", "uma fila só", "atrasa tudo"],
          ["grupo", "SCTP", "várias filas", "uma não trava"],
        ],
      },
      {
        real: "tcpcon",
        arte: liga(["TCP", LI, "conexão", VE], ["entrega", AM, "garantida", VE]),
        por: "O TCP <b>estabelece conexão</b> e cuida da entrega.",
      },
      {
        real: "udpfluxo",
        arte: liga(["controla e reenvia", LI, "TCP", VE], ["UDP", AM, "não faz", VE]),
        por: "O item descreveu o <b>TCP</b>. O UDP não controla nem reenvia.",
      },
      {
        real: "tcpcam",
        arte: liga(["TCP e UDP", LI, "transporte", VE], ["IP", AM, "internet", VE]),
        por: "TCP e UDP são de <b>transporte</b>. Na camada internet está o <b>IP</b>.",
      },
    ],
    jeitos: {
      dois: [
        [
          {
            t: "É como a encomenda e o panfleto",
            txt: "A encomenda pede <b>assinatura</b>. O panfleto é jogado e pronto.",
            d: [
              "compara",
              ["env", "encomenda", "assina ao receber", "TCP"],
              ["doc", "panfleto", "ninguém confere", "UDP"],
            ],
          },
        ],
        [
          {
            t: "Perder um pedaço estraga?",
            txt: "Se estraga, <b>TCP</b>: página, arquivo, e-mail.",
            bt: "E se não estraga?",
            d: ["frases", ["Contrato <mark>faltando página</mark>", "TCP"]],
          },
          {
            t: "UDP",
            txt: "Voz, vídeo ao vivo, jogo, consulta rápida.",
            d: ["frases", ["Jogo <mark>ao vivo</mark>", "UDP"]],
          },
        ],
      ],
      aperto: [
        [
          {
            t: "É como o telefone",
            txt: "“Alô?” “Alô, estou ouvindo!” “Então, olha só...”",
            d: [
              "caminho",
              [
                ["beto", "alô?"],
                ["ana", "alô, ouço!"],
                ["beto", "então..."],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem começa?",
            txt: "O cliente manda <b>SYN</b>.",
            bt: "E o servidor?",
            d: ["frases", ["Posso?", "SYN"]],
          },
          {
            t: "SYN-ACK",
            txt: "Aceita e pede confirmação.",
            bt: "E no fim?",
            d: ["frases", ["Pode. Me ouve?", "SYN-ACK"]],
          },
          { t: "ACK", txt: "Confirmado: agora os <b>dados</b> passam.", d: ["frases", ["Ouço. Lá vai!", "ACK"]] },
        ],
      ],
      controle: [
        [
          {
            t: "É como encher a jarra",
            txt: "Olhe o tamanho do <b>copo</b> e o do <b>cano</b>.",
            d: [
              "compara",
              ["=copo", "quem recebe", "enche devagar", "fluxo"],
              ["=cano", "o caminho", "não entope", "congestionamento"],
            ],
          },
        ],
        [
          {
            t: "O UDP olha isso?",
            txt: "Não. Ele <b>despeja</b> e segue.",
            bt: "Isso é ruim?",
            d: ["frases", ["UDP <s>espera confirmação</s>"]],
          },
          {
            t: "Depende",
            txt: "Para ao vivo, é <b>vantagem</b>.",
            d: ["frases", ["Ao vivo: <mark>não pare</mark>"]],
          },
        ],
      ],
      camada: [
        [
          {
            t: "É como o motorista e a estrada",
            txt: "O motorista cuida da <b>entrega</b>. A estrada leva até a <b>cidade</b>.",
            d: [
              "compara",
              ["beto", "motorista", "cuida da entrega", "TCP e UDP"],
              ["carro", "estrada", "leva à cidade", "IP"],
            ],
          },
        ],
        [
          {
            t: "Fala de porta?",
            txt: "Porta 80, porta 443: é <b>transporte</b>.",
            bt: "E de endereço IP?",
            d: ["frases", ["porta <mark>443</mark>", "transporte"]],
          },
          { t: "Camada de internet", txt: "IP e ICMP.", d: ["frases", ["<mark>192.168.0.1</mark>", "internet"]] },
        ],
      ],
      sctp: [
        [
          {
            t: "É como os caixas do mercado",
            txt: "Um caixa parado trava <b>a sua fila</b>. As outras andam.",
            d: [
              "compara",
              ["loja", "um caixa", "parou, parou tudo", "TCP"],
              ["grupo", "vários caixas", "os outros andam", "SCTP"],
            ],
          },
        ],
        [
          {
            t: "É confiável?",
            txt: "Sim, como o <b>TCP</b>.",
            bt: "E o que tem a mais?",
            d: ["frases", ["Reenvia o que <mark>se perdeu</mark>"]],
          },
          {
            t: "Fluxos e caminhos",
            txt: "Vários <b>fluxos</b> e mais de um <b>endereço</b> por ponta.",
            d: ["frases", ["Caiu uma rede, <mark>usa a outra</mark>"]],
          },
        ],
      ],
    },
    reais: {
      tcpcon: { jeito: "dois" },
      udpfluxo: { jeito: "controle", dicas: ["segmento"] },
      tcpcam: { jeito: "camada" },
      tcpperde: { jeito: "dois" },
      udpemail: { jeito: "dois" },
      t_sctp: { jeito: "sctp" },
    },
    porques: {
      tcpperde: "É o contrário: o TCP <b>é orientado à conexão</b> e corrige perdas.",
      udpemail: "Isso é o <b>TCP</b>. Arquivo e e-mail precisam de garantia.",
      t_sctp: "O SCTP é <b>confiável</b> e leva <b>vários fluxos</b> na mesma associação.",
    },
  },

  {
    id: "cadeado",
    nome: "O cadeado do site",
    depois: "entrega",
    chaves: ["Redes e nuvem|TLS e SSL", "Redes e nuvem|HTTP e HTTPS"],
    revisao: ["transito", "ssltls", "httptcp"],
    fontes: [
      ["RFC 8446, TLS 1.3", "https://www.rfc-editor.org/rfc/rfc8446"],
      ["MDN, visão geral do HTTP", "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Overview"],
    ],
    capa: [["velho", "cad"], "golpista"],
    passos: () => [
      {
        t: "Seu Jorge vai pagar pelo site",
        blocos: [
          "<b>HTTP</b> busca a página. <b>TLS</b> protege o caminho. Juntos, são o <b>HTTPS</b>.",
          "Cai em toda prova de redes: portas e papel de cada chave.",
          "Criptografia embaralha a mensagem para só o destino ler.",
        ],
        bt: "Ver a conversa",
      },
      {
        t: "Pede e recebe",
        jeito: "http",
        txt: "No <b>HTTP</b>, o navegador do Seu Jorge <b>pede</b> e o servidor <b>responde</b>. Tradicionalmente usa <b>TCP</b>. Os dados passam <b>abertos</b>.",
        bt: "E para proteger?",
        d: [
          "caminho",
          [
            ["velho", "pede"],
            ["servidor", "responde"],
          ],
        ],
      },
      {
        t: "HTTPS não troca, soma",
        jeito: "https",
        txt: "<b>HTTPS</b> é o <b>mesmo HTTP dentro do TLS</b>, que continua existindo ali. A <b>porta</b>, número que diz qual programa atende, é <b>80</b> no HTTP e <b>443</b> no HTTPS.",
        bt: "Agora eu tento",
        d: ["compara", ["env", "HTTP", "porta 80", "aberto"], ["cad", "HTTPS", "HTTP + TLS, porta 443", "protegido"]],
      },
      {
        t: "O HTTP some no HTTPS?",
        jeito: "https",
        txt: "O site do curso passou a usar o cadeado. O HTTP foi trocado?",
        op: ["Sim, foi trocado", "Não, está protegido"],
        ok: 1,
        d: [
          "caminho",
          [
            ["escola", "o curso"],
            ["cad", "o cadeado"],
          ],
        ],
        sim: "O pedido ainda é HTTP. O <b>TLS</b> só o embrulha.",
        nao: "Nada foi trocado: o HTTP segue <b>dentro</b> da proteção.",
      },
      {
        t: "SSL é o avô",
        jeito: "versao",
        txt: "O <b>SSL</b> veio primeiro e está <b>aposentado</b>. O <b>TLS</b> é o sucessor. Os dois criptografam, ou seja, embaralham, e autenticam: o site prova quem é. Muita gente ainda diz “SSL”.",
        bt: "O que ele garante?",
        d: ["muda", ["caderno", "SSL", "antigo, inseguro"], ["cad", "TLS 1.2 e 1.3", "em uso hoje"]],
      },
      {
        t: "Protege no caminho",
        jeito: "caminho",
        txt: "O TLS protege o dado <b>em trânsito</b>, viajando: ninguém lê (<b>confidencialidade</b>), ninguém altera sem ser notado (<b>integridade</b>). <b>Parado</b> no disco, precisa de outra criptografia.",
        bt: "E as chaves?",
        d: [
          "compara",
          ["carro", "em trânsito", "viajando na rede", "TLS"],
          ["banco", "em repouso", "guardado no disco", "outra proteção"],
        ],
      },
      {
        t: "Uma chave abre a conversa",
        jeito: "chaves",
        txt: "<b>Simétrica:</b> a mesma chave fecha e abre; é rápida. <b>Assimétrica:</b> um par, pública e privada; é lenta. No começo, a assimétrica ajuda a <b>combinar a chave</b>. Depois, a simétrica protege os dados.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["chaveiro", "assimétrica"],
            ["chave", "combinam"],
            ["cad", "simétrica"],
          ],
        ],
      },
      {
        t: "Um vídeo longo pelo HTTPS",
        jeito: "chaves",
        txt: "A conexão do Seu Jorge já começou. Qual criptografia protege o vídeo da aula?",
        op: ["Assimétrica", "Simétrica"],
        ok: 1,
        d: [
          "caminho",
          [
            ["tela", "o vídeo"],
            ["velho", "Seu Jorge"],
          ],
        ],
        sim: "Ela é <b>rápida</b> e serve para muitos dados.",
        nao: "A assimétrica é <b>lenta</b>. Ela só ajuda no começo, a combinar a chave.",
      },
      {
        real: "tlschaves",
        arte: liga(["assimétrica", LI, "combina a chave", VE], ["simétrica", AM, "protege dados", VE]),
        por: "O item trocou: assimétrica na <b>troca de chaves</b>, simétrica nos <b>dados</b>.",
      },
      {
        real: "porta443",
        arte: liga(["80", LI, "HTTP", VE], ["443", AM, "HTTPS", VE]),
        por: "Porta <b>80</b> é HTTP. Porta <b>443</b> é HTTP com TLS.",
      },
      {
        real: "httpsfica",
        arte: liga(["HTTPS", LI, "HTTP + TLS", VE], ["HTTP sumiu", AM, "não", CO]),
        por: "O HTTP <b>não deixa de existir</b>. Ele viaja protegido pelo TLS.",
      },
    ],
    jeitos: {
      http: [
        [
          {
            t: "É como o balcão",
            txt: "Você <b>pede</b>, o atendente <b>entrega</b>. Quem está na fila <b>ouve tudo</b>.",
            d: [
              "caminho",
              [
                ["beto", "um pão!"],
                ["ana", "aqui está"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem começa?",
            txt: "Sempre o <b>cliente</b>, o navegador.",
            bt: "E por onde vai?",
            d: ["frases", ["<mark>GET</mark> /cardapio", "pedido"]],
          },
          {
            t: "Sobre o TCP",
            txt: "Primeiro abre a conexão, depois pede. O <b>HTTP/3</b> mudou para UDP.",
            d: ["frases", ["<mark>200 OK</mark>", "resposta"]],
          },
        ],
      ],
      https: [
        [
          {
            t: "É como a carta no cofre",
            txt: "A <b>carta é a mesma</b>. Só foi posta em um cofre para viajar.",
            d: [
              "caminho",
              [
                ["env", "a carta"],
                ["cad", "no cofre"],
                ["ana", "ela lê"],
              ],
            ],
          },
        ],
        [
          {
            t: "Que porta é?",
            txt: "<b>80</b> sem proteção, <b>443</b> com proteção.",
            bt: "O HTTP mudou?",
            d: ["frases", ["https = porta <mark>443</mark>"]],
          },
          {
            t: "Não mudou",
            txt: "O S é de <b>seguro</b>: HTTP com TLS embaixo.",
            d: ["frases", ["HTTP<mark>S</mark>", "HTTP + TLS"]],
          },
        ],
      ],
      versao: [
        [
          {
            t: "É como o modelo do carro",
            txt: "O antigo saiu de linha. O <b>novo</b> faz o mesmo, com mais segurança.",
            d: ["muda", ["carro", "Modelo antigo", "saiu de linha"], ["carro", "Modelo novo", "freio melhor"]],
          },
        ],
        [
          {
            t: "Fala da função?",
            txt: "SSL e TLS têm a <b>mesma ideia</b>.",
            bt: "E do uso hoje?",
            d: ["frases", ["Autentica <mark>e</mark> criptografa"]],
          },
          { t: "Só TLS", txt: "De preferência <b>1.2 ou 1.3</b>.", d: ["frases", ["<s>SSL 3.0</s>", "aposentado"]] },
        ],
      ],
      caminho: [
        [
          {
            t: "É como o carro-forte",
            txt: "Ele protege o dinheiro <b>na rua</b>. No banco, quem protege é o <b>cofre</b>.",
            d: [
              "compara",
              ["carro", "carro-forte", "na rua", "em trânsito"],
              ["cad", "cofre", "no banco", "em repouso"],
            ],
          },
        ],
        [
          {
            t: "O dado está viajando?",
            txt: "<b>TLS</b>.",
            bt: "E no disco?",
            d: ["frases", ["Cartão <mark>indo para o site</mark>", "TLS"]],
          },
          {
            t: "Outra criptografia",
            txt: "A do <b>disco</b> ou a do banco de dados.",
            d: ["frases", ["Cartão <mark>salvo no servidor</mark>", "repouso"]],
          },
        ],
      ],
      chaves: [
        [
          {
            t: "É como combinar um segredo",
            txt: "Vocês usam uma <b>caixa especial</b> para passar a chave. Depois, só <b>a chave comum</b>.",
            d: [
              "caminho",
              [
                ["chaveiro", "a caixa"],
                ["chave", "a chave"],
                ["fone", "conversam"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quantas chaves tem?",
            txt: "<b>Assimétrica</b>: um par, pública e privada. <b>Simétrica</b>: uma só para os dois.",
            bt: "Quando cada uma?",
            d: ["frases", ["Par de chaves", "assimétrica"]],
          },
          {
            t: "Começo e resto",
            txt: "Começo: <b>assimétrica</b>. Resto: <b>simétrica</b>.",
            d: ["frases", ["Combinar <mark>e depois</mark> conversar"]],
          },
        ],
      ],
    },
    reais: {
      tlschaves: { jeito: "chaves" },
      porta443: { jeito: "https", dicas: ["respectivamente"] },
      httpsfica: { jeito: "https" },
      transito: { jeito: "caminho" },
      ssltls: { jeito: "versao", dicas: ["encriptar"] },
      httptcp: { jeito: "http" },
    },
    porques: {
      transito: "TLS para o que <b>viaja</b>, criptografia de armazenamento para o que está <b>parado</b>.",
      ssltls: "Os dois <b>autenticam e criptografam</b>. Só que o SSL está aposentado.",
      httptcp: "Tipicamente, o HTTP roda sobre <b>TCP</b>. O HTTP/3 é a exceção: usa UDP.",
    },
  },

  {
    id: "nomes",
    nome: "Quem sabe o número?",
    depois: "cadeado",
    chaves: ["Redes e nuvem|DNS e DHCP"],
    revisao: ["dhcpfail", "dnsudp", "dnssecfub"],
    fontes: [
      ["RFC 1034, conceitos do DNS", "https://www.rfc-editor.org/rfc/rfc1034"],
      ["RFC 2131, DHCP", "https://www.rfc-editor.org/rfc/rfc2131"],
      [
        "Microsoft, failover do DHCP",
        "https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-failover",
      ],
    ],
    capa: [["agenda", "casa"], "aluna1"],
    passos: () => [
      {
        t: "Ninguém decora 200.10.20.30",
        blocos: [
          "O <b>DNS</b> troca nome por número. O <b>DHCP</b> entrega um número a cada aparelho.",
          "A banca troca TCP por UDP e mistura cache com segurança.",
          "IP é o endereço. Host é um aparelho na rede.",
        ],
        bt: "Abrir a agenda",
      },
      {
        t: "Do nome para o número",
        jeito: "dns",
        txt: "Marta digitou um nome, como hotel.com.br. O <b>DNS</b> recebe o nome e devolve o <b>endereço IP</b>.",
        bt: "Onde fica essa lista?",
        d: [
          "caminho",
          [
            ["=nome", "hotel.com.br"],
            ["agenda", "DNS"],
            ["=IP", "200.10.20.30"],
          ],
        ],
      },
      {
        t: "Ninguém tem a lista inteira",
        jeito: "arvore",
        txt: "O DNS é <b>hierárquico</b> e <b>distribuído</b>: um servidor aponta para o seguinte até achar quem responde por aquele nome.",
        bt: "E a pergunta, como vai?",
        d: [
          "caminho",
          [
            ["=raiz", "quem cuida do br?"],
            ["=.br", "quem é hotel?"],
            ["=IP", "achou"],
          ],
        ],
      },
      {
        t: "Rápido e lembrado",
        jeito: "consulta",
        txt: "A consulta comum usa <b>UDP</b>, sem abrir conexão. A resposta fica guardada por um tempo, no <b>cache</b>, que deixa tudo <b>mais rápido</b>. O <b>DNSSEC</b> é outra coisa: confere se a resposta é <b>autêntica</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["caderno", "cache", "lembra a resposta", "velocidade"],
          ["escudo", "DNSSEC", "confere a origem", "segurança"],
        ],
      },
      {
        t: "A resposta veio na hora",
        jeito: "consulta",
        txt: "Marta abriu o mesmo site de novo, e o celular nem precisou perguntar o número.",
        op: ["Cache", "DNSSEC"],
        ok: 0,
        d: [
          "caminho",
          [
            ["aluna", "Marta"],
            ["fone", "o mesmo site"],
          ],
        ],
        sim: "A resposta estava <b>guardada</b>.",
        nao: "O DNSSEC <b>confere</b> se é verdadeira. Quem acelera é o cache.",
      },
      {
        t: "Um endereço para cada um",
        jeito: "dhcp",
        txt: "O <b>DHCP</b> distribui IPs de um ponto só. Assim <b>evita conflito</b>: dois aparelhos com o mesmo número.",
        bt: "Como ele conversa?",
        d: [
          "caminho",
          [
            ["fone", "cheguei"],
            ["agenda", "DHCP"],
            ["=.12", "é o seu"],
          ],
        ],
      },
      {
        t: "Sem IP, não dá para ligar",
        jeito: "dhcpudp",
        txt: "Quem acabou de chegar <b>ainda não tem IP</b>. Por isso o DHCP usa <b>UDP</b> e pergunta a todos. Não usa TCP.",
        bt: "E se ele cair?",
        d: [
          "caminho",
          [
            ["voz", "alguém aí?"],
            ["agenda", "oferece"],
            ["certo", "aceita"],
          ],
        ],
      },
      {
        t: "Dois servidores, um plano",
        jeito: "failover",
        txt: "No <b>failover</b>, dois servidores DHCP, o principal e o parceiro, copiam os mesmos <b>escopos</b>, as faixas de IP. Um cai, o outro atende. Podem também dividir os pedidos: <b>balanceamento de carga</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["agenda", "servidor 1", "mesma lista", "atende"],
          ["agenda", "servidor 2", "mesma lista", "assume"],
        ],
      },
      {
        t: "Um celular novo entrou na rede",
        jeito: "dhcpudp",
        txt: "O celular do marido da Marta acabou de chegar ao Wi-Fi do hotel e ainda não tem endereço.",
        op: ["Pergunta por TCP", "Pergunta por UDP"],
        ok: 1,
        d: [
          "caminho",
          [
            ["fone", "o celular"],
            ["agenda", "o DHCP"],
          ],
        ],
        sim: "Sem endereço, não dá para abrir conexão. O <b>UDP</b> resolve.",
        nao: "O TCP precisa de <b>endereço nos dois lados</b> para o aperto de mão.",
      },
      {
        real: "dnshier",
        arte: liga(["nome", LI, "vira IP", VE], ["lista", AM, "distribuída", VE]),
        por: "<b>Hierárquico</b>, <b>distribuído</b> e troca nome por IP. É o DNS.",
      },
      {
        real: "dhcptcp",
        arte: liga(["DHCP", LI, "UDP", VE], ["TCP", AM, "não", CO]),
        por: "O DHCP usa <b>UDP</b>, porque o aparelho ainda não tem IP.",
      },
      {
        real: "dhcpconf",
        arte: liga(["um ponto", LI, "sem conflito", VE]),
        por: "Um ponto só distribui, então ninguém recebe <b>número repetido</b>.",
      },
    ],
    jeitos: {
      dns: [
        [
          {
            t: "É como os contatos do celular",
            txt: "Você toca em <b>Ana</b>. O telefone disca o <b>número</b>.",
            d: [
              "caminho",
              [
                ["ana", "o nome"],
                ["agenda", "contatos"],
                ["fone", "o número"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que você digitou?",
            txt: "Um <b>nome</b>.",
            bt: "O que a rede usa?",
            d: ["frases", ["<mark>padaria.com.br</mark>", "nome"]],
          },
          { t: "Um número", txt: "O DNS faz a <b>troca</b>.", d: ["frases", ["<mark>200.10.20.30</mark>", "IP"]] },
        ],
      ],
      arvore: [
        [
          {
            t: "É como pedir informação",
            txt: "“Não sei, mas pergunte <b>ali</b>.” De porta em porta, você chega.",
            d: [
              "caminho",
              [
                ["grupo", "portaria"],
                ["caio", "o andar"],
                ["ana", "é aqui!"],
              ],
            ],
          },
        ],
        [
          {
            t: "Leia de trás para a frente",
            txt: "padaria<b>.com.br</b>: primeiro .br, depois .com, depois padaria.",
            bt: "Alguém tem tudo?",
            d: ["frases", ["padaria.com<mark>.br</mark>", "começa aqui"]],
          },
          {
            t: "Não, é dividido",
            txt: "Cada servidor cuida do <b>seu pedaço</b>.",
            d: ["frases", ["Pergunte <mark>ao próximo</mark>"]],
          },
        ],
      ],
      consulta: [
        [
          {
            t: "É como a dúvida repetida",
            txt: "Quem já perguntou o preço <b>lembra</b>. Conferir se a etiqueta é <b>verdadeira</b> é outra tarefa.",
            d: [
              "compara",
              ["caio", "já sei o preço", "nem perguntou", "cache"],
              ["lupa", "a etiqueta é real?", "confere o selo", "DNSSEC"],
            ],
          },
        ],
        [
          {
            t: "Fala de velocidade?",
            txt: "<b>Cache</b>.",
            bt: "E de verdade?",
            d: ["frases", ["Respondeu <mark>de memória</mark>", "cache"]],
          },
          {
            t: "DNSSEC",
            txt: "Assinatura que prova <b>origem</b> e que nada mudou. Não esconde a consulta.",
            d: ["frases", ["Resposta <mark>assinada</mark>", "DNSSEC"]],
          },
        ],
      ],
      dhcp: [
        [
          {
            t: "É como a senha da fila",
            txt: "Uma pessoa entrega as senhas. <b>Nunca</b> saem duas iguais.",
            d: [
              "caminho",
              [
                ["beto", "chegou"],
                ["agenda", "a atendente"],
                ["=12", "sua senha"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem distribui?",
            txt: "Um <b>servidor só</b> controla a lista.",
            bt: "E se cada um escolhesse?",
            d: ["frases", ["Você é o <mark>.12</mark>, você é o <mark>.13</mark>"]],
          },
          {
            t: "Daria conflito",
            txt: "Dois com o mesmo IP: <b>os dois falham</b>.",
            d: ["frases", ["<s>.12 e .12</s>", "conflito"]],
          },
        ],
      ],
      dhcpudp: [
        [
          {
            t: "É como chegar à festa",
            txt: "Você ainda não tem crachá. Então <b>fala alto</b>: “quem cuida da lista?”",
            d: [
              "caminho",
              [
                ["beto", "sem crachá"],
                ["voz", "quem cuida?"],
                ["crach", "recebe"],
              ],
            ],
          },
        ],
        [
          {
            t: "Já tem IP?",
            txt: "Não. Então <b>não dá</b> para abrir TCP.",
            bt: "O que faz?",
            d: ["frases", ["Meu IP: <mark>nenhum</mark>"]],
          },
          {
            t: "Grita por UDP",
            txt: "Manda para <b>todos</b>, e o servidor responde.",
            d: ["frases", ["Alguém é <mark>o DHCP</mark>?"]],
          },
        ],
      ],
      failover: [
        [
          {
            t: "É como dois porteiros",
            txt: "Os dois têm a <b>mesma lista</b>. Um almoça, o outro atende.",
            d: [
              "compara",
              ["caio", "porteiro 1", "foi almoçar", "parou"],
              ["beto", "porteiro 2", "mesma lista", "continua"],
            ],
          },
        ],
        [
          {
            t: "Um caiu?",
            txt: "O outro <b>assume</b>.",
            bt: "E com os dois de pé?",
            d: ["frases", ["Servidor 1 <s>fora</s>, 2 <mark>atende</mark>"]],
          },
          {
            t: "Dividem",
            txt: "Metade dos pedidos para cada: <b>balanceamento de carga</b>.",
            d: ["frases", ["50% <mark>e</mark> 50%"]],
          },
        ],
      ],
    },
    reais: {
      dnshier: { jeito: "arvore", dicas: ["mapear"] },
      dhcptcp: { jeito: "dhcpudp", dicas: ["concessão"] },
      dhcpconf: { jeito: "dhcp" },
      dhcpfail: { jeito: "failover", dicas: ["redundância"] },
      dnsudp: { jeito: "consulta", dicas: ["datagramas"] },
      dnssecfub: { jeito: "consulta" },
    },
    porques: {
      dhcpfail: "Dois servidores com as <b>mesmas faixas</b>: um cobre o outro e dividem a carga.",
      dnsudp: "A consulta comum vai por <b>UDP</b>, sem conexão.",
      dnssecfub: "Guardar resultado é <b>cache</b>. O DNSSEC serve para <b>autenticar</b> a resposta.",
    },
  },

  {
    id: "correio",
    nome: "Mandar, buscar, controlar",
    depois: "nomes",
    chaves: ["Redes e nuvem|FTP, SFTP e SSH", "Redes e nuvem|SMTP, IMAP e POP3"],
    revisao: ["sshbnb", "imapapaga", "ftpweb"],
    fontes: [
      ["RFC 959, FTP", "https://www.rfc-editor.org/rfc/rfc959"],
      ["RFC 4251, SSH", "https://www.rfc-editor.org/rfc/rfc4251"],
      ["RFC 5321, SMTP", "https://www.rfc-editor.org/rfc/rfc5321"],
      ["RFC 9051, IMAP", "https://www.rfc-editor.org/rfc/rfc9051"],
      ["RFC 1939, POP3", "https://www.rfc-editor.org/rfc/rfc1939"],
    ],
    capa: [["env"], "aluna2", "betoFeliz"],
    passos: () => [
      {
        t: "Nina manda, Beto recebe",
        blocos: [
          "São os protocolos de <b>e-mail</b>, de <b>arquivo</b> e de <b>acesso remoto</b>.",
          "Decore quem faz o quê e a porta. A banca troca os dois.",
          "Porta é o número que diz a qual programa os dados vão.",
        ],
        bt: "Começar pelo e-mail",
      },
      {
        t: "SMTP envia",
        jeito: "smtp",
        txt: "O e-mail da Nina sai pelo <b>SMTP</b>, que só <b>envia</b> e repassa: porta <b>25</b> entre servidores e <b>587</b> para o programa de e-mail. Não lê a caixa.",
        bt: "E para ler?",
        d: [
          "caminho",
          [
            ["aluna", "Nina"],
            ["env", "SMTP"],
            ["servidor", "o servidor"],
          ],
        ],
      },
      {
        t: "Ler lá ou trazer para casa",
        jeito: "ler",
        txt: "No <b>IMAP</b>, porta 143, as mensagens <b>ficam no servidor</b> e aparecem em todos os aparelhos. O <b>POP3</b>, porta 110, <b>baixa</b> e, em geral, apaga de lá.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["grupo", "IMAP", "fica no servidor", "sincroniza"],
          ["pc", "POP3", "baixa para um lugar", "costuma apagar"],
        ],
      },
      {
        t: "Celular e computador iguais",
        jeito: "ler",
        txt: "Beto leu o aviso no celular, e a mensagem já aparece como lida no computador.",
        op: ["IMAP", "POP3"],
        ok: 0,
        d: [
          "caminho",
          [
            ["fone", "leu aqui"],
            ["pc", "lida aqui"],
          ],
        ],
        sim: "Os dois olham para o <b>mesmo servidor</b>.",
        nao: "O POP3 <b>traz para um aparelho</b>. O outro não ficaria sabendo.",
      },
      {
        t: "Dois canais no FTP",
        jeito: "ftp",
        txt: "O <b>FTP</b> transfere <b>arquivos</b>, usando TCP. A porta <b>21</b> cuida dos comandos, e a <b>20</b>, dos dados. Tudo vai <b>aberto</b>, até a senha.",
        bt: "E com segurança?",
        d: [
          "compara",
          ["=21", "controle", "comandos e senha", "conversa"],
          ["=20", "dados", "o arquivo passa", "carga"],
        ],
      },
      {
        t: "Controlar de longe",
        jeito: "ssh",
        txt: "O <b>SSH</b>, porta <b>22</b>, dá acesso remoto <b>criptografado</b>. Entra com senha ou <b>chave pública</b>. O <b>SFTP</b> transfere arquivos por dentro dele.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["caio", "Caio"],
            ["cad", "SSH"],
            ["servidor", "o servidor"],
          ],
        ],
      },
      {
        t: "Enviar a lista de moradores",
        jeito: "ssh",
        txt: "A lista de moradores tem dados pessoais e vai para o servidor.",
        op: ["FTP", "SFTP"],
        ok: 1,
        d: [
          "caminho",
          [
            ["doc", "a lista"],
            ["servidor", "o servidor"],
          ],
        ],
        sim: "Ele passa pelo <b>SSH</b>: arquivo e senha vão criptografados.",
        nao: "No FTP comum, <b>tudo vai aberto</b>, inclusive a senha.",
      },
      {
        real: "ftpportas",
        arte: liga(["20", LI, "dados", VE], ["21", AM, "controle", VE]),
        por: "FTP usa <b>TCP</b>: <b>20</b> para dados e <b>21</b> para controle.",
      },
      {
        real: "imapsinc",
        arte: liga(["IMAP", LI, "fica no servidor", VE]),
        por: "No IMAP, tudo <b>fica no servidor</b>, por isso sincroniza.",
      },
      {
        real: "smtp110",
        arte: liga(["SMTP", LI, "envia", VE], ["110", AM, "POP3", VE]),
        por: "SMTP <b>envia</b>. Mexer na caixa é com IMAP ou POP3, e a porta 110 é do <b>POP3</b>.",
      },
    ],
    jeitos: {
      smtp: [
        [
          {
            t: "É como a caixa vermelha do correio",
            txt: "Ali você só <b>põe</b> cartas. Para buscar as suas, é em outro lugar.",
            d: [
              "caminho",
              [
                ["ana", "escreve"],
                ["env", "põe na caixa"],
                ["carro", "segue"],
              ],
            ],
          },
        ],
        [
          {
            t: "Está saindo?",
            txt: "<b>SMTP</b>. S de <b>sair</b>.",
            bt: "E chegando?",
            d: ["frases", ["<mark>Enviar</mark>", "SMTP"]],
          },
          {
            t: "Aí é IMAP ou POP3",
            txt: "O SMTP não abre a sua <b>caixa de entrada</b>.",
            d: ["frases", ["<s>Ler</s> com SMTP"]],
          },
        ],
      ],
      ler: [
        [
          {
            t: "É como livro na biblioteca",
            txt: "Ler lá: o livro <b>fica</b> e todos veem. Levar para casa: só <b>você</b> tem.",
            d: [
              "compara",
              ["quadro", "ler lá", "fica para todos", "IMAP"],
              ["caderno", "levar", "só na sua casa", "POP3"],
            ],
          },
        ],
        [
          {
            t: "Usa mais de um aparelho?",
            txt: "<b>IMAP</b>: tudo igual em todos.",
            bt: "E num só, sem internet?",
            d: ["frases", ["Celular <mark>e</mark> computador", "IMAP"]],
          },
          {
            t: "POP3",
            txt: "Baixa e guarda no computador. Dá para configurar uma <b>cópia no servidor</b>.",
            d: ["frases", ["Baixou <mark>e saiu de lá</mark>", "POP3"]],
          },
        ],
      ],
      ftp: [
        [
          {
            t: "É como o balcão da carga",
            txt: "Num guichê você <b>combina</b>. No portão ao lado, <b>passa a caixa</b>.",
            d: ["compara", ["voz", "guichê", "combina", "porta 21"], ["env", "portão", "passa a carga", "porta 20"]],
          },
        ],
        [
          {
            t: "É ordem ou arquivo?",
            txt: "Ordem: <b>21</b>. Arquivo: <b>20</b>.",
            bt: "É seguro?",
            d: ["frases", ["Listar pasta", "<mark>21</mark>"]],
          },
          {
            t: "Vai aberto",
            txt: "Quem escuta a rede <b>vê a senha</b>.",
            d: ["frases", ["Senha: <s>padaria123</s>", "à vista"]],
          },
        ],
      ],
      ssh: [
        [
          {
            t: "É como o túnel",
            txt: "Você entra por um <b>túnel fechado</b> e mexe no servidor como se estivesse lá.",
            d: [
              "caminho",
              [
                ["caio", "aqui"],
                ["cad", "o túnel"],
                ["pc", "lá"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quer dar ordem de longe?",
            txt: "<b>SSH</b>, porta 22.",
            bt: "E mandar arquivo?",
            d: ["frases", ["Reinicie <mark>o servidor</mark>", "SSH"]],
          },
          {
            t: "SFTP",
            txt: "O mesmo túnel, levando <b>arquivos</b>. Não é o FTP com cadeado: é do SSH.",
            d: ["frases", ["<mark>S</mark>FTP", "por dentro do SSH"]],
          },
        ],
      ],
    },
    reais: {
      ftpportas: { jeito: "ftp" },
      imapsinc: { jeito: "ler" },
      smtp110: { jeito: "smtp" },
      sshbnb: { jeito: "ssh", dicas: ["mediante"] },
      imapapaga: { jeito: "ler" },
      ftpweb: { jeito: "ftp" },
    },
    porques: {
      sshbnb: "O SSH <b>criptografa</b> o tráfego entre os dois lados.",
      imapapaga: "Isso é o <b>POP3</b>. O IMAP deixa as mensagens no servidor.",
      ftpweb: "FTP é para <b>arquivos</b>. Página segura é <b>HTTPS</b>.",
    },
  },

  {
    id: "rotas",
    nome: "O melhor caminho",
    depois: "correio",
    chaves: ["Redes e nuvem|OSPF e BGP", "Redes e nuvem|Rede TOR"],
    revisao: ["ospfdijk", "bgppol", "deepdark"],
    fontes: [
      ["RFC 2328, OSPF", "https://www.rfc-editor.org/rfc/rfc2328"],
      ["RFC 4271, BGP", "https://www.rfc-editor.org/rfc/rfc4271"],
      ["Projeto Tor, perguntas sobre o Tor", "https://support.torproject.org/about/"],
    ],
    capa: [["roteador"], "caio", "aluna1"],
    passos: () => [
      {
        t: "O roteador precisa de um mapa",
        blocos: [
          "<b>OSPF</b> e <b>BGP</b> escolhem caminhos. O <b>Tor</b> esconde quem fez o caminho.",
          "A banca pergunta quem trabalha dentro e quem trabalha entre redes.",
          "Roteador é o aparelho que leva pacotes de uma rede a outra.",
        ],
        bt: "Olhar o mapa",
      },
      {
        t: "Dentro ou entre redes",
        jeito: "dentro",
        txt: "Um <b>AS</b>, sistema autônomo, é o conjunto de redes de um mesmo dono, como a operadora do Caio. O <b>OSPF</b> trabalha <b>dentro</b> dele (interior). O <b>BGP</b>, <b>entre</b> um AS e outro (exterior).",
        bt: "Como o OSPF escolhe?",
        d: [
          "compara",
          ["predio", "OSPF", "dentro de um AS", "interior"],
          ["grupo", "BGP", "de um AS a outro", "exterior"],
        ],
      },
      {
        t: "O mapa e o menor custo",
        jeito: "ospf",
        txt: "No <b>OSPF</b>, cada roteador anuncia o <b>estado dos enlaces</b>: suas ligações e o custo de cada uma. Todos montam o mapa e acham o <b>menor custo</b> por <b>Dijkstra</b>. Rede grande é dividida em <b>áreas</b>.",
        bt: "E o BGP?",
        d: [
          "caminho",
          [
            ["voz", "anuncia"],
            ["quadro", "monta o mapa"],
            ["certo", "menor custo"],
          ],
        ],
      },
      {
        t: "Rota nova dentro da operadora",
        jeito: "dentro",
        txt: "Um cabo caiu dentro da rede da operadora do Caio, e os roteadores dela refazem o caminho.",
        op: ["BGP", "OSPF"],
        ok: 1,
        d: [
          "caminho",
          [
            ["roteador", "um roteador"],
            ["=cabo", "caiu"],
            ["roteador", "outro"],
          ],
        ],
        sim: "É tudo <b>dentro</b> da mesma organização.",
        nao: "O BGP cuida do caminho <b>entre organizações</b>. Aqui ninguém saiu da rede.",
      },
      {
        t: "O BGP olha a lista de redes",
        jeito: "bgp",
        txt: "O <b>BGP</b> é de <b>vetor de caminho</b>: cada rota traz a lista de AS por onde passa. A escolha segue <b>políticas</b> de cada um, que <b>não são padronizadas</b>.",
        bt: "E quem quer se esconder?",
        d: [
          "caminho",
          [
            ["=AS 1", "operadora A"],
            ["=AS 7", "operadora B"],
            ["=AS 9", "destino"],
          ],
        ],
      },
      {
        t: "Três saltos, uma cebola",
        jeito: "tor",
        txt: "No <b>Tor</b>, a mensagem leva <b>camadas</b> de criptografia e passa por três <b>nós</b>, computadores de voluntários. A entrada sabe quem é você; a saída vê o destino. Nenhum sabe as duas coisas.",
        bt: "E o fim do caminho?",
        d: [
          "caminho",
          [
            ["=entrada", "sabe quem é"],
            ["=meio", "não sabe nada"],
            ["=saída", "vê o destino"],
          ],
        ],
      },
      {
        t: "O que o Tor não faz",
        jeito: "saida",
        txt: "Sem <b>HTTPS</b>, o nó de saída lê o que vai ao site. <b>Surface web</b> é o que o buscador mostra; <b>deep web</b>, o que ele não mostra. <b>Dark web</b> é a parte da deep web que pede programa como o Tor.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["agenda", "deep web", "seu e-mail, seu banco", "comum"],
          ["sombra", "dark web", "só com programa", "uma parte"],
        ],
      },
      {
        t: "O extrato da Vera no banco",
        jeito: "saida",
        txt: "O buscador não mostra o extrato da Vera, porque a página pede a senha dela.",
        op: ["Dark web", "Deep web"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna", "Vera"],
            ["doc", "o extrato"],
          ],
        ],
        sim: "Fica <b>fora dos buscadores</b>, e não há nada de ilegal nisso.",
        nao: "Dark web exige <b>programa próprio</b>. O banco abre em qualquer navegador.",
      },
      {
        real: "bgpexterno",
        arte: liga(["BGP", LI, "entre AS", VE], ["tipo", AM, "vetor de caminho", VE]),
        por: "É a definição: exterior, <b>entre AS</b>, com <b>vetor de caminho</b>.",
      },
      {
        real: "ospfestado",
        arte: liga(["OSPF", LI, "estado de enlace", VE]),
        por: "OSPF é de <b>estado de enlace</b>: cada roteador anuncia seus enlaces.",
      },
      {
        real: "t_tornos",
        arte: liga(["entrada", LI, "vê você", VE], ["saída", AM, "vê o destino", VE]),
        por: "Nenhum nó sabe tudo. A <b>entrada</b> vê você, a <b>saída</b> vê o destino.",
      },
    ],
    jeitos: {
      dentro: [
        [
          {
            t: "É como ruas e estradas",
            txt: "Dentro da cidade, a <b>prefeitura</b> cuida das ruas. Entre cidades, há <b>acordos</b>.",
            d: [
              "compara",
              ["carro", "rua da cidade", "um só dono", "OSPF"],
              ["carro", "entre cidades", "donos diferentes", "BGP"],
            ],
          },
        ],
        [
          {
            t: "Mudou de dono?",
            txt: "Se não mudou, é <b>dentro</b>: OSPF.",
            bt: "E se mudou?",
            d: ["frases", ["Só na <mark>minha empresa</mark>", "OSPF"]],
          },
          {
            t: "BGP",
            txt: "É ele que liga as redes da <b>internet</b>.",
            d: ["frases", ["Da operadora A <mark>para a B</mark>", "BGP"]],
          },
        ],
      ],
      ospf: [
        [
          {
            t: "É como o aplicativo de mapa",
            txt: "Todos avisam como está a <b>sua rua</b>. O mapa calcula o <b>mais rápido</b>.",
            d: [
              "caminho",
              [
                ["voz", "rua livre"],
                ["quadro", "mapa"],
                ["carro", "vai por ali"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que cada um anuncia?",
            txt: "O estado dos <b>próprios enlaces</b>, que são as ligações.",
            bt: "E depois?",
            d: ["frases", ["Meu cabo está <mark>de pé</mark>"]],
          },
          {
            t: "Soma os custos",
            txt: "<b>Dijkstra</b> acha a menor soma.",
            d: ["frases", ["10 + 5 = <mark>15</mark>, melhor que 20"]],
          },
        ],
      ],
      bgp: [
        [
          {
            t: "É como a excursão",
            txt: "O roteiro lista as <b>cidades</b>. E você evita uma por <b>acordo</b>, não por distância.",
            d: [
              "caminho",
              [
                ["=cidade A", "saída"],
                ["=cidade B", "parceira"],
                ["=cidade C", "chegada"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que a rota traz?",
            txt: "A <b>lista de AS</b> do caminho.",
            bt: "Vence a mais curta?",
            d: ["frases", ["Passa por <mark>7, 12 e 9</mark>"]],
          },
          {
            t: "Nem sempre",
            txt: "A <b>política</b> pesa: contrato, preço, confiança.",
            d: ["frases", ["Por ali <mark>não, é concorrente</mark>"]],
          },
        ],
      ],
      tor: [
        [
          {
            t: "É como a carta em três envelopes",
            txt: "Cada mensageiro abre <b>um</b> e vê só o próximo endereço.",
            d: [
              "caminho",
              [
                ["env", "abre o 1º"],
                ["env", "abre o 2º"],
                ["env", "abre o 3º"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem sabe de você?",
            txt: "Só o nó de <b>entrada</b>.",
            bt: "E aonde você vai?",
            d: ["frases", ["Vem da <mark>Ana</mark>", "entrada sabe"]],
          },
          {
            t: "Só o de saída",
            txt: "O do meio não sabe <b>nem um nem outro</b>.",
            d: ["frases", ["Vai para <mark>o jornal</mark>", "saída sabe"]],
          },
        ],
      ],
      saida: [
        [
          {
            t: "É como o prédio",
            txt: "O corredor é de todos. Seu <b>apartamento</b> não aparece na fachada. O <b>porão</b> pede outra chave.",
            d: [
              "lista",
              ["loja", "Fachada", "o buscador mostra"],
              ["cad", "Apartamento", "deep web, só com senha"],
              ["sombra", "Porão", "dark web, outro programa"],
            ],
          },
        ],
        [
          {
            t: "O buscador mostra?",
            txt: "Se não mostra, é <b>deep web</b>.",
            bt: "E a dark web?",
            d: ["frases", ["Meu <mark>e-mail</mark>", "deep web"]],
          },
          {
            t: "Uma parte pequena",
            txt: "Precisa do <b>Tor</b> ou parecido. Usar o Tor <b>não é crime</b>.",
            d: ["frases", ["Endereço <mark>.onion</mark>", "dark web"]],
          },
        ],
      ],
    },
    reais: {
      bgpexterno: { jeito: "bgp", dicas: ["alcançabilidade"] },
      ospfestado: { jeito: "ospf", dicas: ["hierárquica"] },
      t_tornos: { jeito: "tor" },
      ospfdijk: { jeito: "ospf" },
      bgppol: { jeito: "bgp" },
      deepdark: { jeito: "saida" },
    },
    porques: {
      ospfdijk: "O OSPF usa <b>Dijkstra</b> para achar o caminho de menor custo.",
      bgppol: "O difícil são as <b>políticas</b>: cada rede decide as suas.",
      deepdark: "<b>Não são sinônimas</b>. A deep web é quase toda comum: e-mail, banco, intranet.",
    },
  },

  {
    id: "nuvem",
    nome: "Pizza pronta ou só a cozinha",
    depois: "rotas",
    chaves: ["Redes e nuvem|Nuvem: modelos de serviço"],
    revisao: ["paastroca", "saasdados", "nuvemseg"],
    fontes: [
      ["NIST SP 800-145, definição de nuvem", "https://csrc.nist.gov/pubs/sp/800/145/final"],
      ["AWS, responsabilidade compartilhada", "https://aws.amazon.com/pt/compliance/shared-responsibility-model/"],
    ],
    capa: [["velho", "agenda", "servidor"], "caio"],
    passos: () => [
      {
        t: "Seu Zé não quer comprar servidor",
        blocos: [
          "<b>Nuvem</b> é alugar computador e programa pela internet. O modelo diz <b>quanto vem pronto</b>.",
          "A pergunta é sempre a mesma: quem cuida disso, você ou o provedor?",
          "Sistema operacional é o programa base, como Windows ou Linux.",
        ],
        bt: "Ver os três modelos",
      },
      {
        t: "Três níveis de pronto",
        jeito: "tres",
        txt: "Rafa mostra três níveis. <b>IaaS</b>: aluga máquina, rede e armazenamento. <b>PaaS</b>: o ambiente para rodar o seu código. <b>SaaS</b>: o programa pronto.",
        bt: "Quem cuida do quê?",
        d: [
          "lista",
          ["pc", "IaaS", "a máquina virtual"],
          ["quadro", "PaaS", "o lugar do seu código"],
          ["fone", "SaaS", "o programa pronto"],
        ],
      },
      {
        t: "IaaS: você instala",
        jeito: "iaas",
        txt: "O provedor entrega <b>infraestrutura virtual</b>: máquinas criadas por programa, rede e espaço. Você instala e cuida do <b>sistema operacional</b> e dos <b>programas</b>.",
        bt: "E no PaaS?",
        d: [
          "compara",
          ["predio", "provedor", "prédio, rede, máquinas", "base"],
          ["jovem", "Rafa", "sistema e programas", "em cima"],
        ],
      },
      {
        t: "PaaS: você só programa",
        jeito: "paas",
        txt: "O provedor cuida das máquinas, do sistema e do ambiente. <b>Você</b> cuida do <b>código</b> e dos dados. Falha no seu código é <b>sua</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["predio", "provedor", "servidor, rede, sistema", "embaixo"],
          ["pc", "Rafa", "código e dados", "em cima"],
        ],
      },
      {
        t: "A agenda tem uma falha",
        jeito: "paas",
        txt: "Rafa escreveu o código da agenda, que roda em PaaS, e há um erro nesse código. Quem corrige?",
        op: ["O Rafa", "O provedor"],
        ok: 0,
        d: [
          "caminho",
          [
            ["jovem", "escreveu"],
            ["agenda", "a agenda"],
            ["predio", "o provedor"],
          ],
        ],
        sim: "O <b>código é do cliente</b>, então a correção também.",
        nao: "O provedor cuida do <b>ambiente</b>. O que você escreveu é responsabilidade sua.",
      },
      {
        t: "SaaS: você só usa",
        jeito: "saas",
        txt: "O provedor cuida de quase tudo. Você <b>não acessa o servidor</b>. Mas cuida dos <b>seus dados</b> e de <b>quem pode entrar</b>.",
        bt: "E a segurança?",
        d: [
          "compara",
          ["predio", "provedor", "servidor e programa", "mantém"],
          ["crach", "cliente", "contas, permissões, dados", "decide"],
        ],
      },
      {
        t: "A segurança é dos dois",
        jeito: "junto",
        txt: "<b>Responsabilidade compartilhada</b>: o provedor protege <b>a nuvem</b>, você protege <b>o que põe nela</b>. Nunca é tudo dele.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["cad", "provedor", "prédio e máquinas", "a nuvem"],
          ["chave", "você", "senha, acesso, dado", "na nuvem"],
        ],
      },
      {
        t: "Um ex-ajudante ainda entra",
        jeito: "saas",
        txt: "O e-mail da barbearia é SaaS. A conta do ajudante que saiu não foi desligada.",
        op: ["Falha do provedor", "Falha da barbearia"],
        ok: 1,
        d: [
          "caminho",
          [
            ["caio", "saiu"],
            ["env", "o e-mail"],
          ],
        ],
        sim: "<b>Contas e permissões</b> são sempre do cliente.",
        nao: "O provedor não sabe <b>quem saiu</b>. Desligar a conta é tarefa da barbearia.",
      },
      {
        real: "iaassis",
        arte: liga(["provedor", LI, "máquina", VE], ["cliente", AM, "sistema e apps", VE]),
        por: "IaaS entrega <b>infraestrutura</b>. Sistema e aplicações são do <b>cliente</b>.",
      },
      {
        real: "saasadm",
        arte: liga(["SaaS", LI, "usa pronto", VE], ["servidor", AM, "sem acesso", CO]),
        por: "No SaaS, você <b>usa</b> o programa. Não mexe no servidor.",
      },
      {
        real: "paascod",
        arte: liga(["sistema", LI, "provedor", VE], ["código", AM, "cliente", VE]),
        por: "O sistema é do provedor, mas o <b>código é do cliente</b>.",
      },
    ],
    jeitos: {
      tres: [
        [
          {
            t: "É como comer pizza",
            txt: "Alugar a <b>cozinha</b>, levar a massa a um <b>forno pronto</b> ou ir à <b>pizzaria</b>.",
            d: [
              "lista",
              ["loja", "Alugar a cozinha", "IaaS"],
              ["extintor", "Usar o forno pronto", "PaaS"],
              ["bolo", "Comer na pizzaria", "SaaS"],
            ],
          },
        ],
        [
          {
            t: "Você só usa?",
            txt: "<b>SaaS</b>: e-mail, planilha na internet.",
            bt: "Você programa?",
            d: ["frases", ["<mark>E-mail</mark> no navegador", "SaaS"]],
          },
          {
            t: "Só o código?",
            txt: "<b>PaaS</b>.",
            bt: "E se instala até o sistema?",
            d: ["frases", ["Envio meu <mark>código</mark> e roda", "PaaS"]],
          },
          {
            t: "IaaS",
            txt: "Você recebe uma máquina <b>quase vazia</b>.",
            d: ["frases", ["Instalei <mark>o Linux</mark>", "IaaS"]],
          },
        ],
      ],
      iaas: [
        [
          {
            t: "É como alugar a sala vazia",
            txt: "Tem parede, luz e água. Os <b>móveis</b> são seus.",
            d: [
              "caminho",
              [
                ["loja", "sala vazia"],
                ["quadro", "seus móveis"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem atualiza o Windows?",
            txt: "No IaaS, <b>você</b>.",
            bt: "E o que é dele?",
            d: ["frases", ["Atualizar o <mark>sistema</mark>", "você"]],
          },
          {
            t: "O que é físico",
            txt: "Prédio, energia, máquina, rede.",
            d: ["frases", ["Trocar o <mark>disco queimado</mark>", "provedor"]],
          },
        ],
      ],
      paas: [
        [
          {
            t: "É como o forno alugado",
            txt: "O forno funciona. Se a <b>sua receita</b> está errada, a culpa não é do forno.",
            d: [
              "compara",
              ["extintor", "o forno", "sempre ligado", "provedor"],
              ["bolo", "a receita", "quem escreveu?", "você"],
            ],
          },
        ],
        [
          {
            t: "Você escreveu?",
            txt: "Então é <b>seu</b>.",
            bt: "E o resto?",
            d: ["frases", ["O <mark>código</mark> tem falha", "você"]],
          },
          {
            t: "É do provedor",
            txt: "Servidor, rede, <b>hipervisor</b>, sistema, ambiente.",
            d: ["frases", ["Atualizar o <mark>servidor</mark>", "provedor"]],
          },
        ],
      ],
      saas: [
        [
          {
            t: "É como o hotel",
            txt: "Você não conserta o chuveiro. Mas <b>quem recebe a chave</b> do quarto é decisão sua.",
            d: [
              "compara",
              ["loja", "o hotel", "limpa e conserta", "provedor"],
              ["chave", "a chave", "para quem dou?", "você"],
            ],
          },
        ],
        [
          {
            t: "É o programa?",
            txt: "O <b>provedor</b> mantém e atualiza.",
            bt: "E as pessoas?",
            d: ["frases", ["Nova versão <mark>do e-mail</mark>", "provedor"]],
          },
          {
            t: "Contas e dados",
            txt: "São <b>seus</b>, sempre.",
            d: ["frases", ["Tirar <mark>o ex-funcionário</mark>", "você"]],
          },
        ],
      ],
      junto: [
        [
          {
            t: "É como o cofre do banco",
            txt: "O banco guarda o <b>prédio</b>. Você guarda a <b>sua chave</b>.",
            d: [
              "compara",
              ["escudo", "o banco", "protege o prédio", "dele"],
              ["chave", "você", "não perde a chave", "seu"],
            ],
          },
        ],
        [
          {
            t: "Quem deixou aberto?",
            txt: "Muita falha vem de <b>configuração do cliente</b>.",
            bt: "Então?",
            d: ["frases", ["Pasta <mark>pública</mark> sem querer"]],
          },
          {
            t: "Os dois cuidam",
            txt: "Quanto mais pronto o serviço, <b>menos</b> sobra para você. Mas nunca zero.",
            d: ["frases", ["IaaS: muito. SaaS: <mark>pouco</mark>"]],
          },
        ],
      ],
    },
    reais: {
      iaassis: { jeito: "iaas" },
      saasadm: { jeito: "saas", dicas: ["bibliotecas"] },
      paascod: { jeito: "paas" },
      paastroca: { jeito: "paas", dicas: ["subjacente", "hipervisor"] },
      saasdados: { jeito: "saas" },
      nuvemseg: { jeito: "junto" },
    },
    porques: {
      paastroca: "Servidor, rede e hipervisor são do <b>provedor</b>. O item inverteu.",
      saasdados: "Classificar dados e gerir contas continua com o <b>cliente</b>, mesmo no SaaS.",
      nuvemseg: "A responsabilidade é <b>compartilhada</b>. Não passa toda ao provedor.",
    },
  },

  {
    id: "nuvem2",
    nome: "De quem é a nuvem?",
    depois: "nuvem",
    chaves: [
      "Redes e nuvem|Nuvem: modelos de implantação",
      "Redes e nuvem|Nuvem: infraestrutura, armazenamento e serviços",
    ],
    revisao: ["privada", "elastico", "blocos"],
    fontes: [
      ["NIST SP 800-145, definição de nuvem", "https://csrc.nist.gov/pubs/sp/800/145/final"],
      [
        "AWS, blocos, arquivos e objetos",
        "https://aws.amazon.com/pt/compare/the-difference-between-block-file-object-storage/",
      ],
    ],
    capa: [["hospital", "servidor"], "aluna2"],
    passos: () => [
      {
        t: "Alugar com todos ou ter só sua?",
        blocos: [
          "Antes foi <b>o que</b> se aluga. Agora é <b>quem divide</b> a nuvem e <b>como</b> ela guarda e cresce.",
          "Quatro tipos de nuvem e três de armazenamento. A banca troca as definições.",
          "Provedor é a empresa que oferece a nuvem.",
        ],
        bt: "Ver os tipos",
      },
      {
        t: "De todos ou de um só",
        jeito: "dono",
        txt: "Nuvem <b>pública</b>: de um provedor, aberta ao público em geral, com vários clientes. Nuvem <b>privada</b>: de <b>uma só</b> organização, na sede dela ou em prédio de terceiros.",
        bt: "E se misturar?",
        d: [
          "compara",
          ["grupo", "pública", "vários clientes", "dividida"],
          ["hospital", "privada", "uma organização", "exclusiva"],
        ],
      },
      {
        t: "Do grupo ou misturada",
        jeito: "mista",
        txt: "<b>Comunitária</b>: de organizações com <b>interesses em comum</b>. <b>Híbrida</b>: junta <b>duas ou mais</b> nuvens diferentes, que trabalham ligadas.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["grupo", "comunitária", "mesmo interesse", "um grupo"],
          ["=2 em 1", "híbrida", "privada + pública", "ligadas"],
        ],
      },
      {
        t: "Dados em casa, picos fora",
        jeito: "mista",
        txt: "O hospital guarda prontuários na nuvem própria e usa outra, pública, quando o movimento cresce.",
        op: ["Híbrida", "Comunitária"],
        ok: 0,
        d: [
          "caminho",
          [
            ["cad", "os prontuários"],
            ["tela", "os picos"],
          ],
        ],
        sim: "São <b>duas nuvens ligadas</b>: uma privada e uma pública.",
        nao: "Comunitária seria de <b>vários hospitais</b> juntos. Aqui é um só, com duas nuvens.",
      },
      {
        t: "Cresce e encolhe",
        jeito: "elastico",
        txt: "<b>Elasticidade</b>: os recursos aumentam no pico e <b>diminuem depois</b>. Esse aumento é o <b>escalonamento</b>: <b>horizontal</b> é pôr mais máquinas; <b>vertical</b> é reforçar a mesma.",
        bt: "E onde guardar?",
        d: [
          "compara",
          ["grupo", "horizontal", "mais máquinas", "lado a lado"],
          ["pc", "vertical", "a mesma, mais forte", "para cima"],
        ],
      },
      {
        t: "Bloco, arquivo ou objeto",
        jeito: "guarda",
        txt: "<b>Blocos:</b> como um disco. <b>Arquivos:</b> pastas divididas na rede, por NFS ou SMB. <b>Objetos:</b> o dado, os <b>metadados</b> (informações sobre ele) e um <b>identificador único</b>. Pede-se por <b>requisição</b>, pela rede.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["banco", "Blocos", "disco da máquina virtual"],
          ["caderno", "Arquivos", "pastas, por NFS ou SMB"],
          ["crach", "Objetos", "dado, etiqueta e código"],
        ],
      },
      {
        t: "Milhares de raios X",
        jeito: "guarda",
        txt: "Cada raio X será guardado com etiqueta e um código, e pedido pela internet.",
        op: ["Blocos", "Objetos"],
        ok: 1,
        d: [
          "caminho",
          [
            ["=raio X", "as imagens"],
            ["tela", "o sistema"],
          ],
        ],
        sim: "Dado, <b>metadados e identificador</b>: é armazenamento de objetos.",
        nao: "Bloco é como um <b>disco</b> ligado à máquina. Não tem etiqueta por imagem.",
      },
      {
        real: "hibrida",
        arte: liga(["privada + pública", LI, "híbrida", VE]),
        por: "Privada e pública <b>integradas</b>: nuvem <b>híbrida</b>.",
      },
      {
        real: "comunit",
        arte: liga(["para o público", LI, "pública", VE], ["grupo comum", AM, "comunitária", VE]),
        por: "O item descreveu a nuvem <b>pública</b>. Comunitária é de um <b>grupo com interesse comum</b>.",
      },
      {
        real: "objetos",
        arte: liga(["dado com código", LI, "objeto", VE]),
        por: "Metadados, identificador e acesso por <b>requisições</b>: são <b>objetos</b>.",
      },
    ],
    jeitos: {
      dono: [
        [
          {
            t: "É como a piscina",
            txt: "A do <b>clube</b> é de todos os sócios. A de <b>casa</b> é só sua, mesmo que outra pessoa cuide.",
            d: ["compara", ["grupo", "do clube", "divide", "pública"], ["ana", "de casa", "só sua", "privada"]],
          },
        ],
        [
          {
            t: "Quantos clientes usam?",
            txt: "Vários: <b>pública</b>.",
            bt: "E um só?",
            d: ["frases", ["<mark>Qualquer um</mark> contrata", "pública"]],
          },
          {
            t: "Privada",
            txt: "Pode até ficar no prédio <b>de outra empresa</b>.",
            d: ["frases", ["Só <mark>o tribunal</mark> usa", "privada"]],
          },
        ],
      ],
      mista: [
        [
          {
            t: "É como a horta do prédio",
            txt: "A horta é dos <b>vizinhos</b>: comunitária. Horta em casa <b>mais</b> feira: híbrida.",
            d: [
              "compara",
              ["grupo", "horta do prédio", "só os vizinhos", "comunitária"],
              ["loja", "horta e feira", "usa as duas", "híbrida"],
            ],
          },
        ],
        [
          {
            t: "São duas nuvens?",
            txt: "Ligadas entre si: <b>híbrida</b>.",
            bt: "E se é uma, de um grupo?",
            d: ["frases", ["Privada <mark>+</mark> pública", "híbrida"]],
          },
          {
            t: "Comunitária",
            txt: "O grupo tem a <b>mesma regra ou missão</b>.",
            d: ["frases", ["Só <mark>universidades</mark>", "comunitária"]],
          },
        ],
      ],
      elastico: [
        [
          {
            t: "É como o caixa no Natal",
            txt: "Abre <b>mais caixas</b> em dezembro e <b>fecha</b> em janeiro.",
            d: ["muda", ["loja", "Dezembro", "dez caixas"], ["loja", "Janeiro", "dois caixas"]],
          },
        ],
        [
          {
            t: "Só cresce?",
            txt: "Para ser elástico, também <b>encolhe</b>.",
            bt: "De que lado?",
            d: ["frases", ["Pico: 10. Depois: <mark>2</mark>"]],
          },
          {
            t: "Para o lado ou para cima",
            txt: "Mais máquinas: <b>horizontal</b>. Máquina maior: <b>vertical</b>.",
            d: ["frases", ["<mark>Mais uma</mark> máquina", "horizontal"]],
          },
        ],
      ],
      guarda: [
        [
          {
            t: "É como guardar coisas",
            txt: "Terreno vazio, armário com pastas, guarda-volumes com <b>etiqueta</b>.",
            d: [
              "lista",
              ["=terreno", "Terreno", "blocos: você organiza"],
              ["caderno", "Armário", "arquivos em pastas"],
              ["crach", "Guarda-volumes", "objeto com número"],
            ],
          },
        ],
        [
          {
            t: "Parece um disco?",
            txt: "<b>Blocos</b>: para máquina virtual e banco de dados.",
            bt: "Tem pasta dividida?",
            d: ["frases", ["Disco <mark>C:</mark>", "blocos"]],
          },
          {
            t: "Arquivos",
            txt: "A equipe abre a mesma <b>pasta de rede</b>.",
            bt: "E com código e etiqueta?",
            d: ["frases", ["Pasta <mark>Receitas</mark> na rede", "arquivos"]],
          },
          {
            t: "Objetos",
            txt: "Pedido por <b>endereço na internet</b>.",
            d: ["frases", ["foto<mark>?id=8f3a</mark>", "objeto"]],
          },
        ],
      ],
    },
    reais: {
      hibrida: { jeito: "mista", dicas: ["portabilidade"] },
      comunit: { jeito: "mista" },
      objetos: { jeito: "guarda" },
      privada: { jeito: "dono" },
      elastico: { jeito: "elastico", dicas: ["instâncias"] },
      blocos: { jeito: "guarda" },
    },
    porques: {
      privada: "O que define é ser de <b>uma só organização</b>, não o lugar.",
      elastico: "Criar mais máquinas e depois <b>remover</b>: elasticidade <b>horizontal</b>.",
      blocos: "NFS e SMB são do armazenamento de <b>arquivos</b>. Bloco funciona como um disco.",
    },
  },
];
