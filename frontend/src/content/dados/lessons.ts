import { AM, CO, LI, M, S, VE, cx, liga } from "../drawings/board";
import { D12880, D12975, D12976, ECADIG, LGPD, MARCO } from "../sources";
import type { Lesson } from "../types";

/* Aulas de Proteção de dados e ambiente digital. O formato está explicado em ../aulas.js */
export const lessons: Lesson[] = [
  {
    id: "dado",
    nome: "O que é dado pessoal",
    capa: [["doc"], "aluna1", "caio"],
    chaves: [
      "Privacidade e proteção de dados como direito fundamental",
      "LGPD: conceitos e quando se aplica",
      "Dados pessoais, sensíveis, anonimizados e pseudonimização",
    ].map(x => "Proteção de dados e ambiente digital|" + x),
    revisao: ["reversivel", "remocao", "origem"],
    fontes: [
      ["LGPD, artigos 1º, 4º, 5º, 12 e 13 (texto atualizado, Câmara)", LGPD],
      [
        "Emenda Constitucional 115/2022 (Câmara)",
        "https://www2.camara.leg.br/legin/fed/emecon/2022/emendaconstitucional-115-10-fevereiro-2022-792285-publicacaooriginal-164624-pl.html",
      ],
    ],
    passos: () => [
      {
        t: "O que é proteção de dados?",
        blocos: [
          "São regras para quem usa informações de pessoas.",
          "Para que ninguém use a sua informação de qualquer jeito, nem contra você.",
          "Nada. LGPD é a Lei Geral de Proteção de Dados, a Lei 13.709 de 2018.",
        ],
        bt: "De onde vem isso?",
      },
      {
        t: "Primeiro o direito, depois as regras",
        jeito: "direito",
        txt: "Bia não está sozinha: desde 2022, a proteção de dados pessoais está na Constituição como <b>direito fundamental</b>, inclusive nos meios digitais.",
        bt: "E o que é dado pessoal?",
        d: [
          "caminho",
          [
            ["escudo", "o direito: Constituição"],
            ["doc", "as regras: LGPD"],
          ],
          "protege a Bia",
        ],
      },
      {
        t: "Dado pessoal aponta para alguém",
        jeito: "pessoal",
        txt: "<b>Dado pessoal</b> é informação sobre uma pessoa, como o nome e o CPF de Bia. Se já diz quem é, ela está <b>identificada</b>. Se dá para descobrir juntando pistas, é <b>identificável</b>. Gente é pessoa <b>natural</b>; empresa, <b>jurídica</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=Bia Lima", "O nome", "identificada: já é ela"],
          ["=CPF", "O número", "só dela: também aponta"],
          ["=rua 7", "Uma pista", "identificável: junte com outra"],
        ],
      },
      {
        t: "A venda do mercado é dado pessoal?",
        jeito: "pessoal",
        txt: "Na planilha da corrida, Caio anotou quanto o Mercado Sol, a empresa que patrocina, vendeu no mês.",
        op: ["Sim", "Não"],
        ok: 1,
        sim: "O número fala do <b>Mercado Sol</b>, uma empresa. A LGPD protege a pessoa natural.",
        nao: "A anotação fala do mercado, que é pessoa <b>jurídica</b>. Dado pessoal é sobre gente, como a Bia.",
        d: [
          "caminho",
          [
            ["loja", "Mercado Sol, a empresa"],
            ["=R$ 80 mil", "vendeu no mês"],
          ],
        ],
      },
      {
        t: "O dado sensível pede mais cuidado",
        jeito: "sensivel",
        txt: "A ficha de Bia pede muita coisa. Alguns dados podem fazer alguém ser tratado mal (discriminação): são os <b>sensíveis</b>. A lei traz uma <b>lista</b> fechada: se está nela, é sensível.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["grupo", "Origem", "racial ou étnica"],
          ["=crença", "Religião e opinião", "opinião política entra"],
          ["=filiação", "Sindicato ou grupo", "religioso, filosófico, político"],
          ["coracao", "Saúde e vida sexual", "uma doença, por exemplo"],
          ["digital", "Corpo", "genético ou biométrico"],
        ],
      },
      {
        t: "Qual dado da Bia é sensível?",
        jeito: "sensivel",
        txt: "Na ficha da corrida, Caio pediu CPF, exame de sangue e salário. Procure o que está na lista da lei.",
        op: ["CPF", "Exame de sangue", "Salário"],
        ok: 1,
        sim: "O exame fala da <b>saúde</b> da Bia, e saúde está na lista. CPF e salário ficam de fora.",
        nao: "CPF e salário são pessoais, mas ficam fora da lista. O exame fala da <b>saúde</b> dela: é sensível.",
        d: [
          "caminho",
          [
            ["aluna", "Bia"],
            ["doc", "ficha da corrida"],
          ],
        ],
      },
      {
        t: "Tirar o nome basta?",
        jeito: "anon",
        txt: "Há dois jeitos de tirar o nome. <b>Anonimizar</b>: não há como voltar, e deixa de ser dado pessoal. <b>Pseudonimizar</b> (pseudo é “falso”): vira código, e uma lista à parte leva de volta. Se der para desfazer o primeiro com esforço razoável, é pessoal.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=sem nome", "anonimizado", "ninguém consegue voltar", "não é pessoal"],
          ["=código", "pseudonimizado", "uma lista leva de volta", "ainda é pessoal"],
        ],
      },
      {
        t: "Que nome tem o que Caio fez?",
        jeito: "anon",
        txt: "Caio mandou os exames ao médico com códigos no lugar dos nomes. A lista de quem é quem ficou trancada, à parte.",
        op: ["Anonimização", "Pseudonimização"],
        ok: 1,
        sim: "A lista existe, guardada à parte. Com ela, dá para saber que C-31 é a Bia.",
        nao: "Ainda há uma <b>lista guardada</b> que leva de volta à Bia. Se há caminho de volta, é pseudonimização.",
        d: [
          "caminho",
          [
            ["=C-31", "o médico vê"],
            ["caderno", "a lista de Caio"],
            ["aluna", "Bia"],
          ],
        ],
      },
      {
        t: "Quando a LGPD não vale",
        jeito: "fora",
        txt: "Dani salvou o número de Bia só para marcar treino: uso <b>particular</b>, fora da LGPD. A corrida cobra inscrição: a lei vale. Também ficam fora <b>jornalismo</b>, <b>arte</b> e <b>segurança pública</b>. Pesquisa acadêmica segue parte da lei.",
        bt: "Questões da prova",
      },
      {
        real: "cpf",
        arte: liga(["CPF", AM, "só pessoal", VE]),
        por: "CPF é dado pessoal, mas não está na lista dos <b>sensíveis</b>.",
      },
      {
        real: "pessoal",
        arte: S(
          70,
          cx(4, 8, 132, 46, "identificada", AM) + M(150, 36, "ou") + cx(164, 8, 132, 46, "identificável", LI),
        ),
        por: "É o texto do artigo 5º da LGPD, quase palavra por palavra.",
      },
      {
        real: "pseudo",
        arte: liga(["sem volta", VE, "anonimização", AM], ["lista guardada", CO, "pseudo", LI]),
        por: "“Informação adicional mantida separadamente” é a lista guardada. Isso é <b>pseudonimização</b>. A questão trocou o nome.",
      },
    ],
    jeitos: {
      direito: [
        [
          {
            t: "É como a lei do silêncio",
            txt: "Primeiro, alguém reconhece: todo morador tem <b>direito</b> ao sossego. Depois vem a <b>regra</b>: sem barulho à noite.",
            d: [
              "compara",
              ["escudo", "o direito", "ter sossego", "Constituição"],
              ["doc", "a regra", "sem barulho à noite", "LGPD"],
            ],
          },
        ],
        [
          {
            t: "A LGPD veio antes",
            txt: "Desde <b>2018</b>, existe a lei com as regras para usar dados de pessoas.",
            bt: "E a Constituição?",
            d: [
              "caminho",
              [
                ["=2018", "o ano"],
                ["doc", "nasce a LGPD"],
              ],
            ],
          },
          {
            t: "Depois, subiu de lugar",
            txt: "Em <b>2022</b>, a proteção de dados entrou na Constituição, a lei mais importante do país. Virou <b>direito fundamental</b>.",
            d: [
              "caminho",
              [
                ["=2022", "o ano"],
                ["escudo", "vira direito na Constituição"],
              ],
            ],
          },
        ],
      ],
      pessoal: [
        [
          {
            t: "É como seguir pistas",
            txt: "Uma pista sozinha pode servir para muita gente. <b>Juntas</b>, elas chegam a uma pessoa só.",
            d: [
              "lista",
              ["=Ana Souza", "O nome dela", "já é ela: identificada"],
              ["=padeira", "Uma pista", "pode ser muita gente"],
              ["=2 pistas", "Padeira da rua 7", "chega nela: identificável"],
            ],
          },
        ],
        [
          {
            t: "Fala de gente?",
            txt: "A lei protege a <b>pessoa natural</b>. O faturamento da padaria fala da empresa, então fica fora.",
            bt: "E se não tiver nome?",
            d: [
              "compara",
              ["ana+ok", "pessoa natural", "gente como você", "é com a LGPD"],
              ["loja+x", "pessoa jurídica", "uma empresa", "fica de fora"],
            ],
          },
          {
            t: "Dá para chegar nela?",
            txt: "Não precisa ter o nome. Se <b>dá para descobrir</b> quem é, já é dado pessoal.",
            d: [
              "lista",
              ["=CPF", "Direto", "esse número é só dela"],
              ["=rua 7", "Juntando pistas", "com mais uma, chega nela"],
            ],
          },
        ],
      ],
      sensivel: [
        [
          {
            t: "É como contar um segredo",
            txt: "Se souberem o seu endereço, sabem onde você mora. Se souberem a sua doença, podem <b>tratar você mal</b> por isso.",
            d: [
              "compara",
              ["env", "o endereço", "é dado pessoal", "comum"],
              ["coracao", "a doença", "também é pessoal", "sensível"],
            ],
          },
        ],
        [
          {
            t: "Procure na lista",
            txt: "A lei traz uma <b>lista</b>. Está nela? É sensível.",
            bt: "E o que fica fora?",
            d: [
              "lista",
              ["grupo", "Origem", "racial ou étnica"],
              ["=crença", "Religião e opinião", "opinião política entra aqui"],
              ["=filiação", "Sindicato ou grupo", "religioso, filosófico, político"],
              ["coracao", "Saúde e vida sexual", "um exame, por exemplo"],
              ["digital", "Corpo", "genético ou biométrico"],
            ],
          },
          {
            t: "Parece, mas não está",
            txt: "São dados pessoais, e a lei protege. Só não são <b>sensíveis</b>.",
            d: [
              "lista",
              ["=CPF+x", "CPF", "não está na lista"],
              ["=salário+x", "Salário", "não está na lista"],
              ["=rua 7+x", "Endereço", "não está na lista"],
            ],
          },
        ],
      ],
      anon: [
        [
          {
            t: "É como a etiqueta do pote",
            txt: "Ana pode <b>jogar fora</b> a etiqueta com o nome do cliente. Ou pode trocar por um número e <b>guardar a lista</b>.",
            d: [
              "compara",
              ["=sem nome", "jogou fora", "ninguém sabe quem é", "anonimizado"],
              ["=nº 31", "tem lista", "a lista diz quem é", "pseudonimizado"],
            ],
          },
        ],
        [
          {
            t: "Troque o nome por um número",
            txt: "Quem olha vê só o <b>31</b>. Mas espere: dá para voltar?",
            bt: "Ver se dá",
            d: ["muda", ["betoFeliz", "Beto", "comprou 3 pães"], ["=31", "Cliente 31", "comprou 3 pães"]],
          },
          {
            t: "Com a lista, dá para voltar",
            txt: "A lista fica guardada à parte e leva ao Beto. É <b>pseudonimização</b>, e ainda é dado pessoal.",
            bt: "E se não der?",
            d: [
              "caminho",
              [
                ["=31", "o número"],
                ["caderno", "a lista"],
                ["betoFeliz", "é o Beto"],
              ],
              "tem volta",
            ],
          },
          {
            t: "Sem caminho de volta",
            txt: "Se ninguém consegue voltar com esforço razoável, é <b>anonimização</b>. Aí, deixa de ser dado pessoal.",
            d: [
              "caminho",
              [
                ["=31", "o número"],
                ["sombra+x", "não se sabe quem"],
              ],
              "não tem volta",
            ],
          },
        ],
      ],
      fora: [
        [
          {
            t: "É como a fiscalização da cozinha",
            txt: "O fiscal visita a padaria, que vende. Ele não vai à sua casa ver o bolo que você fez <b>para a família</b>.",
            d: [
              "compara",
              ["loja", "a padaria", "guarda dados para vender", "a LGPD vale"],
              ["bolo", "a sua casa", "agenda só para você", "a LGPD não vale"],
            ],
          },
        ],
        [
          {
            t: "É só para você?",
            txt: "Uso <b>particular</b> e sem ganhar dinheiro com isso fica fora da LGPD.",
            bt: "O que mais fica fora?",
            d: [
              "lista",
              ["agenda", "A sua agenda", "particular: fica fora"],
              ["loja", "A lista da loja", "é negócio: a LGPD vale"],
            ],
          },
          {
            t: "É notícia ou arte?",
            txt: "Se for <b>só para esse fim</b>, também fica fora.",
            bt: "E o último?",
            d: ["lista", ["doc", "Uma reportagem", "fim jornalístico"], ["quadro", "Uma obra", "fim artístico"]],
          },
          {
            t: "É para proteger o país?",
            txt: "Segurança pública, defesa e investigação de crimes ficam fora. A LGPD diz que isso deve ter <b>lei própria</b>.",
            d: [
              "lista",
              ["escudo", "Segurança e defesa", "pública e nacional"],
              ["lupa", "Investigação", "de crimes"],
            ],
          },
        ],
      ],
    },
    reais: {
      cpf: { jeito: "sensivel" },
      pessoal: { jeito: "pessoal" },
      pseudo: { jeito: "anon", dicas: ["tratamento", "controlador"] },
      reversivel: { jeito: "anon", dicas: ["reversível"] },
      remocao: { jeito: "anon", dicas: ["desidentificação", "titular"] },
      origem: { jeito: "sensivel", dicas: ["titular"] },
    },
    porques: {
      reversivel:
        "Se o processo pode ser <b>desfeito</b> com esforço razoável, o dado volta a ser pessoal (artigo 12).",
      remocao:
        "Na pseudonimização ainda <b>dá para voltar</b>, com a informação guardada à parte. Sem volta é a anonimização.",
      origem: "Origem racial ou étnica é a primeira da lista de dados <b>sensíveis</b>.",
    },
  },

  {
    id: "principios",
    nome: "Princípios da LGPD",
    capa: [["escola", "=10 regras"], "aluna1", "caio"],
    depois: "dado",
    chaves: ["Proteção de dados e ambiente digital|LGPD: princípios"],
    revisao: ["livre", "final2", "adeq"],
    fontes: [["LGPD, artigo 6º (texto atualizado, Câmara)", LGPD]],
    passos: () => [
      {
        t: "O que é um princípio?",
        blocos: [
          "É uma regra geral que vale para todo uso de dados.",
          "Para decidir o que é certo mesmo quando a lei não cita o caso.",
          "Tratamento é tudo o que se faz com o dado: coletar, guardar, usar, enviar, apagar.",
        ],
        bt: "Ver os dez",
      },
      {
        t: "Antes de pedir: três perguntas",
        jeito: "pedir",
        txt: "Na matrícula, a escola pede o e-mail de Lúcia para mandar o boletim.<br><b>Pulo do gato:</b> viu “<b>mínimo</b>”? É necessidade. Viu “<b>compatível</b>”? É adequação.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["env", "Finalidade: para quê?", "mandar o boletim"],
          ["certo", "Adequação: combina?", "compatível com o avisado"],
          ["=só isso", "Necessidade: precisa?", "só o mínimo"],
        ],
      },
      {
        t: "Que princípio a escola quebrou?",
        jeito: "pedir",
        txt: "A escola pediu o e-mail de Lúcia para enviar o boletim. Depois, passou para um curso fazer propaganda.",
        op: ["Finalidade", "Qualidade dos dados"],
        ok: 0,
        sim: "O e-mail foi pedido para o boletim e usado para <b>outra</b> coisa, sem aviso.",
        nao: "O e-mail estava certo e atualizado, então a qualidade está ok. O que mudou foi o <b>para quê</b>: finalidade.",
        d: [
          "caminho",
          [
            ["env", "e-mail para o boletim"],
            ["loja", "o curso faz propaganda"],
          ],
        ],
      },
      {
        t: "A ficha do passeio",
        jeito: "pedir",
        txt: "Para o passeio da turma, a ficha pede o salário de Lúcia e o nome dos avós. Qual princípio esse pedido desrespeita?",
        op: ["Finalidade", "Necessidade"],
        ok: 1,
        sim: "Salário e nome dos avós são <b>demais</b> para um passeio. Só vale o mínimo.",
        nao: "A finalidade está clara: é o passeio. O erro é pedir <b>mais do que o mínimo</b> para ele. É necessidade.",
        d: [
          "caminho",
          [
            ["doc", "ficha do passeio"],
            ["=salário?", "o que ela pede"],
          ],
        ],
      },
      {
        t: "O que Lúcia pode enxergar",
        jeito: "mostrar",
        txt: "Lúcia quer ver o que a escola guarda. Ela é a <b>titular</b>, a dona dos dados.<br><b>Pulo do gato:</b> no livre acesso, <b>eu consulto</b>. Na transparência, <b>a escola explica</b>.",
        bt: "E quem guarda?",
        d: [
          "lista",
          ["lupa", "Livre acesso", "consultar tudo, de graça"],
          ["escola", "Transparência", "a escola explica com clareza"],
          ["certo", "Qualidade", "dados certos e atualizados"],
        ],
      },
      {
        t: "O cuidado de quem guarda",
        jeito: "cuidar",
        txt: "A escola guarda as fichas e tem quatro cuidados. O nome do último é comprido, <b>responsabilização e prestação de contas</b>: é mostrar provas de que cumpre a lei.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["cad", "Segurança", "ninguém entra sem poder"],
          ["extintor", "Prevenção", "agir antes do dano"],
          ["grupo", "Não discriminação", "não usar para tratar mal"],
          ["doc", "Prestação de contas", "provar que cumpre"],
        ],
      },
      {
        t: "Que princípio é este?",
        jeito: "cuidar",
        txt: "A secretaria guarda registros que <b>provam</b> que os cuidados com as fichas funcionam.",
        op: ["Prevenção", "Prestação de contas"],
        ok: 1,
        sim: "A palavra-chave é <b>provar</b>, demonstrar.",
        nao: "Prevenção é agir <b>antes do dano</b>. Aqui a escola <b>demonstra</b> que cumpre: prestação de contas.",
        d: [
          "caminho",
          [
            ["escola", "a secretaria"],
            ["doc", "registros dos cuidados"],
          ],
        ],
      },
      {
        t: "Os dez em uma tela",
        jeito: "dez",
        txt: "Três momentos: <b>pedir</b>, <b>mostrar</b> e <b>cuidar</b>. Em todos vale a <b>boa-fé</b>, que é agir com honestidade. O agrupamento é deste treino; a lei traz os dez em lista.",
        bt: "Questões da prova",
        d: [
          "lista",
          ["=pedir", "São três", "para quê, combina, precisa"],
          ["=mostrar", "Mais três", "ver, explicar, dado certo"],
          ["=cuidar", "Mais quatro", "os cuidados com o dado"],
        ],
      },
      {
        real: "necess",
        arte: liga(["não excessivos", AM, "necessidade", VE]),
        por: "“Pertinentes, proporcionais e não excessivos” é o texto da lei para <b>necessidade</b>.",
      },
      {
        real: "final",
        arte: liga(["mínimo", AM, "necessidade", VE], ["para quê", LI, "finalidade", VE]),
        por: "Falou em “<b>mínimo</b> necessário”, é necessidade. A questão pôs o nome de finalidade.",
      },
      {
        real: "transp",
        arte: liga(["eu consulto", AM, "livre acesso", VE], ["explicam claro", LI, "transparência", VE]),
        por: "“Consulta facilitada e gratuita” é a definição de <b>livre acesso</b>, não de transparência.",
      },
    ],
    jeitos: {
      pedir: [
        [
          {
            t: "É como pedir açúcar ao vizinho",
            txt: "Você diz <b>para quê</b>, usa <b>do jeito que falou</b> e pede <b>só o que precisa</b>.",
            d: [
              "lista",
              ["bolo", "É para um bolo", "finalidade"],
              ["certo", "Usou mesmo no bolo", "adequação"],
              ["=1 xícara", "Só uma xícara", "necessidade"],
            ],
          },
        ],
        [
          {
            t: "Primeiro: para quê?",
            txt: "A escola tem um motivo claro e conta para Lúcia. É a <b>finalidade</b>.",
            bt: "E depois?",
            d: [
              "caminho",
              [
                ["env", "pede o e-mail"],
                ["doc", "para o boletim"],
              ],
            ],
          },
          {
            t: "Depois: combina?",
            txt: "O uso bate com o motivo que a escola contou. A lei diz <b>compatível</b>. É a <b>adequação</b>.",
            bt: "Falta uma",
            d: [
              "lista",
              ["=avisou", "O que ela contou", "vou mandar o boletim"],
              ["=fez+ok", "O que ela fez", "mandou o boletim"],
            ],
          },
          {
            t: "Por fim: precisa mesmo?",
            txt: "Para mandar o boletim, basta o e-mail. Pedir só o <b>mínimo</b> é a <b>necessidade</b>.",
            d: [
              "lista",
              ["=e-mail+ok", "O e-mail", "sem ele, não chega"],
              ["=salário+x", "O salário", "não faz falta no boletim"],
            ],
          },
        ],
      ],
      mostrar: [
        [
          {
            t: "É como a conta do restaurante",
            txt: "Você pode <b>pedir para ver</b>, ela vem <b>explicada</b> e os valores têm de estar <b>certos</b>.",
            d: [
              "lista",
              ["doc", "Posso ver a conta?", "livre acesso"],
              ["=explica", "Isto é a taxa", "transparência"],
              ["certo", "O valor está certo", "qualidade dos dados"],
            ],
          },
        ],
        [
          {
            t: "Eu peço para ver",
            txt: "O cliente consulta <b>todos</b> os dados dele, de um jeito fácil e gratuito. É o <b>livre acesso</b>.",
            bt: "E a empresa?",
            d: [
              "caminho",
              [
                ["aluna2", "Lúcia pede"],
                ["doc", "vê os dados dele"],
              ],
              "fácil e de graça",
            ],
          },
          {
            t: "A empresa explica",
            txt: "Ela conta com clareza <b>como usa</b> os dados e com quem. É a <b>transparência</b>.",
            bt: "E se estiver errado?",
            d: [
              "caminho",
              [
                ["escola", "a escola"],
                ["=uso assim", "conta como usa"],
              ],
            ],
          },
          {
            t: "O dado tem de estar certo",
            txt: "Exato, claro e atualizado. É a <b>qualidade dos dados</b>.",
            d: [
              "muda",
              ["=rua 7+x", "Endereço velho", "Lúcia se mudou"],
              ["=rua 9+ok", "Endereço certo", "exato e atualizado"],
            ],
          },
        ],
      ],
      cuidar: [
        [
          {
            t: "É como cuidar da cozinha",
            txt: "Tranca, extintor, atender todos igual e <b>anotar tudo</b> para o fiscal.",
            d: [
              "lista",
              ["cad", "Tranca na porta", "segurança"],
              ["extintor", "Extintor na parede", "prevenção"],
              ["grupo", "Atende todos igual", "não discriminação"],
              ["caderno", "Caderno de limpeza", "prestação de contas"],
            ],
          },
        ],
        [
          {
            t: "Fechar a porta",
            txt: "Medidas para ninguém entrar sem poder e para nada se perder. É a <b>segurança</b>.",
            bt: "E a prevenção?",
            d: [
              "caminho",
              [
                ["golpista", "quem não pode"],
                ["cad", "fica de fora"],
              ],
            ],
          },
          {
            t: "Agir antes",
            txt: "Viu um risco e corrigiu <b>antes</b> do dano. É a <b>prevenção</b>.",
            bt: "Mais uma",
            d: [
              "caminho",
              [
                ["=risco", "a escola percebe"],
                ["certo", "e corrige antes do dano"],
              ],
            ],
          },
          {
            t: "Não usar contra a pessoa",
            txt: "O dado não pode servir para <b>tratar alguém mal</b>. É a <b>não discriminação</b>.",
            bt: "E a última?",
            d: [
              "caminho",
              [
                ["=religião", "a escola sabe"],
                ["=não atende+x", "não pode fazer isso"],
              ],
            ],
          },
          {
            t: "Provar que cuida",
            txt: "Não basta dizer. Tem de <b>mostrar a prova</b>. É a <b>responsabilização e prestação de contas</b>.",
            d: [
              "caminho",
              [
                ["escola", "a escola"],
                ["doc+ok", "mostra os registros"],
              ],
            ],
          },
        ],
      ],
      dez: [
        [
          {
            t: "É como pegar emprestado",
            txt: "Você pede direito, <b>mostra</b> que está usando bem e <b>cuida</b> do que é do outro. Sempre de boa-fé.",
            d: [
              "caminho",
              [
                ["=pedir", "antes de usar"],
                ["=mostrar", "o dono pode ver"],
                ["=cuidar", "o tempo todo"],
              ],
            ],
          },
        ],
        [
          {
            t: "Na hora de pedir",
            txt: "São <b>três</b>. Pense nas três perguntas.",
            bt: "E para mostrar?",
            d: [
              "lista",
              ["=para quê?", "Finalidade", "um motivo claro"],
              ["=combina?", "Adequação", "bate com o avisado"],
              ["=precisa?", "Necessidade", "só o mínimo"],
            ],
          },
          {
            t: "Para mostrar",
            txt: "Mais <b>três</b>. Agora quem olha é o dono dos dados.",
            bt: "E para cuidar?",
            d: [
              "lista",
              ["=eu vejo", "Livre acesso", "consulto os meus dados"],
              ["=ela conta", "Transparência", "a empresa explica"],
              ["=está certo", "Qualidade", "exato e atualizado"],
            ],
          },
          {
            t: "Para cuidar",
            txt: "Os últimos <b>quatro</b>. Com os outros seis, são dez. E a <b>boa-fé</b> vale para todos.",
            d: [
              "lista",
              ["=tranca", "Segurança", "ninguém entra sem poder"],
              ["=antes", "Prevenção", "age antes do dano"],
              ["=igual", "Não discriminação", "não usa contra a pessoa"],
              ["=prova", "Prestação de contas", "mostra que cumpre"],
            ],
          },
        ],
      ],
    },
    reais: {
      necess: { jeito: "pedir", dicas: ["pertinentes", "proporcionais"] },
      final: { jeito: "pedir" },
      transp: { jeito: "mostrar", dicas: ["integralidade"] },
      livre: { jeito: "mostrar", dicas: ["integralidade"] },
      final2: { jeito: "pedir", dicas: ["atestada"] },
      adeq: { jeito: "pedir", dicas: ["conformidade"] },
    },
    porques: {
      livre: "A lei garante consulta à <b>integralidade</b> dos dados, ou seja, a todos eles.",
      final2:
        "“Compatibilidade” é <b>adequação</b>, no texto da lei. Cuidado: em 2023, outra prova do Cebraspe (CTI) deu como certo um item que chamava isso de finalidade. Fique com a lei.",
      adeq: "O uso <b>combina</b> com o que foi informado ao titular: adequação.",
    },
  },

  {
    id: "bases",
    nome: "Quando pode usar os dados",
    depois: "principios",
    chaves: ["Proteção de dados e ambiente digital|LGPD: hipóteses legais para tratar dados"],
    revisao: ["revoga", "sensivelcred", "legitimo"],
    fontes: [["LGPD, Lei 13.709/2018, artigos 5º, 7º, 8º, 10 e 11 (Câmara dos Deputados)", LGPD]],
    passos: () => [
      {
        t: "Precisa sempre pedir?",
        blocos: [
          "São os motivos que a lei aceita para alguém usar um dado seu.",
          "A prova adora dizer que o consentimento é obrigatório sempre. Não é.",
          "Titular é a pessoa dona dos dados. Tratamento é tudo o que se faz com eles.",
        ],
        bt: "Ver os motivos",
      },
      {
        t: "Basta um motivo da lista",
        jeito: "motivos",
        txt: "Para usar os dados do Beto, Ana precisa de um motivo da lei. São <b>dez</b>, as <b>hipóteses legais</b>. O <b>consentimento</b>, que é a pessoa deixar, é só <b>um</b> deles.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=sim!", "Consentimento", "a pessoa deixou"],
          ["doc", "Obrigação legal", "outra lei manda guardar"],
          ["bolo", "Contrato", "entregar o que ela comprou"],
          ["coracao", "Vida e saúde", "são dois motivos da lista"],
          ["=e mais 5", "Os outros cinco", "crédito, pesquisa, governo..."],
        ],
      },
      {
        t: "Ana precisa pedir para entregar?",
        jeito: "motivos",
        txt: "Beto encomendou um bolo. Ana usa o endereço dele só para levar o bolo. Precisa pedir consentimento?",
        op: ["Sim, precisa pedir", "Não, há um contrato"],
        ok: 1,
        sim: "Sem o endereço, o bolo que Beto comprou não chega. O motivo é o <b>contrato</b>.",
        nao: "O consentimento é só um dos dez motivos. Para entregar já há outro: cumprir o <b>contrato</b> que o Beto fez.",
      },
      {
        t: "Quando o sim vale",
        jeito: "sim",
        txt: "Para passar o e-mail a outra loja, Ana quer o sim do Beto. Ele tem de ser <b>livre</b>, <b>informado</b> e <b>inequívoco</b> (sem dúvida), para uma <b>finalidade determinada</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=livre", "Livre", "ninguém forçou"],
          ["=sabe", "Informado", "sabe para que vai servir"],
          ["=claro", "Inequívoco", "não deixa dúvida"],
        ],
      },
      {
        t: "O Beto deu consentimento?",
        jeito: "sim",
        txt: "Beto continuou no site sem ler o aviso, que falava em usar os dados “para tudo”. Depois, recebeu propaganda de outra loja.",
        op: ["Deu", "Não deu"],
        ok: 1,
        sim: "Só continuar navegando não mostra um sim claro. E “para tudo” é <b>genérico demais</b>: a lei anula autorização assim.",
        nao: "Beto nem leu o aviso. Faltou um sim <b>inequívoco</b>, para uma <b>finalidade determinada</b>.",
        d: [
          "frases",
          [
            "Se continuar no site, você aceita o uso dos seus dados <mark>para tudo</mark>.",
            "o aviso no pé da página",
          ],
        ],
      },
      {
        t: "Dá para voltar atrás",
        jeito: "voltar",
        txt: "No jeito certo, Beto diz “quero”. Se cansar, pode <b>revogar</b>, que é retirar o sim, quando quiser. É de graça e tem de ser fácil. O que foi feito antes não vira ilegal.",
        bt: "E sem pedir nada?",
        d: [
          "muda",
          ["=sim+ok", "Beto deixou", "a loja manda ofertas"],
          ["=não+x", "Beto revogou", "as ofertas param"],
        ],
      },
      {
        t: "O interesse da empresa tem freio",
        jeito: "interesse",
        txt: "Ana vai avisar os clientes que mudou de endereço. O <b>legítimo interesse</b> deixa usar o dado sem pedir, para algo justo. Se ferir os <b>direitos da pessoa</b>, não pode.",
        bt: "E o dado sensível?",
        d: [
          "compara",
          ["loja", "a padaria", "quer divulgar o próprio trabalho", "pode, com limite"],
          ["escudo", "os direitos do Beto", "se pesarem mais", "eles ganham"],
        ],
      },
      {
        t: "Dado sensível: lista mais curta",
        jeito: "sensivel",
        txt: "Saúde é dado <b>sensível</b>. O sim tem de ser <b>específico e destacado</b>. Sem ele, só se for <b>indispensável</b>, em casos da lei.<br><b>Proteção do crédito</b> (ver se a pessoa paga o que deve) e legítimo interesse <b>ficam fora</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["doc+ok", "Obrigação legal", "pode, se for indispensável"],
          ["coracao+ok", "Vida e saúde", "pode, se for indispensável"],
          ["=crédito+x", "Proteção do crédito", "não está nesta lista"],
          ["=interesse+x", "Legítimo interesse", "não está nesta lista"],
        ],
      },
      {
        t: "O banco e o exame da Ana",
        jeito: "sensivel",
        txt: "Para emprestar o dinheiro do forno, o banco quer usar um exame de saúde da Ana, sem perguntar a ela.",
        op: ["Pode, é pelo crédito", "Não pode"],
        ok: 1,
        sim: "Saúde é dado <b>sensível</b>, e proteção do crédito <b>não está</b> nessa lista.",
        nao: "Proteger o crédito vale para dado comum. O exame é <b>sensível</b>, e a lista dele não tem esse motivo.",
      },
      {
        real: "sempre",
        arte: liga(["um dos motivos", LI, "consentimento", VE]),
        por: "Falou em <b>sempre</b>, desconfie. O consentimento é um de dez motivos.",
      },
      {
        real: "implicito",
        arte: liga(["inequívoco", LI, "vale", VE], ["deduzido", AM, "não vale", CO]),
        por: "Deduzir pelo uso do site não serve. O consentimento tem de ser <b>inequívoco</b>.",
      },
      {
        real: "sensivellei",
        arte: liga(["lei manda", LI, "sem pedir", VE]),
        por: "Cumprir <b>obrigação legal</b> está na lista dos sensíveis, sem precisar do consentimento.",
      },
    ],
    jeitos: {
      motivos: [
        [
          {
            t: "É como entrar numa festa",
            txt: "Você pode entrar porque foi <b>convidado</b>, porque <b>trabalha</b> ali ou porque é o <b>médico</b> chamado às pressas. Um motivo basta.",
            d: [
              "lista",
              ["env", "O convite", "é o consentimento"],
              ["padeiro", "O trabalho", "é o contrato"],
              ["coracao", "A emergência", "é proteger a vida"],
            ],
          },
        ],
        [
          {
            t: "A lei manda?",
            txt: "A loja guarda a nota fiscal porque outra lei <b>obriga</b>. Não precisa pedir ao cliente.",
            bt: "E se não mandar?",
            d: [
              "caminho",
              [
                ["doc", "a lei manda"],
                ["=guardar+ok", "não precisa pedir"],
              ],
            ],
          },
          {
            t: "É para cumprir o combinado?",
            txt: "O cliente pediu a entrega. Usar o endereço <b>faz parte</b> do contrato.",
            bt: "E se não for nada disso?",
            d: [
              "caminho",
              [
                ["betoFeliz", "pediu o bolo"],
                ["=endereço+ok", "não precisa pedir"],
              ],
            ],
          },
          {
            t: "Nenhum serve? Peça",
            txt: "Mandar ofertas de outra loja, por exemplo. Sem outro motivo da lista, sobra o <b>consentimento</b>.",
            d: [
              "caminho",
              [
                ["loja", "quer mandar ofertas"],
                ["=posso?", "pede ao cliente"],
              ],
            ],
          },
        ],
      ],
      sim: [
        [
          {
            t: "É como emprestar o carro",
            txt: "“Pode pegar no sábado, para ir ao mercado” é um sim. <b>Ficar calado</b> quando alguém pega a chave não é.",
            d: [
              "compara",
              ["=pode!+ok", "disse que sim", "sabe quem, quando e para quê", "vale"],
              ["=...+x", "ficou calado", "o outro deduziu", "não vale"],
            ],
          },
        ],
        [
          {
            t: "Foi livre?",
            txt: "Se a pessoa foi <b>forçada</b> ou enganada, não vale.",
            bt: "Segundo teste",
            d: ["lista", ["=quero+ok", "Escolheu", "podia dizer não"], ["=obrigado+x", "Foi forçado", "não vale"]],
          },
          {
            t: "Ela sabia para quê?",
            txt: "A lei pede uma <b>finalidade determinada</b>. “Usar para tudo” é nulo, que é o mesmo que não valer.",
            bt: "Terceiro teste",
            d: [
              "lista",
              ["=ofertas+ok", "Para mandar ofertas", "finalidade clara"],
              ["=tudo+x", "Para o que precisar", "genérico: não vale"],
            ],
          },
          {
            t: "Ficou alguma dúvida?",
            txt: "<b>Inequívoco</b> é o contrário de duvidoso. Marcar uma caixinha mostra a vontade. Só navegar, não.",
            d: [
              "lista",
              ["certo", "Marcou “aceito”", "mostrou a vontade"],
              ["=navegou+x", "Só usou o site", "não dá para saber"],
            ],
          },
        ],
      ],
      voltar: [
        [
          {
            t: "É como pedir a chave de volta",
            txt: "Você emprestou a chave e mudou de ideia. Pede de volta <b>quando quiser</b>. As visitas que já aconteceram não viram invasão.",
            d: [
              "muda",
              ["chave+ok", "Emprestou", "a pessoa podia entrar"],
              ["chave+x", "Pediu de volta", "agora não pode mais"],
            ],
          },
        ],
        [
          {
            t: "Beto muda de ideia",
            txt: "Ele avisa que não quer mais. Essa retirada se chama <b>revogação</b>.",
            bt: "Pode cobrar por isso?",
            d: [
              "caminho",
              [
                ["beto", "não quero mais"],
                ["=revogado", "o sim acabou"],
              ],
            ],
          },
          {
            t: "Tem de ser fácil e de graça",
            txt: "A loja não pode cobrar nem esconder o botão de sair.",
            bt: "E o que já foi feito?",
            d: [
              "lista",
              ["=1 toque+ok", "Botão de sair", "fácil e gratuito"],
              ["=R$ 10+x", "Cobrar para sair", "não pode"],
            ],
          },
          {
            t: "O passado continua valendo",
            txt: "Os e-mails de ontem foram certos. Se Beto quiser, também pode pedir para <b>apagar</b> os dados.",
            d: [
              "lista",
              ["=ontem+ok", "Antes de revogar", "estava certo"],
              ["=hoje+x", "Depois de revogar", "tem de parar"],
            ],
          },
        ],
      ],
      interesse: [
        [
          {
            t: "É como a balança do pão",
            txt: "De um lado, o que a loja <b>precisa</b>. Do outro, os <b>direitos</b> da pessoa. Se o lado da pessoa pesar mais, a loja perde.",
            d: [
              "compara",
              ["loja", "o que a loja quer", "tem de ser justo", "um lado"],
              ["betoFeliz", "o que o Beto perde", "direitos e liberdade", "o outro lado"],
            ],
          },
        ],
        [
          {
            t: "É algo justo?",
            txt: "Avisar um cliente antigo que a loja mudou de endereço ajuda a loja e <b>não o surpreende</b>.",
            bt: "E se passar do ponto?",
            d: [
              "caminho",
              [
                ["loja", "mudou de endereço"],
                ["env+ok", "avisa o cliente"],
              ],
            ],
          },
          {
            t: "Fere os direitos dele?",
            txt: "Seguir o cliente pela cidade para vender mais <b>invade</b> a vida dele. Os direitos ganham.",
            d: [
              "caminho",
              [
                ["loja", "quer vender mais"],
                ["=seguir+x", "invade a vida dele"],
              ],
            ],
          },
        ],
      ],
      sensivel: [
        [
          {
            t: "É como o remédio de tarja",
            txt: "O remédio comum você pega na prateleira. O de tarja fica <b>atrás do balcão</b>, com menos jeitos de conseguir.",
            d: [
              "compara",
              ["=comum", "dado comum", "dez motivos", "lista maior"],
              ["=tarja", "dado sensível", "menos motivos", "lista menor"],
            ],
          },
        ],
        [
          {
            t: "A pessoa deixou?",
            txt: "Vale, mas o sim tem de ficar <b>destacado</b> do resto e dizer <b>para quê</b>.",
            bt: "E se não deixou?",
            d: [
              "frases",
              [
                "Aceito o uso do <mark>meu exame</mark> para <mark>marcar a consulta</mark>.",
                "específico e destacado",
              ],
            ],
          },
          {
            t: "É mesmo indispensável?",
            txt: "Uma lei manda, ou é para <b>salvar a vida</b>. Sem o dado, não dá para fazer. Então pode sem o sim.",
            bt: "E o que não entra?",
            d: ["lista", ["doc+ok", "Uma lei manda", "pode"], ["coracao+ok", "Salvar a vida", "pode"]],
          },
          {
            t: "Dois que ficaram fora",
            txt: "Eles só servem para o dado <b>comum</b>. A prova troca as listas de propósito.",
            d: [
              "lista",
              ["=crédito+x", "Proteger o crédito", "só para dado comum"],
              ["=interesse+x", "Legítimo interesse", "só para dado comum"],
            ],
          },
        ],
      ],
    },
    reais: {
      sempre: { jeito: "motivos", dicas: ["base legal"] },
      implicito: { jeito: "sim", dicas: ["inferido"] },
      sensivellei: { jeito: "sensivel", dicas: ["regulatória", "controlador"] },
      revoga: { jeito: "voltar", dicas: ["manifestação expressa"] },
      sensivelcred: { jeito: "sensivel", dicas: ["hipóteses"] },
      legitimo: { jeito: "interesse", dicas: ["controlador", "prevalecerem"] },
    },
    porques: {
      revoga: "O titular retira o sim <b>quando quiser</b>. É o que diz o artigo 8º.",
      sensivelcred: "Proteger o crédito só vale para dado comum. A lista dos <b>sensíveis</b> não tem esse motivo.",
      legitimo: "É um dos dez motivos, com o <b>freio</b>: se os direitos do titular pesarem mais, não pode.",
    },
  },

  {
    id: "direitos",
    nome: "O que você pode exigir",
    capa: [["fone", "lupa"], "caio", "ana"],
    depois: "bases",
    chaves: ["Proteção de dados e ambiente digital|LGPD: direitos dos titulares"],
    revisao: ["revogaauto", "exclusao", "bloqueio"],
    fontes: [["LGPD, arts. 8º e 17 a 22", LGPD]],
    passos: () => [
      {
        t: "Posso pedir para apagar?",
        blocos: [
          "São os pedidos que o dono dos dados, o <b>titular</b>, pode fazer a quem usa os dados dele.",
          "A prova pega um direito e muda um detalhe: o prazo, a forma ou a exceção.",
          "Titular é a pessoa. Controlador é quem decide sobre os dados. Anonimizado é o dado que não aponta mais para ninguém.",
        ],
        bt: "Ver os direitos",
      },
      {
        t: "Ver, corrigir, levar, apagar",
        jeito: "lista",
        txt: "Léo pode pedir para ver e arrumar os dados, <b>de graça</b> e <b>a qualquer momento</b>. Há dado demais ou fora da lei? Pode pedir <b>bloqueio</b> (o uso para por um tempo, o dado fica guardado) ou <b>eliminação</b> (apagar).",
        bt: "E como vem a resposta?",
        d: [
          "lista",
          ["lupa", "Acesso", "saber o que têm sobre você"],
          ["=nome", "Correção", "arrumar o que está errado"],
          ["=levar", "Portabilidade", "levar para outra empresa"],
          ["=parar", "Bloqueio", "parar o uso por um tempo"],
          ["=apagar", "Eliminação", "apagar o dado"],
        ],
      },
      {
        t: "Resposta curta ou completa",
        jeito: "acesso",
        txt: "Para ver os dados, há dois formatos: o <b>simplificado</b>, na hora, ou a <b>declaração completa</b>, em até 15 dias. Segredos da empresa ficam protegidos.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=na hora", "simplificado", "só o principal", "imediato"],
          ["doc", "completa", "origem, critérios e finalidade", "até 15 dias"],
        ],
      },
      {
        t: "Que resposta Léo precisa pedir?",
        jeito: "acesso",
        txt: "Léo quer saber de onde o aplicativo tirou o endereço novo dele e para que vai usar.",
        op: ["Simplificada", "Declaração completa"],
        ok: 1,
        sim: "Origem e finalidade aparecem na <b>declaração completa</b>.",
        nao: "A simplificada vem na hora, mas traz só o principal. Origem e finalidade estão na <b>completa</b>.",
        d: [
          "caminho",
          [
            ["jovem", "Léo pede"],
            ["fone", "o aplicativo responde"],
          ],
        ],
      },
      {
        t: "Levar não vale para tudo",
        jeito: "levar",
        txt: "Léo vai trocar de aplicativo. Portabilidade é levar os dados dele para o outro. <b>Dado anonimizado não vai</b>: ele já não aponta para ninguém.",
        bt: "E se um robô decidir?",
        d: [
          "compara",
          ["crach+ok", "com nome", "dá para saber quem é", "pode levar"],
          ["sombra+x", "anonimizado", "não aponta para ninguém", "não entra"],
        ],
      },
      {
        t: "O robô negou. E agora?",
        jeito: "robo",
        txt: "O aplicativo negou a Léo o pagamento no fim do mês. Se a decisão foi <b>só automática</b>, dá para pedir <b>revisão</b> e saber os critérios, sem abrir segredo comercial.",
        bt: "E desistir do “sim”?",
        d: [
          "caminho",
          [
            ["pc", "o robô decide"],
            ["jovem", "Léo sem crédito"],
            ["lupa", "pede revisão"],
          ],
        ],
      },
      {
        t: "Retirar o “sim” não apaga",
        jeito: "tirar",
        txt: "Léo cansou dos cupons. Revogar o consentimento vale <b>dali para a frente</b>. Para apagar, é preciso <b>pedir a eliminação</b>. Alguns podem ficar, como os que uma <b>lei manda guardar</b>.",
        bt: "Agora eu tento",
        d: ["muda", ["=sim", "Revogou", "para de usar agora"], ["=apagar", "Pediu eliminação", "aí os dados saem"]],
      },
      {
        t: "E o que já foi feito?",
        jeito: "tirar",
        txt: "Léo revogou o consentimento dos cupons, mas não pediu mais nada.",
        op: ["Tudo é apagado na hora", "O uso antigo continua válido"],
        ok: 1,
        sim: "O passado fica válido. A eliminação só vem com <b>outro pedido</b>.",
        nao: "Revogar e apagar são dois pedidos. Sem o segundo, o que já foi feito <b>continua válido</b>.",
        d: [
          "caminho",
          [
            ["jovem", "Léo revoga"],
            ["doc", "os dados antigos"],
          ],
        ],
      },
      {
        real: "acessodois",
        arte: liga(["na hora", LI, "simplificada", VE], ["até 15 dias", AM, "completa", VE]),
        por: "São as duas formas da lei: <b>simplificada</b> e imediata, ou <b>declaração completa</b>. O titular escolhe.",
      },
      {
        real: "revisarobo",
        arte: liga(["só o robô", LI, "cabe revisão", VE], ["critérios", AM, "empresa informa", VE]),
        por: "A decisão foi <b>só automática</b> e afetou a pessoa. Cabe revisão, com critérios claros e segredo comercial protegido.",
      },
      {
        real: "portanon",
        arte: liga(["com nome", LI, "pode levar", VE], ["anonimizado", AM, "não entra", CO]),
        por: "O item inclui o dado <b>anonimizado</b>. A lei diz que ele fica de fora da portabilidade.",
      },
    ],
    jeitos: {
      lista: [
        [
          {
            t: "É como a sua ficha no médico",
            txt: "A ficha é <b>sobre você</b>. Dá para ler, corrigir um erro, levar para outro médico ou pedir que joguem fora.",
            d: [
              "lista",
              ["caderno", "Ler", "acesso"],
              ["=CPF", "Arrumar", "correção"],
              ["carro", "Levar", "portabilidade"],
              ["errado", "Jogar fora", "eliminação"],
            ],
          },
        ],
        [
          {
            t: "Quem pede?",
            txt: "O <b>titular</b>, ou alguém que o represente.",
            bt: "A quem?",
            d: ["frases", ["<mark>Léo</mark> pede os dados dele.", "titular"]],
          },
          {
            t: "Pede a quem?",
            txt: "Ao <b>controlador</b>. Se ele não atender, dá para reclamar na <b>ANPD</b>.",
            bt: "Há exceção?",
            d: [
              "caminho",
              [
                ["caio", "Léo"],
                ["loja", "a empresa"],
                ["escudo", "a ANPD"],
              ],
            ],
          },
          {
            t: "Uma lei manda guardar?",
            txt: "Então aquele dado <b>fica</b>, mesmo com o pedido.",
            d: ["frases", ["Nota fiscal: <mark>a lei manda guardar</mark>.", "não apaga"]],
          },
        ],
      ],
      acesso: [
        [
          {
            t: "É como olhar o saldo ou pedir o extrato",
            txt: "O saldo sai <b>na hora</b>. O extrato é <b>completo</b> e leva mais tempo.",
            d: [
              "compara",
              ["fone", "saldo", "simplificado", "na hora"],
              ["doc", "extrato", "completo", "até 15 dias"],
            ],
          },
        ],
        [
          {
            t: "Só quer saber o principal?",
            txt: "Formato <b>simplificado</b>, imediato.",
            bt: "E se quiser tudo?",
            d: ["frases", ["Vocês têm <mark>meu nome e e-mail</mark>?", "simplificado"]],
          },
          {
            t: "Quer origem e critério?",
            txt: "<b>Declaração completa</b>, em até 15 dias.",
            d: ["frases", ["<mark>De onde</mark> tiraram meu e-mail?", "completa"]],
          },
        ],
      ],
      levar: [
        [
          {
            t: "É como levar o número de telefone",
            txt: "Você muda de operadora e leva <b>o seu</b> número. Um número sem dono ninguém leva.",
            d: [
              "compara",
              ["fone+ok", "meu número", "é ligado a mim", "vai comigo"],
              ["=???+x", "sem dono", "ninguém sabe de quem é", "não vai"],
            ],
          },
        ],
        [
          {
            t: "O dado aponta para você?",
            txt: "Se sim, entra na portabilidade.",
            bt: "E se não apontar?",
            d: ["frases", ["Pedidos de <mark>Léo</mark>", "pode levar"]],
          },
          {
            t: "Foi anonimizado?",
            txt: "Então não dá para dizer qual é o seu. <b>Fica de fora</b>.",
            d: ["frases", ["Pedidos de <s>Léo</s> alguém", "não entra"]],
          },
        ],
      ],
      robo: [
        [
          {
            t: "É como pedir para o juiz rever o lance",
            txt: "A máquina marcou falta. Você pode pedir que <b>olhem de novo</b> e digam a regra usada.",
            d: [
              "caminho",
              [
                ["tela", "a máquina marca"],
                ["olho", "alguém revê"],
              ],
            ],
          },
        ],
        [
          {
            t: "Foi só a máquina?",
            txt: "Se não houve pessoa na decisão, ela é <b>unicamente automatizada</b>.",
            bt: "Mexeu com você?",
            d: ["frases", ["<mark>Só o sistema</mark> negou o crédito."]],
          },
          {
            t: "Afetou o seu interesse?",
            txt: "Crédito, emprego, perfil: cabe <b>revisão</b>.",
            bt: "E a empresa mostra tudo?",
            d: ["frases", ["Negou <mark>o meu crédito</mark>.", "afetou"]],
          },
          {
            t: "O segredo fica protegido",
            txt: "Ela explica os <b>critérios</b>, sem entregar a receita do sistema.",
            d: ["frases", ["Olhamos <mark>renda e atraso</mark>.", "critério claro"]],
          },
        ],
      ],
      tirar: [
        [
          {
            t: "É como sair do grupo da família",
            txt: "Você sai e <b>não recebe mais nada</b>. As mensagens antigas só somem se alguém <b>apagar</b>.",
            d: ["muda", ["grupo", "Saiu", "sem mensagens novas"], ["=apagar", "Apagou", "some o que era antigo"]],
          },
        ],
        [
          {
            t: "Primeiro pedido: parar",
            txt: "“Não autorizo mais.” Isso é <b>revogar</b>.",
            bt: "E o que ficou?",
            d: ["frases", ["<mark>Parem</mark> de usar meus dados.", "daqui para a frente"]],
          },
          {
            t: "Segundo pedido: apagar",
            txt: "“Quero que eliminem.” Só então os dados saem.",
            d: ["frases", ["<mark>Apaguem</mark> meus dados.", "eliminação"]],
          },
        ],
      ],
    },
    reais: {
      acessodois: { jeito: "acesso" },
      revisarobo: { jeito: "robo", dicas: ["ressalvada"] },
      portanon: { jeito: "levar", dicas: ["previamente", "requisição"] },
      revogaauto: { jeito: "tirar", dicas: ["expressa"] },
      exclusao: { jeito: "lista", dicas: ["manutenção"] },
      bloqueio: { jeito: "lista", dicas: ["desconformidade"] },
    },
    porques: {
      revogaauto: "Revogar não apaga <b>automaticamente</b>. A eliminação depende de outro pedido.",
      exclusao: "A pessoa pode pedir a exclusão. Se uma <b>lei manda guardar</b>, aquele dado fica.",
      bloqueio: "Dado desnecessário ou fora da lei pode ser <b>anonimizado, bloqueado ou eliminado</b>.",
    },
  },

  {
    id: "papeis",
    nome: "Quem decide, quem faz, quem atende",
    capa: [["=decide", "=faz", "=atende"], "aluna2", "caio"],
    depois: "direitos",
    chaves: [
      "Proteção de dados e ambiente digital|Controlador, operador e responsabilidades",
      "Proteção de dados e ambiente digital|Encarregado e Resolução CD/ANPD 18/2024",
    ],
    revisao: ["encdecide", "encreclama", "ripdquem"],
    fontes: [
      ["LGPD, arts. 5º e 37 a 45", LGPD],
      [
        "Resolução CD/ANPD 18/2024, sobre o encarregado",
        "https://www.tjba.jus.br/extrajudicial/wp-content/uploads/2024/08/RESOLUCAO-ANPD-No-18-Encarregado-de-Dados.pdf",
      ],
    ],
    passos: () => [
      {
        t: "Quem é o dono da decisão?",
        blocos: [
          "São os três papéis de quem mexe com dados: o controlador, o operador e o encarregado.",
          "A prova troca um pelo outro o tempo todo.",
          "Tratar dados é fazer qualquer coisa com eles: coletar, guardar, usar, apagar.",
        ],
        bt: "Conhecer os três",
      },
      {
        t: "Um decide, outro obedece",
        jeito: "papeis",
        txt: "Marta, dona de uma academia, contratou a empresa de Caio para mandar avisos. O <b>controlador</b> toma as decisões. O <b>operador</b> trata os dados <b>em nome dele</b>. Os dois são os <b>agentes de tratamento</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["aluna2", "controlador", "decide para que usar", "decide"],
          ["pc", "operador", "trata em nome dele", "segue a ordem"],
        ],
      },
      {
        t: "Quem dá as instruções?",
        jeito: "papeis",
        txt: "A academia passou os telefones dos alunos para a empresa de Caio e disse: “mandem os horários novos”.",
        op: ["A academia", "A empresa de Caio"],
        ok: 0,
        sim: "A academia decidiu o uso: é a <b>controladora</b>. A empresa de Caio segue o que ela mandou.",
        nao: "A empresa só executa. Quem decide e dá a instrução é a <b>controladora</b>, a academia.",
        d: [
          "caminho",
          [
            ["escola", "a academia"],
            ["=telefones", "vão para Caio"],
          ],
        ],
      },
      {
        t: "O encarregado é a ponte",
        jeito: "ponte",
        txt: "Na academia, Nina é a <b>encarregada</b>. Ela <b>atende</b>: recebe reclamações, orienta a equipe e fala com a ANPD. <b>Não decide</b> o uso dos dados. O contato dela é <b>público</b>.",
        bt: "Quem escolhe o encarregado?",
        d: [
          "caminho",
          [
            ["jovem", "o titular"],
            ["aluna", "a encarregada"],
            ["escudo", "a ANPD"],
          ],
        ],
      },
      {
        t: "Indicar tem regra",
        jeito: "indicar",
        txt: "A academia indica Nina por <b>ato formal</b>, escrito e assinado. Para o operador, é <b>facultativo</b>. Pode ser pessoa ou empresa, sem exigir diploma.",
        bt: "E o relatório de impacto?",
        d: [
          "lista",
          ["doc", "Ato formal", "escrito, datado e assinado"],
          ["=reserva", "Substituto", "para férias e faltas"],
          ["=conflito+x", "Conflito de interesse", "quem decide não se fiscaliza"],
        ],
      },
      {
        t: "Quem faz o relatório de impacto?",
        jeito: "impacto",
        txt: "O <b>relatório de impacto</b> conta os riscos do tratamento e como diminuí-los. Se a ANPD pedir, quem elabora é o <b>controlador</b>.",
        bt: "E se der prejuízo?",
        d: [
          "caminho",
          [
            ["aluna2", "a controladora"],
            ["doc", "riscos e proteções"],
          ],
        ],
      },
      {
        t: "Causou dano, repara",
        jeito: "dano",
        txt: "Quem causa dano paga. O operador responde <b>junto</b> se descumprir a lei ou a ordem. Escapa quem provar que <b>não tratou</b>, <b>não violou</b> ou que a culpa foi <b>só de outro</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=seguiu", "operador correto", "obedeceu à lei e à ordem", "não responde"],
          ["=desviou", "operador que errou", "usou para outra coisa", "responde junto"],
        ],
      },
      {
        t: "A lista foi vendida. Quem paga?",
        jeito: "dano",
        txt: "A empresa de Caio vendeu os telefones dos alunos, contra a ordem da academia.",
        op: ["Só a academia", "A empresa também"],
        ok: 1,
        sim: "A empresa saiu da instrução. Aí o operador <b>responde junto</b>.",
        nao: "O operador que descumpre a ordem não se esconde atrás de ninguém: <b>responde junto</b>.",
        d: [
          "caminho",
          [
            ["caio", "a empresa"],
            ["golpista", "o comprador"],
          ],
        ],
      },
      {
        real: "encoper",
        arte: liga(["em nome de", LI, "operador", VE], ["canal", AM, "encarregado", VE]),
        por: "Quem trata dados <b>em nome do controlador</b> é o <b>operador</b>. O encarregado é o canal de comunicação.",
      },
      {
        real: "encsigilo",
        arte: liga(["contato", LI, "público", VE], ["sigilo", AM, "errado", CO]),
        por: "É o contrário: nome e contato do encarregado são <b>públicos</b>, de preferência no site.",
      },
      {
        real: "invertido",
        arte: liga(["controlador", LI, "dá a ordem", VE], ["operador", AM, "segue", VE]),
        por: "O item inverteu. O <b>operador</b> segue as instruções do <b>controlador</b>.",
      },
    ],
    jeitos: {
      papeis: [
        [
          {
            t: "É como a cozinha do restaurante",
            txt: "O chef escolhe o prato. O cozinheiro faz <b>como o chef mandou</b>.",
            d: [
              "compara",
              ["=chef", "controlador", "escolhe o prato", "decide"],
              ["padeiro", "operador", "prepara o pedido", "executa"],
            ],
          },
        ],
        [
          {
            t: "Quem escolheu para que serve?",
            txt: "Essa pessoa ou empresa é a <b>controladora</b>.",
            bt: "E quem só faz?",
            d: ["frases", ["<mark>Marta decidiu</mark> mandar avisos."]],
          },
          {
            t: "Quem age em nome dela?",
            txt: "É o <b>operador</b>. Procure a expressão <b>em nome de</b>.",
            d: ["frases", ["Caio envia <mark>em nome de Marta</mark>.", "operador"]],
          },
        ],
      ],
      ponte: [
        [
          {
            t: "É como a recepção do prédio",
            txt: "Ela atende, anota e avisa quem resolve. Não manda no prédio. E o telefone dela <b>fica na porta</b>.",
            d: [
              "caminho",
              [
                ["beto", "quem reclama"],
                ["=recepção", "quem atende"],
                ["=gerente", "quem decide"],
              ],
            ],
          },
        ],
        [
          {
            t: "Alguém precisa falar com a empresa?",
            txt: "Procura o <b>encarregado</b>. Por isso o contato é público.",
            bt: "E a ANPD?",
            d: ["frases", ["Fale com <mark>nina@academia</mark>", "no site, para todos"]],
          },
          {
            t: "A ANPD também fala com ele",
            txt: "Ele recebe o aviso e toma providências.",
            bt: "Ele decide?",
            d: [
              "caminho",
              [
                ["escudo", "a ANPD"],
                ["aluna", "a encarregada"],
              ],
            ],
          },
          {
            t: "Decidir o uso não é com ele",
            txt: "Isso é do <b>controlador</b>.",
            d: ["frases", ["Encarregado <s>decide</s> <mark>atende</mark>."]],
          },
        ],
      ],
      indicar: [
        [
          {
            t: "É como o síndico escolher o porteiro",
            txt: "Tem contrato <b>assinado</b>, tem <b>folguista</b> e ele não pode ser o fiscal de si mesmo.",
            d: [
              "lista",
              ["doc", "Contrato", "ato formal"],
              ["=folguista", "Quem cobre", "substituto"],
              ["olho", "Fiscal de si mesmo?", "conflito de interesse"],
            ],
          },
        ],
        [
          {
            t: "Quem é obrigado?",
            txt: "O <b>controlador</b>. O pequeno porte pode ser dispensado, mas mantém um <b>canal</b> com o titular.",
            bt: "E o operador?",
            d: ["frases", ["Controlador: <mark>indica</mark>", "regra geral"]],
          },
          {
            t: "Para o operador é opcional",
            txt: "Conta como <b>boa prática</b>.",
            bt: "E no órgão público?",
            d: ["frases", ["Operador: <mark>pode</mark> indicar", "facultativo"]],
          },
          {
            t: "Órgão público publica",
            txt: "De preferência é <b>servidor</b>, e a indicação sai no <b>Diário Oficial</b>.",
            d: [
              "caminho",
              [
                ["loja", "o órgão"],
                ["doc", "Diário Oficial"],
              ],
            ],
          },
        ],
      ],
      impacto: [
        [
          {
            t: "É como a planta de uma obra",
            txt: "Antes de construir, o dono mostra <b>onde pode cair</b> e o que fez para segurar.",
            d: [
              "caminho",
              [
                ["quadro", "o plano"],
                ["extintor", "a proteção"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que tem nele?",
            txt: "Como os dados são tratados, os <b>riscos</b> e as <b>proteções</b>.",
            bt: "De quem é?",
            d: ["frases", ["Risco: <mark>vazar endereço</mark>. Proteção: <mark>senha</mark>."]],
          },
          {
            t: "Quem elabora?",
            txt: "A lei chama de <b>documentação do controlador</b>.",
            d: ["frases", ["Relatório: <mark>controlador</mark>"]],
          },
        ],
      ],
      dano: [
        [
          {
            t: "É como a batida do entregador",
            txt: "Se ele seguiu a rota, tudo bem. Se <b>desviou</b> e bateu, ele também paga.",
            d: [
              "compara",
              ["carro+ok", "na rota", "fez o combinado", "tudo bem"],
              ["carro+x", "fora da rota", "fez o que quis", "também paga"],
            ],
          },
        ],
        [
          {
            t: "Houve dano?",
            txt: "Pode ser de dinheiro ou <b>moral</b>, de uma pessoa ou de muitas.",
            bt: "Quem errou?",
            d: ["frases", ["Um aluno recebeu <mark>golpes</mark>.", "dano"]],
          },
          {
            t: "O operador saiu da linha?",
            txt: "Descumpriu a lei ou a ordem: responde <b>solidariamente</b>, isto é, junto.",
            bt: "Dá para escapar?",
            d: ["frases", ["Vendeu <mark>sem ordem</mark>.", "responde junto"]],
          },
          {
            t: "Só com prova",
            txt: "Não tratei, não violei a lei, ou a culpa foi <b>só</b> do titular ou de terceiro.",
            d: [
              "lista",
              ["=não fui", "Não tratou", "o dado não passou por ele"],
              ["=lei ok", "Não violou", "seguiu a lei"],
              ["=outro", "Culpa só de outro", "titular ou terceiro"],
            ],
          },
        ],
      ],
    },
    reais: {
      encoper: { jeito: "papeis" },
      encsigilo: { jeito: "ponte" },
      invertido: { jeito: "papeis", dicas: ["observância"] },
      encdecide: { jeito: "ponte", dicas: ["atribuição"] },
      encreclama: { jeito: "ponte" },
      ripdquem: { jeito: "impacto" },
    },
    porques: {
      encdecide: "Quem decide a finalidade é o <b>controlador</b>. O encarregado só faz a ponte.",
      encreclama: "Receber reclamações dos titulares é a <b>primeira tarefa</b> do encarregado.",
      ripdquem: "São dois erros: o relatório é do <b>controlador</b>, e encarregado não é operador.",
    },
  },

  {
    id: "incidente",
    nome: "Vazou. E agora?",
    capa: [["pc", "cad"], "aluna2", "golpista"],
    depois: "papeis",
    chaves: ["Proteção de dados e ambiente digital|Segurança, boas práticas e comunicação de incidentes"],
    revisao: ["semvaza", "demonstra", "t_doisprazo"],
    fontes: [
      ["LGPD, arts. 42 a 50", LGPD],
      [
        "Resolução CD/ANPD 15/2024, sobre incidentes",
        "https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024",
      ],
    ],
    passos: () => [
      {
        t: "A lista de clientes vazou",
        blocos: [
          "É o que fazer antes, para proteger os dados, e depois, quando algo dá errado.",
          "A prova cobra quem avisa, quem é avisado e quando.",
          "<b>Incidente</b> é um problema de segurança com os dados, como vazamento ou invasão. Controlador decide sobre eles. ANPD fiscaliza.",
        ],
        bt: "Primeiro, prevenir",
      },
      {
        t: "Proteger é técnica e é regra",
        jeito: "medidas",
        txt: "A clínica da Dra. Paula guarda fichas de pacientes. As medidas são <b>técnicas</b>, como senha e cópia, e <b>administrativas</b>, como treinar a equipe. Elas acompanham a <b>evolução da tecnologia</b>.",
        bt: "E a organização?",
        d: [
          "compara",
          ["chave", "técnica", "senha, criptografia, cópia", "no sistema"],
          ["caderno", "administrativa", "treino, regra, quem pode ver", "nas pessoas"],
        ],
      },
      {
        t: "Um programa para tudo",
        jeito: "programa",
        txt: "<b>Governança em privacidade</b> é o conjunto de regras e controles para cuidar dos dados. O programa vale para <b>todos os dados sob controle</b> da clínica, coletados de qualquer jeito. Tem plano de resposta a incidentes.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=todos", "Todos os dados", "coletados ou recebidos"],
          ["extintor", "Plano de resposta", "o que fazer se vazar"],
          ["lupa", "Revisão", "melhora sempre"],
        ],
      },
      {
        t: "A lista do parceiro entra?",
        jeito: "programa",
        txt: "A clínica recebeu de um laboratório parceiro uma lista de pacientes. O programa de privacidade vale para ela?",
        op: ["Não entra", "Entra"],
        ok: 1,
        sim: "Se está <b>sob o controle da clínica</b>, entra, venha de onde vier.",
        nao: "A origem não importa. Os dados estão com a clínica, então o programa <b>vale para eles também</b>.",
        d: [
          "caminho",
          [
            ["=laboratório", "manda a lista"],
            ["hospital", "a clínica"],
          ],
        ],
      },
      {
        t: "Quando é preciso avisar?",
        jeito: "avisar",
        txt: "Só se avisa quando há <b>risco ou dano relevante</b>: por exemplo, com dados sensíveis, financeiros, de crianças ou idosos, senhas ou em larga escala.",
        bt: "A quem e em quanto tempo?",
        d: [
          "compara",
          ["=1 nome", "sem risco", "um nome digitado errado", "só registra"],
          ["cad", "com risco", "senhas copiadas", "avisa"],
        ],
      },
      {
        t: "Três dias úteis, dois avisos",
        jeito: "prazo",
        txt: "Havendo risco relevante, o controlador avisa a <b>ANPD</b> e o <b>titular</b> em até <b>3 dias úteis</b>, contados de quando soube que dados pessoais foram afetados.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["hospital", "a clínica soube"],
            ["escudo", "avisa a ANPD"],
            ["velho", "avisa o paciente"],
          ],
          "3 dias úteis para os dois",
        ],
      },
      {
        t: "A clínica avisa quem?",
        jeito: "prazo",
        txt: "Um invasor copiou as senhas dos pacientes no site da clínica. O risco é relevante.",
        op: ["Só a ANPD", "A ANPD e os pacientes"],
        ok: 1,
        sim: "São <b>dois avisos</b>: à autoridade e a quem foi afetado.",
        nao: "Avisar só a ANPD deixa o paciente sem trocar a senha. São <b>os dois</b>.",
        d: [
          "caminho",
          [
            ["pc", "o site"],
            ["golpista", "as senhas"],
          ],
        ],
      },
      {
        t: "Sem vazar também dá problema",
        jeito: "dano",
        txt: "Meses depois, a secretária vende a lista de telefones. Nada vazou por invasão, mas já há <b>dano</b>, e pode haver indenização. A clínica precisa <b>provar</b> que seguiu a regra: é a prestação de contas.",
        bt: "Ver as questões",
        d: [
          "frases",
          ["<mark>Vendeu</mark> a lista sem poder.", "não vazou, mas violou"],
          ["Tenho <mark>registro</mark> do que fiz.", "prestação de contas"],
        ],
      },
      {
        real: "medidas",
        arte: liga(["técnicas", LI, "no sistema", VE], ["administrativas", AM, "nas pessoas", VE]),
        por: "As medidas seguem padrões de segurança e de boas práticas e acompanham a <b>evolução técnica</b>.",
      },
      {
        real: "governa",
        arte: liga(["coletou", LI, "entra", VE], ["recebeu", AM, "entra também", VE]),
        por: "O programa vale para <b>todo o conjunto</b> de dados sob controle, venha de onde vier.",
      },
      {
        real: "resposta",
        arte: liga(["programa", LI, "plano de resposta", VE]),
        por: "O programa de governança precisa ter <b>plano de resposta a incidentes</b>.",
      },
    ],
    jeitos: {
      medidas: [
        [
          {
            t: "É como proteger a casa",
            txt: "A <b>fechadura</b> é técnica. O combinado de <b>não emprestar a chave</b> é administrativo.",
            d: [
              "compara",
              ["chave", "fechadura", "impede a entrada", "técnica"],
              ["grupo", "combinado", "cada um faz a sua parte", "administrativa"],
            ],
          },
        ],
        [
          {
            t: "Está no sistema?",
            txt: "Senha, criptografia, cópia: <b>técnica</b>.",
            bt: "E o resto?",
            d: ["frases", ["O sistema <mark>pede senha</mark>.", "técnica"]],
          },
          {
            t: "Está nas pessoas?",
            txt: "Treino, regra, permissão: <b>administrativa</b>.",
            d: ["frases", ["Só o Caio <mark>pode ver</mark> a lista.", "administrativa"]],
          },
        ],
      ],
      programa: [
        [
          {
            t: "É como a regra da cozinha",
            txt: "Lavar as mãos vale para <b>toda comida</b>, a comprada e a que ganhou.",
            d: [
              "lista",
              ["bolo", "Feita aqui", "a regra vale"],
              ["env", "Que chegou de fora", "a regra vale também"],
            ],
          },
        ],
        [
          {
            t: "Os dados estão com você?",
            txt: "Se sim, o programa <b>vale para eles</b>.",
            bt: "Mesmo se outro coletou?",
            d: ["frases", ["Lista <mark>que veio do parceiro</mark>", "vale"]],
          },
          {
            t: "Tem plano para o pior?",
            txt: "Todo programa diz <b>quem faz o quê</b> se der errado.",
            d: ["frases", ["Vazou? <mark>Caio desliga, Paula avisa.</mark>"]],
          },
        ],
      ],
      avisar: [
        [
          {
            t: "É como o corte no dedo",
            txt: "Um arranhão você lava. Um corte fundo, você <b>corre ao médico</b>.",
            d: [
              "compara",
              ["=arranhão", "leve", "não muda a vida", "registra"],
              ["coracao", "sério", "pode causar dano", "avisa"],
            ],
          },
        ],
        [
          {
            t: "Pode ferir direitos da pessoa?",
            txt: "Golpe, discriminação, perda de dinheiro.",
            bt: "E que dado era?",
            d: ["frases", ["Dá para <mark>aplicar golpe</mark> com isso?", "dano relevante"]],
          },
          {
            t: "É um dado delicado?",
            txt: "Sensível, de criança ou idoso, financeiro, senha, sigiloso ou em <b>larga escala</b>.",
            d: ["frases", ["Vazaram <mark>senhas e cartões</mark>.", "avisa"]],
          },
        ],
      ],
      prazo: [
        [
          {
            t: "É como o alarme de incêndio",
            txt: "Toca para os <b>bombeiros</b> e para <b>quem está no prédio</b>. Os dois, e logo.",
            d: [
              "caminho",
              [
                ["extintor", "o incêndio"],
                ["escudo", "bombeiros"],
                ["grupo", "moradores"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quando começa a contar?",
            txt: "Quando o controlador <b>fica sabendo</b> que dados pessoais foram afetados.",
            bt: "E até quando?",
            d: ["frases", ["Soube <mark>na segunda</mark>.", "começa a contar"]],
          },
          {
            t: "Três dias úteis",
            txt: "Fim de semana e feriado não contam. Dá para <b>completar</b> as informações depois.",
            bt: "Para quem?",
            d: ["frases", ["Avisa <mark>até quinta</mark>."]],
          },
          {
            t: "ANPD e titular",
            txt: "Para o cliente, em <b>linguagem simples</b> e, se der, direto com ele.",
            d: ["frases", ["Oi, Seu Jorge. <mark>Troque a sua senha.</mark>", "aviso simples"]],
          },
        ],
      ],
      dano: [
        [
          {
            t: "É como o barulho do vizinho",
            txt: "Ninguém invadiu a sua casa, mas <b>incomodou</b>. Dano não é só invasão.",
            d: [
              "compara",
              ["golpista", "vazou", "alguém de fora pegou", "dano"],
              ["voz", "usou errado", "a própria empresa abusou", "também é dano"],
            ],
          },
        ],
        [
          {
            t: "Seguiu a lei?",
            txt: "Se usou sem poder, já <b>violou</b>.",
            bt: "E se seguiu?",
            d: ["frases", ["Coletou <mark>escondido</mark>.", "violou"]],
          },
          {
            t: "Consegue provar?",
            txt: "Guarde registros e mostre que a medida <b>funciona</b>.",
            d: ["frases", ["Aqui está <mark>o relatório</mark>.", "prova"]],
          },
        ],
      ],
    },
    reais: {
      medidas: { jeito: "medidas" },
      governa: { jeito: "programa", dicas: ["instituídos"] },
      resposta: { jeito: "programa", dicas: ["remediação"] },
      semvaza: { jeito: "dano", dicas: ["patrimonial"] },
      demonstra: { jeito: "dano", dicas: ["eficazes"] },
      t_doisprazo: { jeito: "prazo" },
    },
    porques: {
      semvaza: "O dano pode vir de qualquer tratamento <b>fora da lei</b>, não só de vazamento.",
      demonstra: "Não basta cumprir: é preciso <b>provar</b> que cumpre e que funciona.",
      t_doisprazo: "O prazo é o mesmo para a ANPD e para o titular: <b>3 dias úteis</b>.",
    },
  },

  {
    id: "publico",
    nome: "Governo e outros países",
    capa: [["predio", "=?"], "aluna2", "beto"],
    depois: "incidente",
    chaves: [
      "Proteção de dados e ambiente digital|Proteção de dados no setor público",
      "Proteção de dados e ambiente digital|Transferência internacional de dados",
    ],
    revisao: ["telebras", "concorre", "defora"],
    fontes: [
      ["LGPD, arts. 3º, 4º, 23 a 30 e 33 a 36", LGPD],
      [
        "Resolução CD/ANPD 19/2024, sobre transferência internacional",
        "https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024",
      ],
    ],
    passos: () => [
      {
        t: "O governo também segue a LGPD?",
        blocos: [
          "Segue. Só que a justificativa costuma ser outra: a <b>política pública</b>. E há regra para mandar dados a outro país.",
          "A banca diz que o governo está livre da lei, ou que mandar dados para fora é sempre proibido.",
          "Política pública é um programa do governo, como vacina ou bolsa. Base legal é o motivo que permite usar o dado.",
        ],
        bt: "Começar pelo governo",
      },
      {
        t: "Para servir ao público",
        jeito: "politica",
        txt: "A prefeitura cadastra Dona Rosa para a vacina. O governo usa dados para <b>executar políticas públicas</b> previstas em lei, regulamento, contrato ou convênio. Não precisa de consentimento, mas segue <b>todos os princípios</b>.",
        bt: "E passar para outro órgão?",
        d: [
          "caminho",
          [
            ["aluna2", "Rosa se cadastra"],
            ["predio", "a prefeitura"],
            ["coracao", "a vacina"],
          ],
        ],
      },
      {
        t: "Um órgão passa para outro",
        jeito: "partilha",
        txt: "A prefeitura passa o cadastro ao posto de saúde. É o <b>uso compartilhado</b>, em formato <b>interoperável</b>, que o outro sistema lê. Para empresas, em regra, <b>não pode</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["predio+ok", "outro órgão", "para política pública", "pode"],
          ["loja+x", "uma empresa", "só nas exceções da lei", "em regra, não"],
        ],
      },
      {
        t: "Pode passar à farmácia?",
        jeito: "partilha",
        txt: "Uma farmácia pede à prefeitura a lista dos cadastrados na vacina para mandar propaganda.",
        op: ["Pode", "Não pode"],
        ok: 1,
        sim: "Propaganda não é política pública, e a lei <b>veda</b> passar a base a empresas, salvo exceções.",
        nao: "Rosa deu o dado ao governo para um <b>serviço público</b>. Propaganda não está nas exceções.",
        d: [
          "caminho",
          [
            ["predio", "a prefeitura"],
            ["loja", "a farmácia"],
          ],
        ],
      },
      {
        t: "Empresa estatal: depende",
        jeito: "estatal",
        txt: "A empresa de ônibus da cidade é do governo (<b>empresa pública</b> ou <b>sociedade de economia mista</b>). Se <b>concorre no mercado</b>, é tratada como empresa privada. Se está <b>executando política pública</b>, como governo.",
        bt: "E mandar para outro país?",
        d: [
          "compara",
          ["loja", "concorrendo", "vende como as outras", "regra privada"],
          ["predio", "política pública", "faz o papel do Estado", "regra pública"],
        ],
      },
      {
        t: "Mandar dados para fora",
        jeito: "fora",
        txt: "Mandar dados daqui para outro país ou organismo internacional é <b>transferência internacional</b>. Pode, se lá houver proteção <b>adequada</b>, com <b>garantias</b> (cláusulas no contrato) ou consentimento <b>específico</b>, entre outros casos.",
        bt: "E dados que só passam?",
        d: [
          "lista",
          ["escudo", "País adequado", "a ANPD reconhece"],
          ["doc", "Garantias", "cláusulas no contrato"],
          ["=sim", "Consentimento", "específico e em destaque"],
        ],
      },
      {
        t: "Dado de fora, sem uso aqui",
        jeito: "passa",
        txt: "A LGPD <b>não se aplica</b> ao dado que vem de outro país e não é compartilhado com agentes daqui, se o país de origem tiver proteção adequada.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["=país A", "sai de lá"],
            ["pc", "só passa aqui"],
            ["=país A", "volta"],
          ],
        ],
      },
      {
        t: "É transferência internacional?",
        jeito: "fora",
        txt: "A prefeitura contratou uma empresa de outro país para guardar lá os cadastros dos moradores.",
        op: ["É", "Não é"],
        ok: 0,
        sim: "Alguém daqui <b>enviou</b> os dados para lá fora. Precisa de um dos mecanismos da lei.",
        nao: "Quem está aqui mandou para quem está lá. Isso <b>é</b> transferência, mesmo sendo só para guardar.",
        d: [
          "caminho",
          [
            ["predio", "a prefeitura"],
            ["servidor", "empresa lá fora"],
          ],
        ],
      },
      {
        real: "polpub",
        arte: liga(["política pública", LI, "pode tratar", VE]),
        por: "A lei permite tratar dados para <b>executar políticas públicas</b> previstas em lei, contrato ou convênio.",
      },
      {
        real: "interop",
        arte: liga(["um órgão", LI, "guarda", VE], ["outro órgão", AM, "consegue ler", VE]),
        por: "A lei manda manter os dados em formato <b>interoperável e estruturado</b>, para o uso compartilhado.",
      },
      {
        real: "adequado",
        arte: liga(["proteção adequada", LI, "pode", VE]),
        por: "País com proteção <b>adequada</b> à LGPD é a primeira hipótese permitida.",
      },
    ],
    jeitos: {
      politica: [
        [
          {
            t: "É como o posto de saúde",
            txt: "Ele não pede licença para anotar a vacina: é o <b>trabalho dele</b>. Mas não pode anotar além do necessário.",
            d: [
              "compara",
              ["=vacina+ok", "serve ao serviço", "data e dose", "pode"],
              ["=religião+x", "não serve", "sobra", "não pode"],
            ],
          },
        ],
        [
          {
            t: "Há uma política pública?",
            txt: "Precisa estar em lei, regulamento, contrato ou convênio.",
            bt: "E os princípios?",
            d: ["frases", ["Vacina: <mark>está na lei</mark>.", "pode"]],
          },
          {
            t: "Continuam valendo",
            txt: "Necessidade, segurança, transparência: ninguém é <b>dispensado</b>.",
            d: ["frases", ["Só o <mark>necessário</mark>.", "vale para o governo também"]],
          },
        ],
      ],
      partilha: [
        [
          {
            t: "É como a receita que outro médico lê",
            txt: "A letra tem de ser <b>legível</b>. E a receita não vai para a loja.",
            d: [
              "compara",
              ["doc+ok", "legível", "o outro lê e usa", "interoperável"],
              ["loja+x", "para a loja", "não é saúde", "não vai"],
            ],
          },
        ],
        [
          {
            t: "Quem recebe?",
            txt: "Outro órgão, com finalidade <b>específica</b> de política pública: pode.",
            bt: "E se for empresa?",
            d: ["frases", ["Saúde passa <mark>para Educação</mark>.", "finalidade pública"]],
          },
          {
            t: "Em regra, vedado",
            txt: "Só nas exceções, como quando a empresa <b>executa</b> o serviço público.",
            d: ["frases", ["Prefeitura passa <s>para propaganda</s>.", "vedado"]],
          },
        ],
      ],
      estatal: [
        [
          {
            t: "É como o carteiro com dois uniformes",
            txt: "Vendendo no mercado, é <b>loja</b>. Cumprindo missão do governo, é <b>governo</b>.",
            d: [
              "compara",
              ["loja", "na loja", "concorre com as outras", "privada"],
              ["env", "na missão", "política pública", "governo"],
            ],
          },
        ],
        [
          {
            t: "Ela disputa clientes?",
            txt: "Então recebe o mesmo tratamento das <b>empresas privadas</b>.",
            bt: "E se for política pública?",
            d: ["frases", ["O banco estatal <mark>vende cartão</mark>.", "como privada"]],
          },
          {
            t: "Está executando política pública?",
            txt: "Então segue as regras do <b>poder público</b>.",
            d: ["frases", ["O banco estatal <mark>paga o benefício</mark>.", "como governo"]],
          },
        ],
      ],
      fora: [
        [
          {
            t: "É como mandar um filho em viagem",
            txt: "Você quer saber se o lugar é <b>seguro</b>. Se não sabe, exige um <b>contrato</b>.",
            d: [
              "compara",
              ["escudo", "lugar seguro", "protege como aqui", "país adequado"],
              ["doc", "com contrato", "promessa por escrito", "garantias"],
            ],
          },
        ],
        [
          {
            t: "Alguém daqui mandou para lá?",
            txt: "Então é <b>transferência</b>. Se a empresa de fora coletou direto de você, não é.",
            bt: "É permitida?",
            d: ["frases", ["A prefeitura <mark>enviou</mark> ao servidor de fora.", "transferência"]],
          },
          {
            t: "O país protege bem?",
            txt: "A <b>ANPD</b> reconhece quais têm proteção adequada.",
            bt: "E se não?",
            d: ["frases", ["País <mark>adequado</mark>", "pode"]],
          },
          {
            t: "Use uma garantia",
            txt: "Cláusulas-padrão, cláusulas específicas, regras globais do grupo, selo ou certificado.",
            d: ["frases", ["Contrato com <mark>cláusulas-padrão</mark>", "pode"]],
          },
        ],
      ],
      passa: [
        [
          {
            t: "É como a escala do avião",
            txt: "A mala é de outro país e <b>não sai do aeroporto</b>. A alfândega daqui não abre.",
            d: [
              "caminho",
              [
                ["=lá", "embarca"],
                ["=escala", "só passa"],
                ["=lá", "desembarca"],
              ],
            ],
          },
        ],
        [
          {
            t: "O dado foi coletado aqui?",
            txt: "Se foi, a LGPD <b>vale</b>.",
            bt: "E se veio de fora?",
            d: ["frases", ["Coletado <mark>no Brasil</mark>", "LGPD vale"]],
          },
          {
            t: "Alguém daqui usou?",
            txt: "Se não houve compartilhamento com agente daqui e o país de origem protege bem, <b>não se aplica</b>.",
            d: ["frases", ["Só <mark>passou</mark> pelo servidor.", "fora da LGPD"]],
          },
        ],
      ],
    },
    reais: {
      polpub: { jeito: "politica", dicas: ["congêneres"] },
      interop: { jeito: "partilha" },
      adequado: { jeito: "fora" },
      telebras: { jeito: "politica", dicas: ["dispensada"] },
      concorre: { jeito: "estatal" },
      defora: { jeito: "passa", dicas: ["proveniência"] },
    },
    porques: {
      telebras: "Princípio vale para <b>todos</b>: governo, estatal e empresa.",
      concorre: "Se concorre com empresas privadas, segue a <b>mesma regra</b> delas.",
      defora: "O dado não é compartilhado aqui, e o país de origem protege bem. A LGPD <b>não se aplica</b>.",
    },
  },

  {
    id: "anpd",
    nome: "Quem fiscaliza tudo isso",
    capa: [["escudo", "=ANPD"], "aluna1", "caio"],
    depois: "publico",
    chaves: [
      "Proteção de dados e ambiente digital|ANPD: competências e atuação",
      "Proteção de dados e ambiente digital|Regimento interno da ANPD (Resolução 36/2026)",
      "Proteção de dados e ambiente digital|Fiscalização e sanções",
    ],
    revisao: ["anpdcriou", "multadia", "segpub"],
    fontes: [
      ["LGPD, arts. 52 a 58", LGPD],
      [
        "Resolução CD/ANPD 4/2023, sobre as sanções",
        "https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-4-de-24-de-fevereiro-de-2023-466146077",
      ],
      [
        "Regimento Interno, Resolução CD/ANPD 36/2026 (cópia do texto)",
        "https://higa.me/notas/normas/regimento-interno-anpd",
      ],
    ],
    nota: "O regimento novo vale a partir de 02/01/2027. As provas antigas dizem Autoridade; hoje o nome é Agência Nacional de Proteção de Dados.",
    passos: () => [
      {
        t: "O lugar onde você quer trabalhar",
        blocos: [
          "A ANPD é a agência que cuida da proteção de dados no país.",
          "É o seu concurso: a banca vai perguntar o que ela é, quem manda e que castigo ela aplica.",
          "Autarquia é um órgão com vida própria, separado do ministério. Sanção é punição.",
        ],
        bt: "Conhecer a casa",
      },
      {
        t: "Uma agência com autonomia",
        jeito: "casa",
        txt: "Nina quer trabalhar lá. A ANPD é uma <b>autarquia de natureza especial</b>, com autonomia técnica e decisória e patrimônio próprio. Sede no <b>Distrito Federal</b>, atuação no país todo.",
        bt: "O que ela faz?",
        d: [
          "caminho",
          [
            ["escudo", "a ANPD"],
            ["predio", "sede no DF"],
            ["grupo", "o país todo"],
          ],
        ],
      },
      {
        t: "Três leis na mesma mesa",
        jeito: "leis",
        txt: "Nina descobre que a ANPD cuida da <b>LGPD</b>, do <b>ECA Digital</b> e dos deveres das plataformas no <b>Marco Civil</b>. Edita normas, orienta, fiscaliza e pune. Uso <b>só</b> para segurança pública ou defesa nacional fica <b>fora da LGPD</b>.",
        bt: "Quem manda lá dentro?",
        d: [
          "lista",
          ["crach", "LGPD", "dados pessoais"],
          ["grupo", "ECA Digital", "crianças e adolescentes"],
          ["wifi", "Marco Civil", "usuários da internet"],
        ],
      },
      {
        t: "Cinco decidem, um conselho opina",
        jeito: "mando",
        txt: "Quem manda lá é o <b>Conselho Diretor</b>, o órgão máximo: <b>5 diretores</b>, contando o presidente. Empate? O Diretor-Presidente desempata: é o <b>voto de qualidade</b>. Já o <b>CNPD</b>, conselho de governo e sociedade, só <b>opina</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=5", "Conselho Diretor", "decide em última instância", "manda"],
          ["voz", "CNPD", "sociedade e governo", "opina"],
        ],
      },
      {
        t: "Empatou a votação. E agora?",
        jeito: "mando",
        txt: "Na primeira reunião que Nina acompanha, o Conselho Diretor fica dividido em um recurso.",
        op: ["O CNPD decide", "O presidente desempata"],
        ok: 1,
        sim: "O Diretor-Presidente tem o <b>voto de qualidade</b>. O CNPD só opina.",
        nao: "O CNPD é consultivo. Quem desempata é o <b>Diretor-Presidente</b>, com voto de qualidade.",
        d: ["compara", ["=5", "Conselho Diretor", "", ""], ["voz", "CNPD", "", ""]],
      },
      {
        t: "O castigo cresce aos poucos",
        jeito: "castigo",
        txt: "Uma loja expôs dados de clientes. O castigo vai de <b>advertência</b> a <b>proibição</b> de tratar dados, sempre com defesa. As mais pesadas só vêm <b>depois</b> de outra sanção.",
        bt: "E a multa?",
        d: [
          "lista",
          ["voz", "Advertência", "com prazo para corrigir"],
          ["=multa", "Multa", "simples ou diária"],
          ["=bloqueio", "Bloqueio ou eliminação", "dos dados da infração"],
          ["errado", "Suspensão ou proibição", "só depois de outra sanção"],
        ],
      },
      {
        t: "Dois números para guardar",
        jeito: "multa",
        txt: "Multa simples: até <b>2%</b> do faturamento, com teto de <b>R$ 50 milhões por infração</b>. A diária respeita o <b>mesmo teto</b>. Órgão público <b>não leva multa</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=2%", "do faturamento", "da empresa no Brasil", "até 2%"],
          ["=50 mi", "o teto", "por infração", "não passa disso"],
        ],
      },
      {
        t: "A prefeitura pode ser multada?",
        jeito: "multa",
        txt: "Agora o caso é outro: uma prefeitura expôs na internet dados de moradores. A ANPD pode multar?",
        op: ["Pode", "Não pode"],
        ok: 1,
        sim: "Órgão público recebe advertência, bloqueio, suspensão, mas <b>não multa</b>.",
        nao: "Pela LGPD, a multa é para <b>empresas</b>. O órgão público recebe as outras sanções.",
        d: [
          "caminho",
          [
            ["escudo", "a ANPD"],
            ["predio", "a prefeitura"],
          ],
        ],
      },
      {
        real: "anpdautarq",
        arte: liga(["autarquia especial", LI, "autonomia", VE], ["sede", AM, "Distrito Federal", VE]),
        por: "É a descrição da lei: <b>autarquia especial</b>, com autonomia, patrimônio próprio e sede no DF.",
      },
      {
        real: "anpdcinco",
        arte: liga(["Conselho Diretor", LI, "5 diretores", VE]),
        por: "São <b>5 diretores</b>, e o presidente já está na conta.",
      },
      {
        real: "multacinco",
        arte: liga(["na lei", LI, "até 2%", VE], ["no item", AM, "5%", CO]),
        por: "O percentual está trocado: é até <b>2%</b>, não 5%. O teto está certo.",
      },
    ],
    jeitos: {
      casa: [
        [
          {
            t: "É como o juiz de futebol",
            txt: "Ele é pago pela federação, mas <b>apita sozinho</b>. Ninguém do time manda no apito.",
            d: [
              "compara",
              ["escudo", "a ANPD", "decide pela técnica", "autonomia"],
              ["predio", "o ministério", "não manda na decisão", "separado"],
            ],
          },
        ],
        [
          {
            t: "O que ela é?",
            txt: "<b>Autarquia de natureza especial</b>, uma agência.",
            bt: "O que ela tem?",
            d: ["frases", ["<mark>Autarquia especial</mark>"]],
          },
          {
            t: "Autonomia e patrimônio",
            txt: "Funcional, técnica, decisória, administrativa e financeira.",
            bt: "Onde fica?",
            d: ["frases", ["Decide <mark>sozinha</mark>, com bens <mark>próprios</mark>."]],
          },
          {
            t: "No Distrito Federal",
            txt: "A sede e o foro ficam lá. Ela pode criar unidades regionais.",
            d: ["frases", ["Sede: <mark>Distrito Federal</mark>"]],
          },
        ],
      ],
      leis: [
        [
          {
            t: "É como o guarda de três praças",
            txt: "Em cada praça há uma placa com regras. O guarda é <b>o mesmo</b>.",
            d: [
              "lista",
              ["=praça 1", "LGPD", "dados pessoais"],
              ["=praça 2", "ECA Digital", "crianças e adolescentes"],
              ["=praça 3", "Marco Civil", "deveres das plataformas"],
            ],
          },
        ],
        [
          {
            t: "O assunto é dado pessoal?",
            txt: "LGPD: a ANPD orienta, regula, fiscaliza e pune.",
            bt: "Fica algo de fora?",
            d: ["frases", ["Loja vendeu <mark>dados</mark>.", "ANPD"]],
          },
          {
            t: "Segurança pública e defesa",
            txt: "Uso <b>só</b> para isso fica fora da LGPD.",
            bt: "E os outros dois?",
            d: ["frases", ["Defesa nacional", "fora da LGPD"]],
          },
          {
            t: "Criança e plataforma",
            txt: "Entraram depois, com o <b>ECA Digital</b> e os decretos de 2026.",
            d: ["frases", ["Rede social e <mark>criança</mark>", "ANPD também"]],
          },
        ],
      ],
      mando: [
        [
          {
            t: "É como a diretoria do prédio",
            txt: "Os cinco síndicos <b>votam</b>. Os moradores dão <b>opinião</b>.",
            d: [
              "compara",
              ["=votam", "a diretoria", "cinco pessoas", "decide"],
              ["grupo", "os moradores", "dão ideias", "opinam"],
            ],
          },
        ],
        [
          {
            t: "Quem decide?",
            txt: "O <b>Conselho Diretor</b>: cinco, com o presidente dentro da conta.",
            bt: "E se empatar?",
            d: ["frases", ["4 diretores <mark>+ 1 presidente</mark> = 5"]],
          },
          {
            t: "O presidente desempata",
            txt: "É o <b>voto de qualidade</b>.",
            bt: "E o CNPD?",
            d: ["frases", ["2 a 2: <mark>presidente</mark> desempata"]],
          },
          {
            t: "Só opina",
            txt: "É o conselho <b>consultivo</b>, com gente do governo e da sociedade.",
            d: ["frases", ["CNPD <s>decide</s> <mark>sugere</mark>"]],
          },
        ],
      ],
      castigo: [
        [
          {
            t: "É como os cartões do jogo",
            txt: "Primeiro a conversa, depois o amarelo, e só então a <b>expulsão</b>.",
            d: [
              "caminho",
              [
                ["voz", "conversa"],
                ["=amarelo", "multa ou bloqueio"],
                ["=vermelho", "suspensão"],
              ],
            ],
          },
        ],
        [
          {
            t: "Houve defesa?",
            txt: "Ninguém é punido sem processo e sem poder <b>se defender</b>.",
            bt: "Como ela escolhe?",
            d: [
              "caminho",
              [
                ["doc", "o processo"],
                ["voz", "a defesa"],
              ],
            ],
          },
          {
            t: "Pesa a gravidade",
            txt: "A infração é <b>leve, média ou grave</b>. Contam a boa-fé, a reincidência e a ajuda.",
            bt: "E as mais duras?",
            d: [
              "lista",
              ["=leve", "Leve", "o que sobra"],
              ["=média", "Média", "afeta direitos"],
              ["=grave", "Grave", "e ainda pega muita gente"],
            ],
          },
          {
            t: "Só depois de outra",
            txt: "Suspender ou proibir exige que já tenha havido multa, publicização, bloqueio ou eliminação <b>no mesmo caso</b>.",
            d: ["frases", ["Multa <mark>antes</mark>, suspensão depois."]],
          },
        ],
      ],
      multa: [
        [
          {
            t: "É como a conta com limite",
            txt: "Você paga uma parte do que gastou, mas nunca <b>mais que o limite</b>.",
            d: [
              "caminho",
              [
                ["=até 2%", "do faturamento"],
                ["=50 mi", "é o limite"],
              ],
            ],
          },
        ],
        [
          {
            t: "Que porcentagem?",
            txt: "Até <b>2%</b>. No ECA Digital é até 10%: não confunda.",
            bt: "E o teto?",
            d: ["frases", ["LGPD: até <mark>2%</mark>"]],
          },
          {
            t: "Cinquenta milhões por infração",
            txt: "Vale para a simples e para a <b>diária</b>.",
            bt: "E o governo?",
            d: ["frases", ["Teto: <mark>R$ 50 milhões</mark>"]],
          },
          {
            t: "Órgão público não paga multa",
            txt: "Mas pode receber advertência, bloqueio, suspensão e as outras.",
            d: ["frases", ["Prefeitura <s>multa</s> <mark>advertência</mark>"]],
          },
        ],
      ],
    },
    reais: {
      anpdautarq: { jeito: "casa" },
      anpdcinco: { jeito: "mando" },
      multacinco: { jeito: "multa", dicas: ["conglomerado"] },
      anpdcriou: { jeito: "leis", dicas: ["atribuições"] },
      multadia: { jeito: "multa" },
      segpub: { jeito: "leis", dicas: ["zelar"] },
    },
    porques: {
      anpdcriou: "Fiscalizar e aplicar sanções é tarefa da <b>ANPD</b>. A LGPD a criou.",
      multadia: "A multa diária existe e respeita o <b>mesmo teto</b> de R$ 50 milhões.",
      segpub: "Tratamento só para segurança pública ou defesa fica <b>fora da LGPD</b>. A lei não exige esse aviso.",
    },
  },

  {
    id: "crianca",
    nome: "Criança não é cliente comum",
    capa: [["fone", "=10 anos"], "aluna2", "aluna1"],
    depois: "anpd",
    chaves: [
      "Proteção de dados e ambiente digital|Proteção integral e melhor interesse da criança",
      "Proteção de dados e ambiente digital|Direitos de crianças e adolescentes no ambiente digital",
      "Proteção de dados e ambiente digital|Dados pessoais de crianças e adolescentes",
      "Proteção de dados e ambiente digital|ECA Digital (Lei 15.211 e Decreto 12.880): a quem se aplica",
    ],
    revisao: ["t_provavel", "t_melhor", "t_condicao"],
    fontes: [
      ["LGPD, art. 14", LGPD],
      ["ECA Digital, Lei 15.211/2025, arts. 1º a 5º", ECADIG],
      ["ECA, Lei 8.069/1990, art. 2º", "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm"],
    ],
    passos: () => [
      {
        t: "O joguinho que a Duda quer",
        blocos: [
          "É a proteção especial de crianças e adolescentes na internet: na <b>LGPD</b> e no <b>ECA Digital</b>, que vale desde 17/03/2026.",
          "A lei é nova e está no seu edital. A banca gosta de trocar “um dos pais” por “os dois”.",
          "Consentimento é um “sim” livre e informado. A ANPD fiscaliza as duas leis.",
        ],
        bt: "Ver quem é criança",
      },
      {
        t: "Criança ou adolescente?",
        jeito: "idade",
        txt: "Duda tem 10 anos: é <b>criança</b>, até <b>12 anos incompletos</b>. O irmão Léo tem 15: é <b>adolescente</b>, de <b>12 a 18</b>.",
        bt: "O que guia as decisões?",
        d: [
          "compara",
          ["aluna", "Duda, 10", "até 12 incompletos", "criança"],
          ["jovem", "Léo, 15", "de 12 a 18", "adolescente"],
        ],
      },
      {
        t: "Primeiro, o bem dela",
        jeito: "melhor",
        txt: "Na dúvida, vence o que é melhor para Duda: é o <b>melhor interesse</b>. A <b>proteção integral</b> inclui privacidade, segurança, saúde, acesso à informação e participação.",
        bt: "E a quem a lei se aplica?",
        d: [
          "lista",
          ["escudo", "Proteger", "privacidade, segurança e saúde"],
          ["olho", "Informar", "acesso à informação"],
          ["grupo", "Participar", "voz e convivência"],
        ],
      },
      {
        t: "Feito para criança ou só atraente",
        jeito: "alcance",
        txt: "O ECA Digital vale para o que é <b>direcionado</b> a crianças e adolescentes, como o jogo da Duda, ou de <b>acesso provável</b> por eles. Não importa o país da empresa.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["casa", "direcionado", "feito para eles", "entra"],
          ["fone", "acesso provável", "atrai, é fácil e tem risco", "entra também"],
        ],
      },
      {
        t: "O ECA Digital alcança a rede?",
        jeito: "alcance",
        txt: "A rede que Léo usa é de outro país e diz ser só para adultos, mas muitos adolescentes entram com facilidade.",
        op: ["Não", "Sim"],
        ok: 1,
        sim: "O <b>acesso é provável</b>, e a sede da empresa não importa.",
        nao: "Dizer que é para adultos não basta. Se o acesso é <b>provável</b>, a lei alcança.",
        d: [
          "caminho",
          [
            ["jovem", "Léo entra"],
            ["fone", "a rede social"],
          ],
        ],
      },
      {
        t: "Dados de criança: um dos pais basta",
        jeito: "pais",
        txt: "Usar dados de criança <b>não é proibido</b>, mas tem de ser no melhor interesse dela. O consentimento é <b>específico, em destaque</b>, de <b>pelo menos um</b> dos pais ou do responsável.",
        bt: "Existe exceção?",
        d: [
          "caminho",
          [
            ["aluna2", "a mãe autoriza"],
            ["aluna", "dados da Duda"],
          ],
        ],
      },
      {
        t: "Duas exceções e uma proibição",
        jeito: "semsim",
        txt: "Sem consentimento, só para <b>contatar os pais</b>, uma vez e sem guardar, ou para <b>proteger</b> a criança. E o jogo não pode exigir dado <b>além do necessário</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["fone", "Falar com os pais", "uma vez, sem guardar"],
          ["escudo", "Proteger a criança", "sem passar a terceiros"],
          ["=endereço?+x", "Pedir demais para jogar", "proibido"],
        ],
      },
      {
        t: "O jogo pode exigir o endereço?",
        jeito: "semsim",
        txt: "Para deixar Duda brincar, o jogo exige que ela escreva onde mora. O jogo não usa o endereço para nada.",
        op: ["Pode", "Não pode"],
        ok: 1,
        sim: "O dado não é necessário para jogar. A lei <b>veda</b> essa condição.",
        nao: "Só pode exigir o <b>estritamente necessário</b> para a atividade. Endereço não é.",
        d: [
          "caminho",
          [
            ["fone", "o jogo"],
            ["casa", "onde ela mora"],
          ],
        ],
      },
      {
        real: "coletacri",
        arte: liga(["regra", LI, "consentimento", VE], ["exceção", AM, "contatar os pais", VE]),
        por: "Há exceção: <b>contatar os pais</b>, uma única vez e <b>sem armazenar</b>, ou proteger a criança.",
      },
      {
        real: "ambospais",
        arte: liga(["na lei", LI, "pelo menos um", VE], ["no item", AM, "ambos", CO]),
        por: "São dois exageros: não é proibido, e basta <b>pelo menos um</b> dos pais.",
      },
      {
        real: "ambospais2",
        arte: liga(["na lei", LI, "pelo menos um", VE], ["no item", AM, "ambos", CO]),
        por: "A lei pede o consentimento de <b>pelo menos um</b> dos pais ou do responsável.",
      },
    ],
    jeitos: {
      idade: [
        [
          {
            t: "É como a altura no brinquedo do parque",
            txt: "Há uma linha pintada. Antes dela, <b>criança</b>. Depois dela, <b>adolescente</b>.",
            d: [
              "caminho",
              [
                ["=11", "criança"],
                ["=12", "a linha"],
                ["=17", "adolescente"],
              ],
            ],
          },
        ],
        [
          {
            t: "Já fez 12?",
            txt: "Se não fez, é <b>criança</b>.",
            bt: "E se fez?",
            d: ["frases", ["11 anos e 11 meses", "criança"]],
          },
          { t: "Já fez 18?", txt: "Se ainda não, é <b>adolescente</b>.", d: ["frases", ["17 anos", "adolescente"]] },
        ],
      ],
      melhor: [
        [
          {
            t: "É como escolher o lanche do filho",
            txt: "Não é só proibir o doce. É dar o que faz <b>bem</b>, e deixar que ele <b>opine</b>.",
            d: [
              "compara",
              ["escudo", "proteger", "evitar o que machuca", "cuidado"],
              ["voz", "ouvir", "deixar participar", "respeito"],
            ],
          },
        ],
        [
          {
            t: "Quem ganha com a decisão?",
            txt: "Se é só a empresa, está <b>errado</b>.",
            bt: "E como escolher?",
            d: ["frases", ["É bom <mark>para a criança</mark>?"]],
          },
          {
            t: "Proteger sem trancar",
            txt: "Ela tem direito de <b>acessar</b> a internet com segurança.",
            d: ["frases", ["<s>Proibir tudo</s> <mark>Acesso seguro</mark>"]],
          },
        ],
      ],
      alcance: [
        [
          {
            t: "É como o parquinho sem cerca",
            txt: "A placa diz “só adultos”, mas o balanço é colorido e fica ao lado da escola. <b>Criança vai entrar.</b>",
            d: [
              "compara",
              ["bolo", "festa infantil", "feita para elas", "direcionado"],
              ["loja", "loja colorida", "elas entram", "provável"],
            ],
          },
        ],
        [
          {
            t: "É feito para elas?",
            txt: "Então a lei vale.",
            bt: "E se não for?",
            d: ["frases", ["Desenho <mark>infantil</mark>", "direcionado"]],
          },
          {
            t: "É provável que entrem?",
            txt: "Veja se <b>atrai</b>, se é <b>fácil</b> de usar e se há <b>risco</b> relevante.",
            bt: "A empresa é de fora?",
            d: [
              "lista",
              ["coracao", "Atrai?", "dá vontade de usar"],
              ["=fácil", "É fácil?", "entra sem barreira"],
              ["errado", "Tem risco?", "contato, exposição"],
            ],
          },
          {
            t: "Não importa",
            txt: "Vale <b>onde quer que</b> ela esteja.",
            d: ["frases", ["Empresa <mark>de outro país</mark>", "vale também"]],
          },
        ],
      ],
      pais: [
        [
          {
            t: "É como a autorização do passeio",
            txt: "A escola pede <b>uma assinatura</b>: do pai, da mãe ou do responsável.",
            d: [
              "compara",
              ["=1+ok", "uma assinatura", "pai, mãe ou responsável", "basta"],
              ["=2", "as duas", "a lei não exige", "sobra"],
            ],
          },
        ],
        [
          {
            t: "É criança?",
            txt: "A regra do consentimento dos pais fala de <b>criança</b>.",
            bt: "Quantos assinam?",
            d: ["frases", ["Menino de <mark>9 anos</mark>"]],
          },
          {
            t: "Pelo menos um",
            txt: "Desconfie de <b>ambos</b> no item.",
            bt: "Como é o “sim”?",
            d: ["frases", ["<s>Ambos</s> <mark>Pelo menos um</mark>"]],
          },
          {
            t: "Específico e em destaque",
            txt: "Não vale escondido no meio do contrato.",
            d: ["frases", ["<mark>Autorizo</mark> o uso do nome no jogo."]],
          },
        ],
      ],
      semsim: [
        [
          {
            t: "É como achar uma criança perdida",
            txt: "Você pergunta o telefone da mãe, <b>liga uma vez</b> e não guarda o número.",
            d: [
              "caminho",
              [
                ["=perdida", "a criança"],
                ["fone", "liga para a mãe"],
              ],
            ],
          },
        ],
        [
          {
            t: "É para falar com os pais?",
            txt: "Pode, <b>uma única vez</b> e sem armazenar.",
            bt: "Outra hipótese?",
            d: ["frases", ["Qual o telefone <mark>da sua mãe</mark>?"]],
          },
          {
            t: "É para proteger?",
            txt: "Também pode. Mas <b>não passa</b> a terceiros.",
            bt: "E no jogo?",
            d: ["frases", ["A criança está <mark>em perigo</mark>.", "pode"]],
          },
          {
            t: "Só o necessário",
            txt: "O jogo não pode cobrar dado extra como <b>entrada</b>.",
            d: ["frases", ["Para jogar: apelido <s>e endereço</s>"]],
          },
        ],
      ],
    },
    reais: {
      coletacri: { jeito: "semsim", dicas: ["veda"] },
      ambospais: { jeito: "pais" },
      ambospais2: { jeito: "pais" },
      t_provavel: { jeito: "alcance" },
      t_melhor: { jeito: "melhor" },
      t_condicao: { jeito: "semsim", dicas: ["condicionar"] },
    },
    porques: {
      t_provavel: "A lei vale também para o que é de <b>acesso provável</b>, mesmo sem ser feito para elas.",
      t_melhor: "O melhor interesse inclui proteger <b>e</b> dar acesso à informação e participação.",
      t_condicao: "Exigir dado além do necessário para jogar é <b>vedado</b>.",
    },
  },

  {
    id: "padrao",
    nome: "O aplicativo já vem protegido",
    capa: [["fone", "=23h"], "aluna2", "caio"],
    depois: "crianca",
    chaves: [
      "Proteção de dados e ambiente digital|Perfilamento, caixas de recompensa e lojas de aplicativos",
      "Proteção de dados e ambiente digital|Configuração protetiva, gestão de riscos e uso compulsivo",
    ],
    revisao: ["t_loot", "t_loja", "t_parada"],
    fontes: [
      ["ECA Digital, arts. 2º, 6º a 8º, 12, 20 e 22", ECADIG],
      ["Decreto 12.880/2026, arts. 9º, 10, 23 e 25", D12880],
    ],
    passos: () => [
      {
        t: "Por que ninguém larga o celular?",
        blocos: [
          "São as regras do <b>ECA Digital</b> sobre como o produto é desenhado: já deve nascer seguro para crianças e adolescentes.",
          "Lei nova no edital: ela dá nomes próprios às coisas, e nome é o que a prova troca.",
          "ECA Digital vale para o que é feito para crianças ou de acesso provável por elas.",
        ],
        bt: "Ver a regra de ouro",
      },
      {
        t: "Já vem no modo mais seguro",
        jeito: "padrao",
        txt: "<b>Por padrão</b>, o aplicativo de Léo tem de começar na configuração <b>mais protetiva</b>. Quem quiser menos proteção precisa <b>escolher</b>, sabendo o que faz.",
        bt: "E o risco?",
        d: [
          "compara",
          ["escudo+ok", "já vem fechado", "perfil privado", "certo"],
          ["golpista+x", "já vem aberto", "a pessoa que feche", "errado"],
        ],
      },
      {
        t: "Pensar no risco antes e sempre",
        jeito: "risco",
        txt: "A empresa do aplicativo <b>gerencia riscos</b> à segurança e à saúde <b>desde a concepção</b> e durante o uso. E informa a <b>faixa etária</b>.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["caderno", "no desenho"],
            ["fone", "no uso"],
            ["lupa", "revisa de novo"],
          ],
        ],
      },
      {
        t: "Como o perfil de Léo começa?",
        jeito: "padrao",
        txt: "Léo, de 15 anos, cria uma conta num aplicativo de fotos. Ele ainda não mexeu em nenhuma configuração.",
        op: ["Privado", "Público"],
        ok: 0,
        sim: "Privado é a opção <b>mais protetiva</b>, e ela vem de fábrica.",
        nao: "Público deixa qualquer um ver. O padrão tem de ser o <b>mais protetivo</b>.",
        d: [
          "caminho",
          [
            ["jovem", "conta nova"],
            ["fone", "o aplicativo"],
          ],
        ],
      },
      {
        t: "O que prende a criança",
        jeito: "vicio",
        txt: "Léo ficou até tarde. O produto deve <b>evitar o uso compulsivo</b>, e o decreto lista quatro iscas.",
        bt: "E a caixa surpresa?",
        d: [
          "lista",
          ["=sem fim", "Esconder a parada", "a tela nunca acaba"],
          ["tela", "Tocar sozinho", "outro vídeo sem pedir"],
          ["bolo", "Prêmio por tempo", "fique mais e ganhe"],
          ["voz", "Avisos demais", "volte, volte, volte"],
        ],
      },
      {
        t: "Pagar sem saber o que vem",
        jeito: "caixa",
        txt: "No jogo, Léo pode <b>pagar</b> por uma caixa com itens <b>aleatórios</b>: é a <b>caixa de recompensa</b>. É <b>proibida</b> em jogos para crianças e adolescentes ou de acesso provável.",
        bt: "E adivinhar o gosto dela?",
        d: [
          "caminho",
          [
            ["=R$", "paga"],
            ["=???", "não sabe o que é"],
            ["errado", "vedada"],
          ],
        ],
      },
      {
        t: "Montar o retrato da pessoa",
        jeito: "perfil",
        txt: "Pôr Léo num grupo ou perfil para deduzir gostos e hábitos, com robô ou sem, é <b>perfilamento</b>. Usar isso para <b>propaganda</b> a crianças e adolescentes é proibido.",
        bt: "E a loja de aplicativos?",
        d: [
          "caminho",
          [
            ["lupa", "observa"],
            ["crach", "classifica"],
            ["=anúncio+x", "vende"],
          ],
        ],
      },
      {
        t: "A loja também tem dever",
        jeito: "loja",
        txt: "A loja de aplicativos e o <b>sistema operacional</b> aferem (descobrem) a idade, enviam um <b>sinal de idade</b> e pedem <b>autorização dos pais</b> para baixar. Silêncio <b>não</b> é autorização.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["digital", "Afere a idade", "com método confiável"],
          ["=12+", "Manda um sinal", "só a faixa, sem o nome"],
          ["aluna2", "Pergunta aos pais", "sem resposta, não baixa"],
        ],
      },
      {
        t: "A mãe não respondeu. E agora?",
        jeito: "loja",
        txt: "Léo pediu um jogo na loja. O aviso foi para a mãe dele, que não respondeu.",
        op: ["Libera", "Não libera"],
        ok: 1,
        sim: "A lei <b>veda presumir</b> a autorização.",
        nao: "Silêncio não vale como “sim”. Sem resposta, <b>não libera</b>.",
        d: [
          "caminho",
          [
            ["jovem", "Léo pede"],
            ["aluna2", "a mãe não viu"],
          ],
        ],
      },
      {
        real: "t_padrao",
        arte: liga(["de fábrica", LI, "mais protetivo", VE], ["no item", AM, "menos protetivo", CO]),
        por: "O item inverteu. O modo <b>mais protetivo</b> já vem ligado; mudar é que depende de escolha.",
      },
      {
        real: "t_perfil",
        arte: liga(["dados", LI, "classifica", VE], ["classifica", AM, "deduz", VE]),
        por: "É a ideia da lei: tratar dados para <b>classificar</b> a pessoa e deduzir gostos e hábitos.",
      },
      {
        real: "t_compulsivo",
        arte: liga(["prêmio por tempo", LI, "prende", VE], ["a lei", AM, "evita", VE]),
        por: "A recompensa por tempo de uso está na lista do decreto como <b>incentivo ao uso excessivo</b>.",
      },
    ],
    jeitos: {
      padrao: [
        [
          {
            t: "É como a tesoura sem ponta",
            txt: "Na escola, ela <b>já vem</b> sem ponta. Ninguém entrega a afiada e avisa depois.",
            d: [
              "compara",
              ["escudo+ok", "sem ponta", "já vem segura", "por padrão"],
              ["errado", "afiada", "cuidado aí", "não pode"],
            ],
          },
        ],
        [
          {
            t: "Acabou de instalar",
            txt: "Sem mexer em nada, o que está ligado? O <b>mais protetivo</b>.",
            bt: "E para mudar?",
            d: ["frases", ["Localização: <mark>desligada</mark>", "de fábrica"]],
          },
          {
            t: "Precisa entender e escolher",
            txt: "A empresa explica com clareza, e a família decide.",
            d: ["frases", ["Ligar a localização? <mark>Veja o risco.</mark>"]],
          },
        ],
      ],
      risco: [
        [
          {
            t: "É como o dono do parquinho",
            txt: "Ele testa o balanço <b>antes de abrir</b> e olha o parafuso <b>toda semana</b>.",
            d: [
              "caminho",
              [
                ["lupa", "testa antes"],
                ["grupo", "abre"],
                ["lupa", "testa sempre"],
              ],
            ],
          },
        ],
        [
          {
            t: "Antes de lançar",
            txt: "O que pode ferir a <b>segurança</b> ou a <b>saúde</b>?",
            bt: "E depois?",
            d: ["frases", ["Estranhos podem <mark>mandar mensagem</mark>?", "risco"]],
          },
          {
            t: "Durante o uso",
            txt: "Mede, corrige e avisa para <b>que idade</b> serve.",
            d: ["frases", ["Indicado <mark>a partir de 12</mark>"]],
          },
        ],
      ],
      vicio: [
        [
          {
            t: "É como o pacote de biscoito sem fundo",
            txt: "Se o pacote nunca acaba, você <b>não percebe</b> a hora de parar.",
            d: [
              "compara",
              ["bolo+x", "sem fundo", "sempre tem mais", "prende"],
              ["bolo+ok", "com fim", "acabou, parou", "saudável"],
            ],
          },
        ],
        [
          {
            t: "Existe um fim?",
            txt: "Tela infinita esconde o <b>ponto de parada</b>.",
            bt: "O que mais prende?",
            d: ["frases", ["Role, role, <mark>role</mark>..."]],
          },
          {
            t: "Ele age sozinho?",
            txt: "Vídeo que toca sem pedir e aviso a toda hora <b>empurram</b>.",
            bt: "E o prêmio?",
            d: ["frases", ["Próximo vídeo em <mark>3, 2, 1</mark>"]],
          },
          {
            t: "Paga pelo tempo?",
            txt: "Prêmio para <b>ficar mais</b> também conta.",
            d: ["frases", ["Fique 1 hora e <mark>ganhe moedas</mark>"]],
          },
        ],
      ],
      caixa: [
        [
          {
            t: "É como a rifa na porta da escola",
            txt: "A criança dá o dinheiro e <b>não sabe</b> se vem uma bala ou nada.",
            d: [
              "caminho",
              [
                ["=R$", "dá o dinheiro"],
                ["=???", "sorte ou azar"],
              ],
            ],
          },
        ],
        [
          {
            t: "Pagou?",
            txt: "A definição da lei fala em <b>pagamento</b>.",
            bt: "Sabia o que vinha?",
            d: ["frases", ["Compre <mark>por R$ 5</mark>"]],
          },
          {
            t: "Veio por sorteio?",
            txt: "Itens <b>aleatórios</b>, sem saber antes.",
            bt: "Pode no jogo infantil?",
            d: ["frases", ["Pode vir <mark>qualquer coisa</mark>"]],
          },
          {
            t: "Vedada",
            txt: "O jogo pode ter uma versão <b>sem</b> a caixa, ou travar tudo para menores.",
            d: ["frases", ["<s>Caixa surpresa paga</s>", "proibida"]],
          },
        ],
      ],
      perfil: [
        [
          {
            t: "É como o vendedor que segue você",
            txt: "Ele anota o que você olha, põe você em um <b>grupo</b> e oferece o que você não resiste.",
            d: [
              "caminho",
              [
                ["olho", "observa"],
                ["caderno", "anota"],
                ["loja", "oferece"],
              ],
            ],
          },
        ],
        [
          {
            t: "Classificou a pessoa?",
            txt: "Pôr em grupo ou perfil para <b>deduzir</b> gostos, hábitos ou saúde.",
            bt: "Precisa ser robô?",
            d: ["frases", ["Este é do grupo <mark>ama bolo</mark>"]],
          },
          {
            t: "Automático ou não",
            txt: "Os dois valem como perfilamento.",
            bt: "Para que usou?",
            d: ["frases", ["Feito <mark>por pessoa</mark> ou <mark>por sistema</mark>"]],
          },
          {
            t: "Propaganda a criança?",
            txt: "<b>Vedado</b>. Também é proibido usar análise emocional e realidade virtual para isso.",
            d: ["frases", ["Anúncio <s>sob medida</s> para criança"]],
          },
        ],
      ],
      loja: [
        [
          {
            t: "É como o porteiro do clube",
            txt: "Ele confere a idade, dá uma <b>pulseira</b> e liga para os pais. Se ninguém atende, <b>não entra</b>.",
            d: [
              "caminho",
              [
                ["digital", "confere"],
                ["pulseira", "dá o sinal"],
                ["fone", "liga para os pais"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que vai no sinal?",
            txt: "Só a faixa. <b>Nada</b> de nome ou data de nascimento exata.",
            bt: "E o download?",
            d: ["frases", ["Tem <mark>mais de 12</mark>", "basta"]],
          },
          {
            t: "Precisa do “sim” dos pais",
            txt: "Livre e informado, com a <b>classificação</b> à vista.",
            bt: "E sem resposta?",
            d: ["frases", ["Mãe, <mark>autoriza</mark>?"]],
          },
          {
            t: "Não vale presumir",
            txt: "Sem resposta, <b>não baixa</b>.",
            d: ["frases", ["Silêncio <s>= sim</s>"]],
          },
        ],
      ],
    },
    reais: {
      t_padrao: { jeito: "padrao" },
      t_perfil: { jeito: "perfil", dicas: ["inferências"] },
      t_compulsivo: { jeito: "vicio" },
      t_loot: { jeito: "caixa" },
      t_loja: { jeito: "loja", dicas: ["presumida"] },
      t_parada: { jeito: "vicio" },
    },
    porques: {
      t_loot: "A caixa de recompensa é <b>vedada</b> nesses jogos, mesmo com aviso.",
      t_loja: "Falta de resposta <b>não</b> é autorização.",
      t_parada: "Esconder o ponto de parada é <b>incentivo</b> ao uso excessivo, e a empresa deve evitar.",
    },
  },

  {
    id: "idade",
    nome: "Prove que tem 18",
    capa: [["digital", "=18?"], "aluna2", "caio"],
    depois: "padrao",
    chaves: [
      "Proteção de dados e ambiente digital|Aferição de idade",
      "Proteção de dados e ambiente digital|Supervisão parental",
    ],
    revisao: ["t_guardar", "t_desativar", "t_sinal"],
    fontes: [
      ["ECA Digital, arts. 9º a 18", ECADIG],
      ["Decreto 12.880/2026, arts. 2º e 24 a 30", D12880],
    ],
    passos: () => [
      {
        t: "Clicar em “tenho 18” basta?",
        blocos: [
          "É como o site descobre a idade de quem entra, e como os pais acompanham o uso.",
          "A prova vai misturar aferição, verificação e autodeclaração.",
          "Minimizar é usar só o dado necessário. O padrão é sempre o mais protetivo.",
        ],
        bt: "Separar os três nomes",
      },
      {
        t: "Três nomes, três forças",
        jeito: "nomes",
        txt: "<b>Aferição</b> é o nome geral para descobrir a idade. <b>Verificação</b> é a forma mais confiável, com prova. <b>Autodeclaração</b> é só a palavra de Rafa.",
        bt: "Quando a palavra não basta?",
        d: [
          "lista",
          ["lupa", "Aferição", "verificar, estimar ou deduzir"],
          ["cart", "Verificação", "confere com prova"],
          ["voz", "Autodeclaração", "eu digo que tenho 18"],
        ],
      },
      {
        t: "Proibido para menor: só com prova",
        jeito: "proibido",
        txt: "Para o que é proibido a menores de 18, a lei exige <b>verificação</b> confiável <b>a cada acesso</b>. A autodeclaração é <b>vedada</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["cart+ok", "com prova", "mecanismo confiável", "pode entrar"],
          ["voz+x", "só a palavra", "clique se tem 18", "não vale"],
        ],
      },
      {
        t: "O botão basta para Rafa?",
        jeito: "proibido",
        txt: "Rafa, de 15 anos, abre um site de apostas. A tela só mostra o botão “tenho mais de 18”.",
        op: ["Basta", "Não basta"],
        ok: 1,
        sim: "Aposta é proibida para menores. Precisa de <b>verificação</b>, não da palavra.",
        nao: "O botão é autodeclaração. Para conteúdo proibido, ela é <b>vedada</b>.",
        d: [
          "caminho",
          [
            ["jovem", "Rafa"],
            ["=18+?", "o botão"],
          ],
        ],
      },
      {
        t: "O dado da idade tem um só uso",
        jeito: "uso",
        txt: "A tia de Rafa mostra o documento num site. O que foi coletado para conferir a idade serve <b>só para isso</b>. A imagem é <b>apagada logo</b>, e ela pode <b>contestar</b>.",
        bt: "E os pais?",
        d: [
          "caminho",
          [
            ["cart", "mostra"],
            ["=18+", "confirma"],
            ["errado", "apaga a cópia"],
          ],
        ],
      },
      {
        t: "Os pais acompanham",
        jeito: "pais",
        txt: "<b>Supervisão parental</b> são ferramentas para os pais verem o uso, <b>limitar o tempo</b>, travar compras e saber com que <b>adultos</b> o filho fala. Em português e fáceis.",
        bt: "E de que jeito vem?",
        d: [
          "lista",
          ["agenda", "Tempo", "ver e limitar"],
          ["cart", "Compras", "restringir"],
          ["sombra", "Contatos", "adultos que falam com ela"],
        ],
      },
      {
        t: "Vem no nível mais alto",
        jeito: "nivel",
        txt: "A supervisão já vem no <b>mais alto nível</b> de proteção, <b>avisa</b> que está ligada e não pode ser desenhada para <b>empurrar</b> a família a desligar.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["escudo+ok", "ligada", "com aviso claro", "certo"],
          ["golpista+x", "botão enganoso", "desligue e ganhe", "vedado"],
        ],
      },
      {
        t: "A filha pode saber?",
        jeito: "nivel",
        txt: "A mãe de Duda ligou a supervisão no jogo da filha. O que o jogo deve fazer?",
        op: ["Esconder de Duda", "Avisar que está ligada"],
        ok: 1,
        sim: "A lei pede <b>aviso claro e visível</b> de que a supervisão está ativa.",
        nao: "Não é espionagem. O aviso de que está ligada deve ser <b>claro e visível</b>.",
        d: [
          "caminho",
          [
            ["aluna2", "a mãe liga"],
            ["fone", "o jogo da Duda"],
          ],
        ],
      },
      {
        real: "t_autodecl",
        arte: liga(["proibido a menores", LI, "verificação", VE], ["só a palavra", AM, "não vale", CO]),
        por: "Para o que é proibido a menores, a lei <b>veda</b> a autodeclaração.",
      },
      {
        real: "t_afericao",
        arte: liga(["aferição", LI, "nome geral", VE], ["verificação", AM, "com prova", VE]),
        por: "A verificação é um <b>tipo</b> de aferição, com alto grau de confiança.",
      },
      {
        real: "t_perfilidade",
        arte: liga(["dado de idade", LI, "conferir a idade", VE], ["propaganda", AM, "proibido", CO]),
        por: "Dado de idade só serve para <b>conferir a idade</b>.",
      },
    ],
    jeitos: {
      nomes: [
        [
          {
            t: "É como entrar na festa",
            txt: "O porteiro pode <b>acreditar</b>, <b>olhar para você</b> ou <b>pedir o documento</b>.",
            d: [
              "lista",
              ["voz", "Acredita", "autodeclaração"],
              ["olho", "Olha e calcula", "estimativa"],
              ["cart", "Pede documento", "verificação"],
            ],
          },
        ],
        [
          {
            t: "Qual é o nome geral?",
            txt: "<b>Aferição</b>: qualquer jeito de descobrir a idade.",
            bt: "E o mais forte?",
            d: ["frases", ["<mark>Aferir</mark> = descobrir a idade"]],
          },
          {
            t: "Conferiu com prova?",
            txt: "É <b>verificação</b>, de alta confiança.",
            bt: "E o mais fraco?",
            d: ["frases", ["Documento, credencial", "verificação"]],
          },
          { t: "Só a palavra", txt: "É <b>autodeclaração</b>.", d: ["frases", ["<mark>Digo que</mark> tenho 18."]] },
        ],
      ],
      proibido: [
        [
          {
            t: "É como comprar cerveja",
            txt: "O caixa pede o <b>documento</b>. “Confia em mim” não serve.",
            d: [
              "compara",
              ["cart+ok", "documento", "dá para conferir", "vende"],
              ["voz+x", "confia em mim", "não dá para conferir", "não vende"],
            ],
          },
        ],
        [
          {
            t: "É proibido para menores?",
            txt: "Bebida, cigarro, aposta, arma, pornografia.",
            bt: "Então?",
            d: ["frases", ["Aposta: <mark>proibida</mark> para menores"]],
          },
          {
            t: "Verifica, e a cada acesso",
            txt: "Mecanismo confiável, <b>sem</b> autodeclaração.",
            d: ["frases", ["<s>Clique se tem 18</s>"]],
          },
        ],
      ],
      uso: [
        [
          {
            t: "É como mostrar o RG na portaria",
            txt: "O porteiro olha e <b>devolve</b>. Não tira cópia para vender seu endereço.",
            d: [
              "caminho",
              [
                ["cart", "mostra"],
                ["olho", "confere"],
                ["cart", "devolve"],
              ],
            ],
          },
        ],
        [
          {
            t: "Serviu para a idade?",
            txt: "Acabou. Usar para outra coisa é <b>vedado</b>.",
            bt: "E a cópia?",
            d: ["frases", ["Idade: ok. <s>Agora o anúncio.</s>"]],
          },
          {
            t: "Apaga na hora",
            txt: "A cópia do documento é eliminada de modo <b>imediato e irreversível</b>.",
            bt: "O que passa adiante?",
            d: ["frases", ["<s>foto do RG</s>"]],
          },
          {
            t: "Só o sinal",
            txt: "“Tem mais de 16” basta. Sem nome, sem data exata.",
            d: ["frases", ["<mark>16+</mark>", "e nada mais"]],
          },
        ],
      ],
      pais: [
        [
          {
            t: "É como ensinar a atravessar a rua",
            txt: "No começo, de mãos dadas. Depois, <b>olhando de longe</b>. Muda com a idade.",
            d: [
              "caminho",
              [
                ["ana", "junto"],
                ["olho", "de longe"],
                ["betoFeliz", "sozinho"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que os pais podem fazer?",
            txt: "Limitar tempo, travar compras, ver configurações e <b>contatos adultos</b>.",
            bt: "Quem fornece?",
            d: ["frases", ["Máximo <mark>1 hora</mark> por dia"]],
          },
          {
            t: "A empresa oferece",
            txt: "Fácil de achar, em <b>português</b>.",
            d: ["frases", ["Menu › <mark>Família</mark>"]],
          },
        ],
      ],
      nivel: [
        [
          {
            t: "É como a babá com crachá",
            txt: "Todo mundo <b>sabe</b> que ela está ali, e ninguém oferece doce para ela ir embora.",
            d: [
              "compara",
              ["crach+ok", "à vista", "todos sabem", "certo"],
              ["sombra+x", "escondida", "ninguém sabe", "errado"],
            ],
          },
        ],
        [
          {
            t: "Como vem de fábrica?",
            txt: "No <b>mais alto nível</b> de proteção.",
            bt: "E a criança sabe?",
            d: ["frases", ["Supervisão: <mark>nível alto</mark>"]],
          },
          {
            t: "Aviso claro",
            txt: "Mostra que está <b>ligada</b> e o que foi controlado.",
            bt: "E o botão de desligar?",
            d: ["frases", ["<mark>Supervisão ligada</mark>: 1 h por dia"]],
          },
          {
            t: "Sem truque",
            txt: "Não pode ter interface que <b>engana</b> ou enfraquece a proteção.",
            d: ["frases", ["<s>Desligue e ganhe moedas</s>"]],
          },
        ],
      ],
    },
    reais: {
      t_autodecl: { jeito: "proibido" },
      t_afericao: { jeito: "nomes" },
      t_perfilidade: { jeito: "uso", dicas: ["direcionar"] },
      t_guardar: { jeito: "uso" },
      t_desativar: { jeito: "nivel" },
      t_sinal: { jeito: "uso" },
    },
    porques: {
      t_guardar: "A imagem do documento é <b>eliminada</b> logo após a conferência.",
      t_desativar: "Interface que <b>empurra</b> a desligar a proteção é vedada.",
      t_sinal: "O sinal traz só o <b>necessário</b>: confirma a faixa, sem nome nem data exata.",
    },
  },

  {
    id: "jogos",
    nome: "Rede social, denúncia e multa",
    capa: [["fone", "=16"], "aluna2", "caio"],
    depois: "idade",
    chaves: [
      "Proteção de dados e ambiente digital|Jogos, publicidade digital e redes sociais",
      "Proteção de dados e ambiente digital|Violações graves, denúncia e remoção de conteúdo",
      "Proteção de dados e ambiente digital|ECA Digital: transparência, governança e sanções",
    ],
    revisao: ["t_ordem", "t_relatorio", "t_quempune"],
    fontes: [
      ["ECA Digital, arts. 20 a 35", ECADIG],
      ["Decreto 12.880/2026, arts. 31 a 46", D12880],
    ],
    passos: () => [
      {
        t: "Viu algo errado? Dá para derrubar",
        blocos: [
          "É o que as redes e os jogos devem fazer com contas, anúncios, denúncias e conteúdo que fere crianças e adolescentes.",
          "Tem idade, prazo, quem denuncia e quem pune. Tudo isso vira item.",
          "A ANPD fiscaliza o ECA Digital. Perfilamento é classificar a pessoa pelos dados.",
        ],
        bt: "Começar pelas contas",
      },
      {
        t: "Até 16, conta ligada à dos pais",
        jeito: "conta",
        txt: "Conta de quem tem <b>até 16 anos</b>, como a de Nina, fica <b>vinculada</b> à de um responsável. No jogo, a conversa com outros já vem <b>limitada</b>.",
        bt: "E os anúncios?",
        d: [
          "caminho",
          [
            ["aluna", "a conta de Nina"],
            ["chaveiro", "vínculo"],
            ["aluna2", "a conta da mãe"],
          ],
        ],
      },
      {
        t: "O que o anúncio não pode",
        jeito: "anuncio",
        txt: "Para anunciar a crianças e adolescentes, é vedado usar <b>perfilamento</b>, <b>análise emocional</b> e <b>realidade virtual</b>. E não se ganha dinheiro com imagem <b>erotizada</b> deles.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=perfil+x", "Perfilamento", "anúncio pelo perfil"],
          ["coracao+x", "Análise emocional", "anúncio pela tristeza"],
          ["olho+x", "Realidade virtual", "anúncio que envolve"],
        ],
      },
      {
        t: "Nina está triste. Vale anunciar?",
        jeito: "anuncio",
        txt: "O aplicativo percebe que Nina, de 15 anos, está triste e escolhe a propaganda pelo humor dela.",
        op: ["Pode", "Não pode"],
        ok: 1,
        sim: "É <b>análise emocional</b> para publicidade, e a lei veda.",
        nao: "Usar a emoção de uma adolescente para vender é <b>vedado</b>.",
        d: [
          "caminho",
          [
            ["aluna", "Nina triste"],
            ["fone", "o aplicativo"],
          ],
        ],
      },
      {
        t: "Denunciou, a empresa retira",
        jeito: "retirada",
        txt: "A empresa deve retirar o que viola direitos <b>sem ordem judicial</b>, avisada pela <b>vítima</b>, seus <b>representantes</b>, o <b>Ministério Público</b> ou <b>entidades</b> de defesa. <b>Anônimo</b> não vale.",
        bt: "E o que é muito grave?",
        d: [
          "caminho",
          [
            ["aluna2", "a mãe avisa"],
            ["fone", "a rede"],
            ["errado", "retira"],
          ],
        ],
      },
      {
        t: "Crime grave: retira e comunica",
        jeito: "grave",
        txt: "Exploração, abuso, sequestro e aliciamento (atrair a criança para o abuso): a empresa <b>remove, guarda a prova e comunica</b> à <b>Polícia Federal</b>. Quem teve outro conteúdo retirado pode <b>recorrer</b>.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["errado", "remove"],
            ["caderno", "guarda a prova"],
            ["escudo", "avisa a PF"],
          ],
        ],
      },
      {
        t: "A mãe precisa esperar o juiz?",
        jeito: "retirada",
        txt: "A mãe de Nina avisou a rede social de uma postagem que humilha a filha.",
        op: ["Sim, só com ordem", "Não, já deve agir"],
        ok: 1,
        sim: "O aviso de quem <b>representa</b> a vítima já basta.",
        nao: "Esperar o juiz deixa a menina exposta. No ECA Digital, a retirada é <b>sem ordem judicial</b>.",
        d: [
          "caminho",
          [
            ["aluna2", "a mãe avisa"],
            ["fone", "a rede social"],
          ],
        ],
      },
      {
        t: "Conta grande presta contas",
        jeito: "contas",
        txt: "A rede que Nina usa é enorme. Com mais de <b>1 milhão</b> de crianças e adolescentes registrados, a empresa publica relatório a cada <b>6 meses</b>, em português.",
        bt: "E o castigo?",
        d: [
          "caminho",
          [
            ["grupo", "+1 milhão"],
            ["doc", "relatório"],
            ["agenda", "a cada 6 meses"],
          ],
        ],
      },
      {
        t: "A punição tem dois donos",
        jeito: "punicao",
        txt: "A <b>ANPD</b> aplica <b>advertência</b> e <b>multa</b>: até <b>10%</b> do faturamento, teto de R$ 50 milhões por infração. <b>Suspender</b> ou <b>proibir</b> é com o <b>juiz</b>.",
        bt: "Ver as questões",
        d: [
          "compara",
          ["escudo", "ANPD", "advertência e multa", "até 10%"],
          ["predio", "Judiciário", "suspensão e proibição", "o mais grave"],
        ],
      },
      {
        real: "t_conta16",
        arte: liga(["até 16", LI, "conta vinculada", VE]),
        por: "A lei fala em <b>até 16 anos</b>, com vínculo à conta de um responsável.",
      },
      {
        real: "t_emocao",
        arte: liga(["emoção", LI, "anúncio, vedado", CO]),
        por: "A lei <b>veda</b> a análise emocional para publicidade a crianças e adolescentes, com ou sem aviso.",
      },
      {
        real: "t_multaeca",
        arte: liga(["ECA Digital", LI, "até 10%", VE], ["LGPD", AM, "até 2%", VE]),
        por: "No ECA Digital é até <b>10%</b>. Os 2% são da <b>LGPD</b>.",
      },
    ],
    jeitos: {
      conta: [
        [
          {
            t: "É como a carteirinha do clube",
            txt: "A do filho sai <b>junto com a do pai</b>.",
            d: [
              "caminho",
              [
                ["crach", "a do pai"],
                ["crach", "a do filho"],
              ],
            ],
          },
        ],
        [
          {
            t: "Tem até 16?",
            txt: "A conta precisa estar <b>ligada</b> à de um responsável.",
            bt: "E sem responsável?",
            d: ["frases", ["14 anos: <mark>vinculada</mark>"]],
          },
          {
            t: "Não dá para baixar a proteção",
            txt: "Sem conta do responsável, ninguém <b>reduz</b> a supervisão.",
            d: ["frases", ["<s>Menos proteção</s>"]],
          },
        ],
      ],
      anuncio: [
        [
          {
            t: "É como o vendedor de doces na escola",
            txt: "Ele não pode anotar o que cada criança gosta, nem <b>esperar que ela chore</b> para vender.",
            d: [
              "compara",
              ["golpista+x", "usa a fraqueza", "gosto, emoção, imersão", "vedado"],
              ["loja+ok", "igual para todos", "sem perseguir ninguém", "outra coisa"],
            ],
          },
        ],
        [
          {
            t: "O anúncio usa o quê?",
            txt: "Perfil, emoção ou realidade virtual: <b>não pode</b>.",
            bt: "E a imagem da criança?",
            d: ["frases", ["Você está triste? <s>Compre!</s>"]],
          },
          {
            t: "Não se ganha com isso",
            txt: "Pagar ou impulsionar conteúdo que <b>erotiza</b> criança é proibido.",
            d: ["frases", ["<s>Impulsionar</s>", "vedado"]],
          },
        ],
      ],
      retirada: [
        [
          {
            t: "É como o cartaz ofensivo no mural",
            txt: "A mãe mostra ao diretor, e ele <b>tira</b>. Ninguém espera o juiz.",
            d: [
              "caminho",
              [
                ["aluna2", "a mãe mostra"],
                ["=cartaz", "o diretor"],
                ["errado", "tira"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem avisou?",
            txt: "Vítima, representante, Ministério Público ou entidade de defesa. O decreto inclui a <b>polícia</b>.",
            bt: "O que vai no aviso?",
            d: [
              "lista",
              ["caioTriste", "Vítima", "ou quem a representa"],
              ["predio", "Ministério Público", "ou a polícia"],
              ["grupo", "Entidades", "de defesa"],
            ],
          },
          {
            t: "Diz onde está e quem avisa",
            txt: "Precisa identificar o <b>conteúdo</b> e o <b>autor do aviso</b>.",
            bt: "Vale para notícia?",
            d: ["frases", ["Sou a <mark>mãe</mark>. A postagem é <mark>esta</mark>."]],
          },
          {
            t: "Jornalismo fica fora",
            txt: "Conteúdo jornalístico e com <b>controle editorial</b> não segue esse caminho.",
            d: ["frases", ["Reportagem", "outro caminho"]],
          },
        ],
      ],
      grave: [
        [
          {
            t: "É como achar uma arma na rua",
            txt: "Você isola, <b>não joga fora a prova</b> e chama a polícia.",
            d: [
              "caminho",
              [
                ["errado", "isola"],
                ["caderno", "preserva"],
                ["escudo", "chama a polícia"],
              ],
            ],
          },
        ],
        [
          {
            t: "Que casos?",
            txt: "Exploração, abuso sexual, sequestro e aliciamento.",
            bt: "O que faz?",
            d: ["frases", ["Suspeita de <mark>aliciamento</mark>", "grave"]],
          },
          {
            t: "Remove e preserva",
            txt: "Tira do ar, mas <b>guarda</b> os dados para a investigação.",
            bt: "A quem conta?",
            d: ["frases", ["Fora do ar, <mark>guardado</mark>"]],
          },
          {
            t: "Polícia Federal",
            txt: "Ela recebe os relatórios de <b>todo o país</b>.",
            d: [
              "caminho",
              [
                ["fone", "a empresa"],
                ["escudo", "a PF"],
              ],
            ],
          },
        ],
      ],
      contas: [
        [
          {
            t: "É como o boletim da escola",
            txt: "Escola grande manda boletim <b>duas vezes por ano</b>.",
            d: [
              "caminho",
              [
                ["grupo", "muita gente"],
                ["doc", "boletim"],
              ],
            ],
          },
        ],
        [
          {
            t: "Passa de 1 milhão?",
            txt: "Conta só crianças e adolescentes <b>registrados</b> no Brasil.",
            bt: "Com que frequência?",
            d: ["frases", ["<mark>Mais de 1.000.000</mark>"]],
          },
          {
            t: "A cada seis meses",
            txt: "Semestral, em português, no site: denúncias, retiradas, riscos.",
            d: ["frases", ["Janeiro e <mark>julho</mark>", "semestral"]],
          },
        ],
      ],
      punicao: [
        [
          {
            t: "É como a escola e o juiz",
            txt: "O diretor <b>adverte</b> e cobra o estrago. Para <b>fechar</b> o lugar, só o juiz.",
            d: [
              "compara",
              ["voz", "o diretor", "adverte e multa", "ANPD"],
              ["predio", "o juiz", "suspende e proíbe", "Judiciário"],
            ],
          },
        ],
        [
          {
            t: "É advertência ou multa?",
            txt: "Com a <b>ANPD</b>. A multa vai até <b>10%</b>.",
            bt: "E as mais duras?",
            d: ["frases", ["ECA Digital <mark>10%</mark>, LGPD <mark>2%</mark>"]],
          },
          {
            t: "Suspender ou proibir?",
            txt: "Só o <b>Poder Judiciário</b>.",
            d: ["frases", ["Tirar do ar: <mark>o juiz</mark>"]],
          },
        ],
      ],
    },
    reais: {
      t_conta16: { jeito: "conta" },
      t_emocao: { jeito: "anuncio" },
      t_multaeca: { jeito: "punicao" },
      t_ordem: { jeito: "retirada" },
      t_relatorio: { jeito: "contas" },
      t_quempune: { jeito: "punicao" },
    },
    porques: {
      t_ordem: "No ECA Digital, basta o aviso de quem a lei indica, <b>sem ordem judicial</b>.",
      t_relatorio: "O relatório é <b>semestral</b>, isto é, a cada seis meses.",
      t_quempune: "A ANPD adverte e multa. Suspender e proibir cabe ao <b>Poder Judiciário</b>.",
    },
  },

  {
    id: "marco",
    nome: "As regras da internet",
    capa: [["wifi", "=lei"], "beto", "aluna2"],
    depois: "jogos",
    chaves: [
      "Proteção de dados e ambiente digital|Marco Civil da Internet e Decretos 12.975 e 12.976/2026",
      "Proteção de dados e ambiente digital|ANPD no Marco Civil e proteção de mulheres no ambiente digital",
    ],
    revisao: ["sancum", "naosusp", "t_duashoras"],
    fontes: [
      ["Marco Civil da Internet, Lei 12.965/2014", MARCO],
      ["Decreto 12.975/2026, que mudou o Decreto 8.771/2016", D12975],
      ["Decreto 12.976/2026, sobre a proteção de mulheres", D12976],
    ],
    passos: () => [
      {
        t: "Quem manda na internet?",
        blocos: [
          "O <b>Marco Civil</b> é a lei que diz os direitos de quem usa a internet no Brasil e os deveres das empresas.",
          "Cai muito: prazos de guarda, neutralidade e quem guarda o quê.",
          "Provedor de conexão liga você à internet. Provedor de aplicação é o site ou o aplicativo.",
        ],
        bt: "Separar os provedores",
      },
      {
        t: "Quem liga e quem oferece",
        jeito: "quem",
        txt: "Seu Jorge tem dois serviços. O provedor de <b>conexão</b> é a operadora. O de <b>aplicação</b> é o site, a rede social, o aplicativo. Cada um tem <b>seu</b> dever.",
        bt: "O que são registros?",
        d: [
          "compara",
          ["roteador", "conexão", "liga você à internet", "operadora"],
          ["fone", "aplicação", "o que você usa nela", "site ou app"],
        ],
      },
      {
        t: "Um ano, seis meses",
        jeito: "prazo",
        txt: "<b>Registro</b> é a anotação de quem entrou e quando. Conexão: <b>1 ano</b>. Aplicação com fins econômicos: <b>6 meses</b>. A Justiça pode pedir mais tempo.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=1 ano", "conexão", "quando você se conectou", "operadora guarda"],
          ["=6 meses", "aplicação", "quando usou o app", "o app guarda"],
        ],
      },
      {
        t: "Quem guarda por um ano?",
        jeito: "prazo",
        txt: "Seu Jorge usou a internet da operadora para entrar em uma rede social com fins econômicos.",
        op: ["A operadora", "A rede social"],
        ok: 0,
        sim: "A operadora dá a <b>conexão</b>: guarda por <b>1 ano</b>.",
        nao: "A rede social é <b>aplicação</b>: 6 meses. Um ano é de quem dá a conexão.",
        d: [
          "caminho",
          [
            ["velho", "Jorge"],
            ["roteador", "a operadora"],
            ["fone", "a rede social"],
          ],
        ],
      },
      {
        t: "A operadora não espia",
        jeito: "espia",
        txt: "Jorge pergunta se a operadora vê por onde ele anda. Quem dá a conexão <b>não pode</b> guardar os sites visitados, nem <b>monitorar ou filtrar</b>. Vale até para internet <b>gratuita</b>.",
        bt: "E a velocidade?",
        d: [
          "compara",
          ["roteador+ok", "anota a conexão", "dia, hora e IP", "dever"],
          ["olho+x", "anota os sites", "o que você visitou", "vedado"],
        ],
      },
      {
        t: "Todo pacote é igual",
        jeito: "neutra",
        txt: "Na internet, tudo viaja em <b>pacotes</b>, pedaços de dados. <b>Neutralidade</b>: os do vídeo e os do e-mail do Jorge são tratados <b>do mesmo jeito</b>, sem olhar conteúdo, origem ou aplicação. Exceção: motivo técnico e emergência.",
        bt: "E os seus direitos?",
        d: [
          "caminho",
          [
            ["=vídeo", "mesma fila"],
            ["roteador", "sem furar"],
            ["=e-mail", "mesma fila"],
          ],
        ],
      },
      {
        t: "Seus direitos e a punição",
        jeito: "direitos",
        txt: "Sua conexão só é cortada por <b>dívida dela mesma</b>. Suas conversas são <b>sigilosas</b>. Quem descumpre a proteção dos dados leva advertência, multa, suspensão ou proibição, <b>isoladas ou somadas</b>.",
        bt: "E o que mudou em 2026?",
        d: [
          "lista",
          ["wifi", "Não cortar", "salvo dívida da internet"],
          ["env", "Sigilo", "só com ordem judicial"],
          ["=multa", "Sanção", "uma só ou várias"],
        ],
      },
      {
        t: "2026: a ANPD entra em cena",
        jeito: "mulher",
        txt: "O Decreto 12.975 deu à <b>ANPD</b> a fiscalização das plataformas. O 12.976 protege <b>mulheres</b>: conteúdo íntimo sem autorização, até o <b>criado por IA</b>, sai em até <b>2 horas</b> após o aviso.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["escudo", "ANPD", "regula, fiscaliza e apura"],
          ["=2 h", "Conteúdo íntimo", "prazo depois do aviso"],
          ["fone", "Ligue 180", "aparece na tela de denúncia"],
        ],
      },
      {
        t: "A foto falsa também conta?",
        jeito: "mulher",
        txt: "Alguém usou inteligência artificial para criar uma foto íntima falsa de Paula e publicou. Paula avisou a rede.",
        op: ["Não, porque é falsa", "Sim, também conta"],
        ok: 1,
        sim: "O decreto inclui o conteúdo <b>criado ou alterado por IA</b>.",
        nao: "O dano à pessoa é real. O decreto vale para conteúdo íntimo <b>produzido por IA</b> também.",
        d: [
          "caminho",
          [
            ["pc", "a montagem"],
            ["aluna2", "Paula avisa"],
          ],
        ],
      },
      {
        real: "neutro",
        arte: liga(["todo pacote", LI, "trata igual", VE]),
        por: "Quem dá a conexão trata os pacotes <b>de forma igual</b>. É a neutralidade de rede.",
      },
      {
        real: "seismeses",
        arte: liga(["aplicação", LI, "6 meses", VE], ["conexão", AM, "1 ano", VE]),
        por: "Aplicação com fins econômicos guarda por <b>6 meses</b>. A Justiça pode ampliar.",
      },
      {
        real: "monitora",
        arte: liga(["conexão", LI, "não guarda sites", VE], ["conexão", AM, "não monitora", VE]),
        por: "Dois erros: quem dá conexão <b>não guarda</b> o acesso aos sites e <b>não monitora</b> o conteúdo.",
      },
    ],
    jeitos: {
      quem: [
        [
          {
            t: "É como a estrada e a loja",
            txt: "A operadora é a <b>estrada</b>. O site é a <b>loja</b> aonde você chega.",
            d: [
              "caminho",
              [
                ["beto", "você"],
                ["carro", "a estrada"],
                ["loja", "a loja"],
              ],
            ],
          },
        ],
        [
          {
            t: "Ela dá o acesso à internet?",
            txt: "É provedora de <b>conexão</b>.",
            bt: "E se já estou conectado?",
            d: ["frases", ["Plano de <mark>fibra em casa</mark>", "conexão"]],
          },
          {
            t: "É algo que uso na internet?",
            txt: "É provedor de <b>aplicação</b>.",
            d: ["frases", ["Rede social, banco, mapa", "aplicação"]],
          },
        ],
      ],
      prazo: [
        [
          {
            t: "É como o pedágio e o recibo",
            txt: "O pedágio guarda a passagem por <b>um ano</b>. A loja guarda o recibo por <b>seis meses</b>.",
            d: [
              "compara",
              ["carro", "pedágio", "quando passou", "1 ano"],
              ["loja", "loja", "quando entrou", "6 meses"],
            ],
          },
        ],
        [
          {
            t: "É a conexão?",
            txt: "<b>1 ano</b>, e a operadora não pode passar a tarefa a outro.",
            bt: "E a aplicação?",
            d: ["frases", ["Conexão: <mark>1 ano</mark>"]],
          },
          {
            t: "Tem fins econômicos?",
            txt: "Então guarda por <b>6 meses</b>.",
            bt: "Quem pode ver?",
            d: ["frases", ["Aplicação: <mark>6 meses</mark>"]],
          },
          {
            t: "Só com juiz",
            txt: "A entrega dos registros precisa de <b>ordem judicial</b>.",
            d: [
              "caminho",
              [
                ["predio", "o juiz manda"],
                ["doc", "a empresa entrega"],
              ],
            ],
          },
        ],
      ],
      espia: [
        [
          {
            t: "É como o motorista do ônibus",
            txt: "Ele sabe <b>quando você subiu</b>. Não abre a sua mochila nem anota as lojas em que entrou.",
            d: [
              "compara",
              ["carro+ok", "subiu às 8h", "conexão", "pode"],
              ["olho+x", "abriu a mochila", "conteúdo", "vedado"],
            ],
          },
        ],
        [
          {
            t: "Ela viu quando conectou?",
            txt: "Isso ela <b>deve</b> guardar.",
            bt: "E os sites?",
            d: ["frases", ["Conectou às <mark>8h02</mark>", "guarda"]],
          },
          {
            t: "Não guarda os sites",
            txt: "É proibido, mesmo com <b>internet de graça</b>.",
            bt: "E o conteúdo?",
            d: ["frases", ["<s>Entrou no site do banco</s>"]],
          },
          {
            t: "Também não lê",
            txt: "Monitorar, filtrar e analisar pacotes é <b>vedado</b>.",
            d: ["frases", ["<s>Leu a mensagem</s>"]],
          },
        ],
      ],
      neutra: [
        [
          {
            t: "É como a fila única do banco",
            txt: "Não importa se o cliente é rico ou famoso: <b>uma fila</b>. Só passa à frente a emergência.",
            d: [
              "compara",
              ["grupo+ok", "fila única", "todos iguais", "neutro"],
              ["coracao", "emergência", "ambulância passa", "exceção"],
            ],
          },
        ],
        [
          {
            t: "Olhou o conteúdo para decidir?",
            txt: "Se deixou um app mais rápido por acordo, <b>quebrou</b> a neutralidade.",
            bt: "Há exceção?",
            d: ["frases", ["<s>Meu vídeo mais rápido</s>"]],
          },
          {
            t: "Técnica ou emergência",
            txt: "Só por necessidade <b>técnica</b> ou serviço de <b>emergência</b>.",
            d: ["frases", ["<mark>SAMU</mark> na frente", "pode"]],
          },
        ],
      ],
      direitos: [
        [
          {
            t: "É como a conta de luz",
            txt: "Cortam se você deve <b>a luz</b>, não porque deve na padaria.",
            d: [
              "compara",
              ["wifi+x", "deve a internet", "a própria conta", "podem cortar"],
              ["wifi+ok", "deve outra coisa", "não é da conexão", "não cortam"],
            ],
          },
        ],
        [
          {
            t: "Por que cortaram?",
            txt: "Só vale <b>débito da própria conexão</b>.",
            bt: "E a punição da empresa?",
            d: ["frases", ["Deve <mark>a internet</mark>", "pode cortar"]],
          },
          {
            t: "Uma ou várias",
            txt: "Advertência, multa de até 10%, suspensão e proibição: <b>isoladas ou somadas</b>.",
            d: ["frases", ["Advertência <mark>ou</mark> advertência + multa"]],
          },
        ],
      ],
      mulher: [
        [
          {
            t: "É como o incêndio em casa",
            txt: "Não dá para esperar o mês que vem. O prazo é de <b>horas</b>.",
            d: [
              "caminho",
              [
                ["voz", "avisa"],
                ["=2 h", "prazo"],
                ["errado", "retira"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem avisa?",
            txt: "A <b>vítima</b> ou quem a representa: advogado, polícia, Ministério Público, Defensoria.",
            bt: "Em quanto tempo sai?",
            d: ["frases", ["<mark>É minha imagem.</mark> Não autorizei."]],
          },
          {
            t: "Até duas horas",
            txt: "E a imagem é <b>marcada</b> para não voltar.",
            bt: "Quem fiscaliza?",
            d: ["frases", ["Aviso às 10h, fora <mark>até 12h</mark>"]],
          },
          {
            t: "A ANPD",
            txt: "Ela atua na regulação, na fiscalização e na apuração.",
            d: [
              "caminho",
              [
                ["escudo", "a ANPD"],
                ["fone", "as plataformas"],
              ],
            ],
          },
        ],
      ],
    },
    reais: {
      neutro: { jeito: "neutra" },
      seismeses: { jeito: "prazo", dicas: ["cautelar"] },
      monitora: { jeito: "espia", dicas: ["oneroso"] },
      sancum: { jeito: "direitos", dicas: ["cumulativa"] },
      naosusp: { jeito: "direitos" },
      t_duashoras: { jeito: "mulher" },
    },
    porques: {
      sancum: "A lei diz <b>isolada ou cumulativa</b>. Somar é possível, não obrigatório.",
      naosusp: "Só a <b>dívida da própria conexão</b> permite o corte.",
      t_duashoras: "São até <b>2 horas</b>, depois do aviso da vítima ou de quem a representa.",
    },
  },

  {
    id: "plataformas",
    nome: "A rede social paga pelo post?",
    capa: [["voz", "=?"], "aluna2", "golpista"],
    depois: "marco",
    chaves: [
      "Proteção de dados e ambiente digital|Responsabilidade das plataformas e interpretação do STF",
      "Proteção de dados e ambiente digital|Plataformas: transparência, denúncia e riscos sistêmicos",
    ],
    revisao: ["gratuita", "t_anuncio", "t_isolado"],
    fontes: [
      ["Marco Civil da Internet, arts. 17 a 21", MARCO],
      [
        "STF, temas 987 e 533: tese ajustada em 17/06/2026 (resumo)",
        "https://ids.org.br/noticia/stf-fixa-a-tese-definitiva-sobre-a-responsabilidade-civil-das-plataformas-digitais/",
      ],
      ["Decreto 12.975/2026", D12975],
    ],
    nota: "A tese do STF foi ajustada em 17/06/2026. Questões mais antigas seguem o texto da lei de 2014.",
    passos: () => [
      {
        t: "Publicaram uma mentira sobre a Rita",
        blocos: [
          "É saber quando a plataforma <b>paga</b> pelo que outra pessoa publicou.",
          "A <b>lei</b> diz uma coisa e o <b>STF</b>, o tribunal mais alto, completou. Ter de pagar pelo dano é <b>responsabilidade civil</b>.",
          "Provedor de conexão é a operadora. Provedor de aplicação é o site ou o app.",
        ],
        bt: "Ver a regra da lei",
      },
      {
        t: "A lei: só depois do juiz",
        jeito: "lei",
        txt: "Alguém publica uma mentira sobre a professora Rita. Pelo art. 19 do Marco Civil, a plataforma só paga se <b>descumprir ordem judicial</b>. A <b>operadora</b> não responde.",
        bt: "E o STF?",
        d: [
          "compara",
          ["roteador", "operadora", "só dá a conexão", "não responde"],
          ["predio", "plataforma", "juiz mandou tirar", "e não tirou: paga"],
        ],
      },
      {
        t: "O STF: em geral, basta o aviso",
        jeito: "stf",
        txt: "O STF disse que o art. 19 protege pouco. Em <b>crime ou ato ilícito</b>, a plataforma <b>avisada</b> sem juiz (<b>notificação extrajudicial</b>) que não tira pode pagar, salvo <b>dúvida razoável</b>.",
        bt: "E quando ainda precisa de juiz?",
        d: ["muda", ["predio", "Texto da lei", "espera a ordem do juiz"], ["voz", "Com o STF", "o aviso já conta"]],
      },
      {
        t: "Honra ainda pede juiz",
        jeito: "honra",
        txt: "Há exceção: ofensa à <b>honra</b>, como a mentira contra Rita, continua com <b>ordem judicial</b> para a plataforma pagar. E-mail e <b>conversa privada</b> também. Ela <b>pode</b> tirar antes.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["caioTriste", "Honra", "calúnia, difamação, injúria"],
          ["env", "E-mail", "correspondência"],
          ["voz", "Conversa privada", "sigilo das mensagens"],
        ],
      },
      {
        t: "Chamaram Rita de ladra. E aí?",
        jeito: "honra",
        txt: "A rede foi avisada da postagem que chama Rita de ladra, manteve no ar, e não houve processo.",
        op: ["Já responde", "Só com ordem do juiz"],
        ok: 1,
        sim: "Ofensa à <b>honra</b> segue o art. 19: precisa de ordem judicial.",
        nao: "O aviso basta em outros ilícitos. Para a <b>honra</b>, a regra do juiz continua.",
        d: [
          "caminho",
          [
            ["golpista", "publica"],
            ["fone", "a rede mantém"],
            ["aluna2", "Rita sofre"],
          ],
        ],
      },
      {
        t: "Pagou para aparecer? Muda tudo",
        jeito: "pago",
        txt: "Depois, surge um anúncio de golpe. Em <b>anúncio pago</b> ou <b>robôs</b>, há <b>presunção de culpa</b>, que admite prova contrária: a plataforma responde <b>sem aviso</b>, salvo se agiu logo.",
        bt: "E os crimes mais graves?",
        d: [
          "compara",
          ["grupo", "post comum", "precisa de aviso", "regra geral"],
          ["=R$", "post pago", "ela ganhou para mostrar", "culpa presumida"],
        ],
      },
      {
        t: "Falhar uma vez não é falha de sistema",
        jeito: "sistema",
        txt: "Em crimes graves, como terrorismo e abuso infantil, ela deve agir <b>por conta própria</b>. Responde por <b>falha sistêmica</b>: não ter medidas adequadas. Um post <b>isolado</b> não basta.",
        bt: "E o que ela deve mostrar?",
        d: [
          "compara",
          ["=1", "caso isolado", "um escapou", "segue o aviso"],
          ["errado", "falha sistêmica", "não há medida que funcione", "responde"],
        ],
      },
      {
        t: "Deveres para todo dia",
        jeito: "deveres",
        txt: "<b>Sede e representante</b> no Brasil, <b>canal de denúncia</b> fácil, <b>relatório anual</b> e gestão de <b>riscos sistêmicos</b>, os que atingem muita gente.",
        bt: "E os registros?",
        d: [
          "lista",
          ["loja", "Sede no Brasil", "com representante"],
          ["voz", "Canal de denúncia", "com resposta e recurso"],
          ["doc", "Relatório anual", "avisos e anúncios"],
          ["lupa", "Riscos", "identificar e reduzir"],
        ],
      },
      {
        t: "Não guardar não é ser culpado",
        jeito: "registro",
        txt: "O Marco Civil diz: a opção por não guardar registros <b>não torna</b> o provedor responsável pelo que terceiros fizeram.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["caderno+x", "não guardou", "faltou o registro", "uma coisa"],
          ["golpista", "o golpe", "quem fez foi outro", "outra coisa"],
        ],
      },
      {
        t: "O site não guardou registros",
        jeito: "registro",
        txt: "Um site pequeno, sem fins econômicos, não guarda registro de acesso. Um usuário dele aplicou um golpe em Seu Jorge.",
        op: ["Paga só por isso", "Não paga só por isso"],
        ok: 1,
        sim: "Pela lei, <b>não guardar</b> não cria sozinho a culpa pelo que outro fez.",
        nao: "Não guardar registro não torna o site <b>culpado do golpe</b>, por si só.",
        d: [
          "caminho",
          [
            ["golpista", "o golpe"],
            ["tela", "o site pequeno"],
          ],
        ],
      },
      {
        real: "porordem",
        arte: liga(["na lei", LI, "ordem judicial", VE], ["aviso", AM, "fora do art. 19", CO]),
        por: "O item pergunta da <b>lei</b>. Nela é só <b>ordem judicial</b>; “notificação extrajudicial” foi acrescentada.",
      },
      {
        real: "naoguarda",
        arte: liga(["não guardar", LI, "sem culpa", VE]),
        por: "Não guardar <b>não cria, por si só</b>, a responsabilidade pelo ato de terceiros.",
      },
      {
        real: "t_honra",
        arte: liga(["honra", LI, "ordem judicial", VE], ["outro ilícito", AM, "aviso", VE]),
        por: "Para a honra, o STF <b>manteve</b> a ordem judicial como condição para responsabilizar.",
      },
    ],
    jeitos: {
      lei: [
        [
          {
            t: "É como o mural do prédio",
            txt: "O condomínio não escreveu o bilhete. Pela lei, só paga se o <b>juiz mandou tirar</b> e ele deixou.",
            d: [
              "caminho",
              [
                ["predio", "o juiz manda"],
                ["=bilhete", "continua lá"],
                ["=R$", "paga"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem é o provedor?",
            txt: "Se é a <b>operadora</b>, ela não responde pelo que publicam.",
            bt: "E se é o site?",
            d: ["frases", ["Operadora: <mark>não responde</mark>"]],
          },
          {
            t: "Houve ordem do juiz?",
            txt: "Pelo art. 19, sem ordem <b>específica</b>, não há dever de pagar.",
            bt: "Há exceção na própria lei?",
            d: ["frases", ["Ordem judicial <mark>específica</mark>"]],
          },
          {
            t: "Imagem íntima",
            txt: "Pelo art. 21, já bastava a <b>notificação</b> da vítima.",
            d: ["frases", ["Nudez sem autorização: <mark>aviso</mark>"]],
          },
        ],
      ],
      stf: [
        [
          {
            t: "É como o buraco na calçada",
            txt: "Se alguém avisou e o dono <b>não fez nada</b>, ele não pode dizer que não sabia.",
            d: [
              "caminho",
              [
                ["voz", "avisaram"],
                ["errado", "não fez nada"],
                ["=R$", "paga"],
              ],
            ],
          },
        ],
        [
          {
            t: "É crime ou ilícito?",
            txt: "A plataforma recebeu o aviso e <b>precisa avaliar</b>.",
            bt: "E se ficar em dúvida?",
            d: ["frases", ["<mark>Este perfil é falso.</mark>", "aviso"]],
          },
          {
            t: "Dúvida razoável",
            txt: "Se analisou com cuidado e a dúvida é séria, <b>não responde</b>.",
            d: ["frases", ["Analisei <mark>e há dúvida</mark>.", "precisa provar"]],
          },
        ],
      ],
      honra: [
        [
          {
            t: "É como a briga de vizinhos",
            txt: "Um diz que é ofensa, outro diz que é opinião. Quem decide é o <b>juiz</b>.",
            d: ["compara", ["voz", "ofensa?", "ou crítica", "duvidoso"], ["predio", "juiz", "olha o caso", "decide"]],
          },
        ],
        [
          {
            t: "O que foi atingido?",
            txt: "Fama e nome da pessoa: <b>honra</b>.",
            bt: "Então?",
            d: ["frases", ["Rita é <mark>ladra</mark>!", "honra"]],
          },
          {
            t: "Ordem judicial",
            txt: "A plataforma só paga se <b>descumprir</b>. Mas pode retirar por conta própria.",
            d: ["frases", ["Aviso: <mark>pode</mark> tirar. Juiz: <mark>deve</mark>."]],
          },
        ],
      ],
      pago: [
        [
          {
            t: "É como o cartaz que a loja aluga",
            txt: "Se ela <b>recebeu dinheiro</b> para pendurar o golpe, tinha de ter olhado.",
            d: [
              "caminho",
              [
                ["golpista", "paga"],
                ["loja", "pendura o cartaz"],
                ["caioTriste", "cai no golpe"],
              ],
            ],
          },
        ],
        [
          {
            t: "Alguém pagou?",
            txt: "Anúncio e <b>impulsionamento</b> têm regra mais dura.",
            bt: "E os robôs?",
            d: ["frases", ["<mark>Patrocinado</mark>", "regra dura"]],
          },
          {
            t: "Espalhamento artificial",
            txt: "Robôs e contas falsas também.",
            bt: "Ela pode se defender?",
            d: ["frases", ["10 mil <mark>robôs</mark> repetindo"]],
          },
          {
            t: "Pode provar",
            txt: "Presunção <b>relativa</b>: se agiu com cuidado e rápido, escapa.",
            d: ["frases", ["Tirei <mark>em minutos</mark>.", "pode escapar"]],
          },
        ],
      ],
      sistema: [
        [
          {
            t: "É como a peneira",
            txt: "Um grão que passa é <b>acaso</b>. Peneira furada é <b>falha do sistema</b>.",
            d: [
              "compara",
              ["=1 grão", "escapou um", "a peneira funciona", "isolado"],
              ["errado", "peneira furada", "passa tudo", "sistêmica"],
            ],
          },
        ],
        [
          {
            t: "É um dos crimes graves?",
            txt: "Terrorismo, atos antidemocráticos, suicídio, racismo, crimes contra mulheres e crianças, tráfico de pessoas.",
            bt: "A empresa tinha medidas?",
            d: ["frases", ["<mark>Crime grave</mark> da lista"]],
          },
          {
            t: "Tinha e funcionava?",
            txt: "Então um caso isolado <b>não é</b> falha sistêmica.",
            bt: "E se não tinha?",
            d: ["frases", ["Filtros, equipe, <mark>resposta rápida</mark>"]],
          },
          {
            t: "Falha sistêmica",
            txt: "Aí ela <b>responde</b>, mesmo sem aviso.",
            d: ["frases", ["Nenhuma medida", "responde"]],
          },
        ],
      ],
      deveres: [
        [
          {
            t: "É como a loja de porta aberta",
            txt: "Tem <b>endereço</b>, <b>balcão de reclamação</b> e mostra as <b>contas</b>.",
            d: [
              "lista",
              ["loja", "Endereço", "sede no Brasil"],
              ["voz", "Balcão", "canal de denúncia"],
              ["doc", "Contas", "relatório anual"],
            ],
          },
        ],
        [
          {
            t: "Alguém denunciou",
            txt: "A empresa confirma o recebimento e <b>explica</b> se tirou ou manteve.",
            bt: "Dá para discordar?",
            d: ["frases", ["Recebemos. <mark>Motivo: ...</mark>"]],
          },
          {
            t: "Dá para contestar",
            txt: "Os dois lados podem pedir <b>nova análise</b>.",
            bt: "E os grandes perigos?",
            d: ["frases", ["Não concordo. <mark>Revejam.</mark>"]],
          },
          {
            t: "Risco sistêmico",
            txt: "Monitorar, avaliar e gerir o que pode atingir <b>muita gente</b>.",
            d: ["frases", ["Golpe que <mark>se espalha</mark>", "risco sistêmico"]],
          },
        ],
      ],
      registro: [
        [
          {
            t: "É como a câmera da rua",
            txt: "A loja sem câmera não vira <b>cúmplice</b> do ladrão.",
            d: [
              "compara",
              ["olho+x", "sem câmera", "não gravou", "falta a prova"],
              ["golpista", "o ladrão", "fez o roubo", "é o culpado"],
            ],
          },
        ],
        [
          {
            t: "Quem causou o dano?",
            txt: "O <b>terceiro</b> que usou o serviço.",
            bt: "E não ter registro?",
            d: ["frases", ["O golpe foi do <mark>usuário</mark>."]],
          },
          {
            t: "Não basta",
            txt: "A lei diz que a opção de não guardar <b>não implica</b> essa responsabilidade.",
            d: ["frases", ["Sem registro <s>= culpado</s>"]],
          },
        ],
      ],
    },
    reais: {
      porordem: { jeito: "lei", dicas: ["infringente"] },
      naoguarda: { jeito: "registro" },
      t_honra: { jeito: "honra" },
      gratuita: { jeito: "lei" },
      t_anuncio: { jeito: "pago" },
      t_isolado: { jeito: "sistema" },
    },
    porques: {
      gratuita:
        "Dois erros: quem dá conexão <b>não pode</b> guardar o acesso aos sites e <b>não responde</b> pelo que terceiros publicam.",
      t_anuncio: "Em anúncio pago, a responsabilização pode vir <b>sem notificação</b>.",
      t_isolado: "Conteúdo <b>isolado</b> não basta para falha sistêmica. Aí vale a regra do aviso.",
    },
  },
];
