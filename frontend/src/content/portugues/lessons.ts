import { AM, CO, L, LI, M, S, VE, cx, fr, liga, w } from "../drawings/board";
import { ACORDO, MANUAL } from "../sources";
import type { Lesson } from "../types";

/* Aulas de Português. O formato está explicado em ../aulas.js */
export const lessons: Lesson[] = [
  {
    id: "palavras",
    capa: [["=a regra"], "aluna2", "betoFeliz"],
    nome: "Palavras: cada uma no seu papel",
    chaves: ["Português|Classes de palavras"],
    revisao: ["substantivos", "hoje", "apenas"],
    fontes: [
      [
        "Nomenclatura Gramatical Brasileira (as 10 classes)",
        "https://www.portaldalinguaportuguesa.org/?action=ngbras",
      ],
    ],
    nota: "Os nomes das classes vêm da norma oficial. Os truques, como o do plural, são deste treino.",
    passos: () => [
      {
        t: "O que são classes de palavras?",
        blocos: [
          "São os tipos de palavra. Cada tipo faz um trabalho na frase.",
          "A prova pergunta o tipo de uma palavra, e ele também ajuda na vírgula e na concordância.",
          "Nada. Este é o começo do Português.",
        ],
        bt: "Ver a primeira",
      },
      {
        t: "Uma dá o nome, a outra diz como é",
        jeito: "nome",
        txt: "No recado, <b>regra</b> dá nome a algo: é <b>substantivo</b>.<br><b>Nova</b> diz como a regra é: é <b>adjetivo</b>.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["A <mark>regra</mark> nova saiu.", "dá o nome: substantivo"],
          ["A regra <mark>nova</mark> saiu.", "diz como é: adjetivo"],
        ],
      },
      {
        t: "“Antigas” fala de quem?",
        jeito: "nome",
        txt: "Dona Lúcia anotou que Beto se perdeu na pasta. Ache o dono da característica.",
        op: ["regras", "Beto"],
        ok: 0,
        d: ["frases", ["As regras <mark>antigas</mark> confundiram Beto."]],
        sim: "O que é antigo ali? As <b>regras</b> da pasta. As duas palavras estão no plural, juntas.",
        nao: "Beto é quem se confundiu, mas o antigo são as <b>regras</b>. Se fosse Beto, a palavra seria “antigo”.",
      },
      {
        t: "Quem vem na frente do nome",
        jeito: "frente",
        txt: "A palavrinha que só apresenta o nome é o <b>artigo</b>: o, a, um, uma. A que conta é o <b>numeral</b>. Em “<b>Um</b> elevador parou”, dá para dizer “só um”? Então está contando: é numeral.",
        bt: "E a ação?",
      },
      {
        t: "A ação, e como ela acontece",
        jeito: "acao",
        txt: "No caderno da portaria, <b>chegou</b> é a ação: é <b>verbo</b>. <b>Cedo</b> e <b>hoje</b> dizem como e quando ela aconteceu: são <b>advérbios</b>.",
        bt: "Tem um truque?",
      },
      {
        t: "Pulo do gato: ponha no plural",
        jeito: "plural",
        txt: "Com dois porteiros, o <b>adjetivo</b> muda junto com o nome. O <b>advérbio</b> fica igual.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["O porteiro <mark>novo</mark> chegou <mark>cedo</mark>.", "um porteiro"],
          ["Os porteiros <mark>novos</mark> chegaram <mark>cedo</mark>.", "dois: “novos” mudou, “cedo” não"],
        ],
      },
      {
        t: "Que classe é “rápido”?",
        jeito: "plural",
        txt: "As duas pintoras acabaram a garagem logo. Veja se a palavra mudou junto com “pintoras”.",
        op: ["Adjetivo", "Advérbio"],
        ok: 1,
        d: ["frases", ["As pintoras terminaram <mark>rápido</mark>."]],
        sim: "“Pintoras” está no plural, e “rápido” não mudou. Ele diz <b>como terminaram</b>: é advérbio.",
        nao: "Se descrevesse as pintoras, seria “rápidas”. Ficou igual e diz <b>como terminaram</b>: é advérbio.",
      },
      {
        t: "As que ligam e a que sente",
        jeito: "ligam",
        txt: "<b>Preposição</b> liga palavras: pão <b>com</b> queijo. <b>Conjunção</b> liga ideias: li <b>e</b> entendi. <b>Interjeição</b> solta uma emoção: <b>ufa!</b> <b>Pronome</b> fica no lugar do nome: <b>ela</b>. Com as outras seis, são <b>10 classes</b>.",
        bt: "A pegadinha da prova",
      },
      {
        t: "A mesma palavra muda de trabalho",
        jeito: "muda",
        txt: "Agora chamam Beto de “o novo”. Não decore a palavra: olhe o que ela <b>faz</b> naquela frase.",
        bt: "Agora eu tento",
      },
      {
        t: "Aqui, “novo” é o quê?",
        jeito: "muda",
        txt: "Na mensagem sobre Beto, há outro nome para “novo” descrever?",
        op: ["Substantivo", "Adjetivo"],
        ok: 0,
        d: ["frases", ["O <mark>novo</mark> aprendeu tudo."]],
        sim: "“O novo” dá nome à pessoa que aprendeu: Beto. Não há outro nome para ele descrever.",
        nao: "A palavra não descreve outro nome: “o novo” é quem aprendeu. É substantivo. Em “o porteiro novo”, seria adjetivo.",
      },
      {
        real: "notaveis",
        arte: fr([w("cidadãos", "n", "s"), w("notáveis", "c", "j")].join(" &nbsp; "), [
          ["j", "s", "como eles são?", "cima", "", 34],
        ]),
        por: "“Notáveis” diz <b>como são</b> os cidadãos, e os dois estão no plural.",
      },
      {
        real: "consenso",
        arte: liga(["o consenso", AM, "dá nome", VE], ["de quem?", LI, "de muitos", VE]),
        por: "“Consenso” dá nome a um acordo: é <b>substantivo</b>. E consenso é de muita gente, não opinião de uma pessoa.",
      },
      {
        real: "mais",
        arte: fr([w("não"), w("consegue", "a", "v"), w("mais", "v", "d")].join(" "), [
          ["d", "v", "até quando?", "cima", "", 42],
        ]),
        por: "“Mais” acompanha o verbo e dá ideia de <b>tempo</b>: antes conseguia, agora não. É advérbio.",
      },
    ],
    jeitos: {
      nome: [
        [
          {
            t: "É como a etiqueta do pote",
            txt: "Em cima está escrito <b>bolo</b>: é o nome. Embaixo alguém anotou <b>fresco</b>: é como ele está.",
            d: [
              "compara",
              ["bolo", "bolo", "dá nome à coisa", "substantivo"],
              ["=fresco", "fresco", "diz como ela está", "adjetivo"],
            ],
          },
        ],
        [
          {
            t: "Procure o nome",
            txt: "Que palavra dá nome a um lugar? <b>Padaria</b>. É substantivo.",
            bt: "E a outra?",
            d: ["frases", ["A <mark>padaria</mark> nova abriu.", "o que abriu? a padaria"]],
          },
          {
            t: "Pergunte: como é?",
            txt: "Como é a padaria? <b>Nova</b>. A palavra que responde é o adjetivo.",
            d: ["frases", ["A padaria <mark>nova</mark> abriu.", "como ela é? nova"]],
          },
        ],
      ],
      frente: [
        [
          {
            t: "É como pedir no balcão",
            txt: "Você pode falar do bolo, <b>contar</b> os bolos ou dizer <b>de quem</b> é o bolo. Muda a palavrinha da frente.",
            d: [
              "frases",
              ["<mark>O</mark> bolo", "só apresenta: artigo"],
              ["<mark>Dois</mark> bolos", "conta: numeral"],
              ["<mark>Meu</mark> bolo", "diz de quem é: pronome"],
            ],
          },
        ],
        [
          {
            t: "O artigo só apresenta",
            txt: "São poucos: <b>o, a, os, as, um, uma, uns, umas</b>.",
            bt: "E para contar?",
            d: [
              "frases",
              ["<mark>O</mark> pão acabou.", "um pão que já conhecemos"],
              ["<mark>Um</mark> pão acabou.", "um pão qualquer"],
            ],
          },
          {
            t: "O numeral conta ou põe em ordem",
            txt: "Pergunte “quantos?” ou “em que lugar?”.",
            bt: "E o pronome?",
            d: [
              "frases",
              ["<mark>Três</mark> pães", "quantos? três"],
              ["O <mark>terceiro</mark> pão", "em que lugar? terceiro"],
            ],
          },
          {
            t: "O pronome troca ou acompanha",
            txt: "Ele fica no lugar do nome, ou anda com ele para dizer de quem é ou onde está.",
            d: [
              "frases",
              ["<s>Ana</s> <mark>Ela</mark> chegou.", "ficou no lugar do nome"],
              ["<mark>Este</mark> pão é <mark>meu</mark>.", "qual pão? de quem?"],
            ],
          },
        ],
      ],
      acao: [
        [
          {
            t: "É como uma receita",
            txt: "A receita manda <b>fazer</b> algo e diz <b>de que jeito</b>.",
            d: [
              "frases",
              ["<mark>Misture</mark> devagar.", "o que fazer: verbo"],
              ["Misture <mark>devagar</mark>.", "de que jeito: advérbio"],
            ],
          },
        ],
        [
          {
            t: "O verbo muda com o tempo",
            txt: "Tente pôr no passado e no futuro. Se a palavra mudar, é <b>verbo</b>.",
            bt: "E o advérbio?",
            d: ["frases", ["Ana <mark>vendeu</mark> pão.", "ontem"], ["Ana <mark>venderá</mark> pão.", "amanhã"]],
          },
          {
            t: "O advérbio responde uma pergunta",
            txt: "Como? Onde? Quando? A palavra que responde é o <b>advérbio</b>.",
            d: [
              "frases",
              ["Ana vende <mark>bem</mark>.", "como?"],
              ["Ana vende <mark>aqui</mark>.", "onde?"],
              ["Ana vende <mark>sempre</mark>.", "quando?"],
            ],
          },
        ],
      ],
      plural: [
        [
          {
            t: "É como dançar",
            txt: "O adjetivo dança em par: o nome muda, ele muda junto. O advérbio dança <b>sozinho</b>.",
            d: [
              "compara",
              ["grupo", "em par", "meninas altas", "adjetivo"],
              ["betoFeliz", "sozinho", "elas falam alto", "advérbio"],
            ],
          },
        ],
        [
          {
            t: "Teste o adjetivo",
            txt: "Um pão vira dois. <b>Barato</b> teve de mudar também. É adjetivo.",
            bt: "E o outro?",
            d: [
              "frases",
              ["O pão é <mark>barato</mark>.", "um"],
              ["Os pães são <mark>baratos</mark>.", "dois: mudou junto"],
            ],
          },
          {
            t: "Teste o advérbio",
            txt: "Agora <b>caro</b> ficou igual, mesmo com dois pães. É advérbio.",
            d: [
              "frases",
              ["O pão custa <mark>caro</mark>.", "um"],
              ["Os pães custam <mark>caro</mark>.", "dois: ficou igual"],
            ],
          },
        ],
      ],
      ligam: [
        [
          {
            t: "É como montar um sanduíche",
            txt: "A <b>preposição</b> junta os ingredientes. A <b>conjunção</b> junta um pedido ao outro. A <b>interjeição</b> é o que você solta ao morder.",
            d: [
              "frases",
              ["Pão <mark>com</mark> queijo", "liga palavras"],
              ["Comi <mark>e</mark> gostei.", "liga ideias"],
              ["<mark>Hum!</mark>", "mostra emoção"],
            ],
          },
        ],
        [
          {
            t: "Preposição: liga palavras",
            txt: "Troque a palavrinha, e muda o sentido da ligação.",
            bt: "E a conjunção?",
            d: ["frases", ["Café <mark>com</mark> leite", "junto"], ["Café <mark>sem</mark> leite", "separado"]],
          },
          {
            t: "Conjunção: liga ideias",
            txt: "De cada lado há uma ação inteira. A conjunção mostra a relação entre elas.",
            bt: "E a que sente?",
            d: [
              "frases",
              ["Choveu, <mark>mas</mark> vendi.", "uma ideia vai contra a outra"],
              ["Fechei <mark>porque</mark> choveu.", "uma explica a outra"],
            ],
          },
          {
            t: "Interjeição: é emoção",
            txt: "Ela costuma vir sozinha e com ponto de exclamação.",
            d: ["frases", ["<mark>Ufa!</mark> Acabou.", "alívio"], ["<mark>Oba!</mark> Tem bolo.", "alegria"]],
          },
        ],
      ],
      muda: [
        [
          {
            t: "É como o Caio",
            txt: "Caio já foi do caixa e hoje é entregador. É a mesma pessoa em <b>outro trabalho</b>. Com a palavra é igual.",
            d: [
              "compara",
              ["caio", "no caixa", "Caio vende", "um trabalho"],
              ["carro", "na entrega", "Caio leva", "outro trabalho"],
            ],
          },
        ],
        [
          {
            t: "Aqui é ação",
            txt: "Dá para dizer “jantei” e “jantarei”. É <b>verbo</b>.",
            bt: "E se mudar a frase?",
            d: ["frases", ["Vou <mark>jantar</mark> cedo.", "o que vou fazer?"]],
          },
          {
            t: "Aqui é nome",
            txt: "Agora <b>jantar</b> é uma coisa que esfriou, e tem um “o” na frente. É <b>substantivo</b>.",
            d: ["frases", ["O <mark>jantar</mark> esfriou.", "o que esfriou?"]],
          },
        ],
      ],
    },
    reais: {
      notaveis: { jeito: "nome" },
      consenso: { jeito: "nome", dicas: ["subjetividade discursiva"] },
      mais: { jeito: "acao", dicas: ["empregada"] },
      substantivos: { jeito: "muda", dicas: ["legitimidade"] },
      hoje: { jeito: "acao" },
      apenas: { jeito: "plural", dicas: ["vocábulos"] },
    },
    porques: {
      substantivos:
        "Parece armadilha, mas está certo: ali a palavra diz <b>como são</b> os aspectos. Vale o trabalho na frase, não o nome da palavra.",
      hoje: "“Hoje” diz <b>quando</b>. É advérbio de tempo.",
      apenas:
        "“Apenas” nunca vira plural: é <b>advérbio</b>. Como o item fala das duas palavras, uma errada já derruba tudo.",
    },
  },

  {
    id: "oracoes",
    capa: [["escola"], "aluna1", "caio"],
    nome: "Orações que se ligam",
    depois: "palavras",
    chaves: ["Português|Coordenação entre orações e termos", "Português|Subordinação entre orações e termos"],
    revisao: ["biopirataria", "cabralina", "ques"],
    fontes: [
      [
        "Nomenclatura Gramatical Brasileira (tipos de período e de oração)",
        "https://www.portaldalinguaportuguesa.org/?action=ngbras",
      ],
    ],
    nota: "Os nomes das orações vêm da norma oficial. Os testes de troca, como “isso” e “o qual”, são truques de estudo.",
    passos: () => [
      {
        t: "O que é uma oração?",
        blocos: [
          "É um pedaço de frase com um verbo.",
          "Para entender frase comprida e acertar a vírgula.",
          "Verbo é a palavra da ação ou do estado: abriu, vende, é.",
        ],
        bt: "Contar os verbos",
      },
      {
        t: "Cada verbo puxa uma oração",
        jeito: "verbo",
        txt: "Na mensagem há duas ações, <b>faltou</b> e <b>atrasou</b>: duas orações. A frase toda é o <b>período</b>: <b>simples</b> com uma, <b>composto</b> com mais.",
        bt: "Agora eu tento",
        d: ["frases", ["A luz <mark>faltou</mark> e a prova <mark>atrasou</mark>.", "dois verbos, duas orações"]],
      },
      {
        t: "Quantas orações há aqui?",
        jeito: "verbo",
        txt: "É o recado da professora Rita à diretora. Conte os verbos.",
        op: ["Duas", "Três"],
        ok: 1,
        d: ["frases", ["O portão abriu, mas a luz faltou e a prova atrasou."]],
        sim: "<b>Abriu, faltou, atrasou</b>: três verbos, três orações.",
        nao: "São três: <b>abriu</b>, <b>faltou</b> e <b>atrasou</b>. O portão abrir também é uma ação.",
      },
      {
        t: "Lado a lado: coordenadas",
        jeito: "coord",
        txt: "“A luz voltou <b>e</b> a prova começou.” Nenhuma oração depende da outra: são <b>coordenadas</b>. A palavra do meio diz a ideia e dá o nome.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=e", "Aditiva", "soma uma à outra"],
          ["=mas", "Adversativa", "contraste: vai contra"],
          ["=ou", "Alternativa", "uma ou a outra"],
          ["=logo", "Conclusiva", "conclusão: o que se deduz"],
          ["=pois", "Explicativa", "explica o que se disse"],
        ],
      },
      {
        t: "Que ideia o “portanto” traz?",
        jeito: "coord",
        txt: "Caio diz que estudou muito. A segunda parte é o resultado disso, ou vai contra?",
        op: ["Conclusão", "Contraste"],
        ok: 0,
        d: ["frases", ["Estudei muito, <mark>portanto</mark> estou tranquilo."]],
        sim: "Caio estudou, e daí tira que está tranquilo: o mesmo que “logo”. É <b>conclusiva</b>.",
        nao: "Ficar tranquilo não vai contra estudar: vem disso. Troque por “logo” e continua certo. É conclusão.",
      },
      {
        t: "Pendurada na outra: subordinada",
        jeito: "subord",
        txt: "“A diretora disse” é a <b>principal</b>. “Que a prova continua” completa o que ela disse: é a <b>subordinada</b>.",
        bt: "Os três tipos",
        d: [
          "frases",
          ["<mark>A diretora disse</mark> que a prova continua.", "principal"],
          ["A diretora disse <mark>que a prova continua</mark>.", "subordinada: completa a outra"],
        ],
      },
      {
        t: "Três trabalhos, três testes",
        jeito: "testes",
        txt: "A subordinada leva o nome da classe que imita. Vira “isso”? É <b>substantiva</b>. O “que” vira “a qual”? É <b>adjetiva</b>, e esse “que” é <b>pronome relativo</b>. Diz quando, por quê ou em que condição? É <b>adverbial</b>.",
        bt: "Agora eu tento",
      },
      {
        t: "Que tipo é a parte em destaque?",
        jeito: "testes",
        txt: "É a mensagem de Caio depois da prova. Tente trocar o destaque por “isso” e o “que” por “a qual”.",
        op: ["Substantiva", "Adjetiva"],
        ok: 0,
        d: ["frases", ["Caio avisou <mark>que a prova foi difícil</mark>."]],
        sim: "“Caio avisou <b>isso</b>.” Funcionou: é substantiva.",
        nao: "“Caio avisou <b>isso</b>” funciona. “Avisou a qual a prova” não faz sentido. Então é substantiva.",
      },
      {
        t: "Uma vírgula muda quem é",
        jeito: "virgula",
        txt: "<b>Pulo do gato:</b> a adjetiva <b>sem</b> vírgula separa um grupo, só quem faltou: é <b>restritiva</b>. <b>Com</b> vírgulas, explica algo sobre todos, e diz que a turma faltou: é <b>explicativa</b>.",
        bt: "Questões da prova",
        d: [
          "frases",
          ["Os alunos <mark>que faltaram</mark> farão a prova sábado.", "sem vírgula: só quem faltou"],
          ["Os alunos<mark>, que faltaram,</mark> farão a prova sábado.", "com vírgulas: todos"],
        ],
      },
      {
        real: "mascara",
        arte: S(70, cx(4, 8, 116, 46, "protegidas", VE) + M(150, 36, "mas") + cx(180, 8, 116, 46, "doíam", CO)),
        por: "O “<b>mas</b>” põe uma ideia contra a outra: contraposição.",
      },
      {
        real: "historias",
        arte: S(
          118,
          cx(4, 6, 136, 46, "explica que...", AM) +
            L("M146 29H162", "azul") +
            cx(168, 6, 128, 46, "explica isso", VE) +
            M(150, 86, "funcionou com “isso”:") +
            M(150, 110, "substantiva"),
        ),
        por: "“O autor explica <b>isso</b>.” A troca funciona: é <b>substantiva</b>, não adjetiva.",
      },
      {
        real: "agente",
        arte: liga(["sem vírgula", CO, "restringe", VE], ["com vírgula", LI, "explica", VE]),
        por: "Não há vírgula antes do “que”. A oração <b>restringe</b>: diz qual tipo de agente passivo.",
      },
    ],
    jeitos: {
      verbo: [
        [
          {
            t: "É como contar motores",
            txt: "Cada carro da rua tem um motor. Cada oração tem um <b>verbo</b>. Contou os verbos, contou as orações.",
            d: [
              "lista",
              ["=1 motor", "Um carro", "um verbo, uma oração"],
              ["=2 motores", "Dois carros", "dois verbos, duas orações"],
            ],
          },
        ],
        [
          {
            t: "Ache as ações",
            txt: "Procure o que aconteceu. Aqui, foram <b>duas coisas</b>.",
            bt: "E agora?",
            d: ["frases", ["<mark>Choveu</mark> e a rua <mark>alagou</mark>.", "dois verbos"]],
          },
          {
            t: "Corte entre elas",
            txt: "Cada pedaço ficou com o seu verbo. São <b>duas orações</b>.",
            bt: "Que nome tem o todo?",
            d: ["frases", ["<mark>Choveu</mark>", "oração 1"], ["<mark>e a rua alagou</mark>", "oração 2"]],
          },
          {
            t: "O todo é o período",
            txt: "Vai da letra maiúscula até o ponto. Uma oração: <b>simples</b>. Duas ou mais: <b>composto</b>.",
            d: [
              "lista",
              ["=1 oração", "Período simples", "Choveu."],
              ["=2 orações", "Período composto", "Choveu e a rua alagou."],
            ],
          },
        ],
      ],
      coord: [
        [
          {
            t: "É como dois vizinhos",
            txt: "Cada um tem a sua casa e vive sem o outro. Só um <b>portão</b> liga as duas: é a palavrinha do meio.",
            d: [
              "compara",
              ["=Li.", "uma casa", "faz sentido sozinha"],
              ["=Entendi.", "outra casa", "faz sentido sozinha"],
            ],
          },
        ],
        [
          {
            t: "Separe as duas",
            txt: "Ponha um ponto no meio. Se as duas continuam de pé, são <b>coordenadas</b>.",
            bt: "E a palavra do meio?",
            d: ["frases", ["Li <mark>e</mark> entendi.", "juntas"], ["Li. Entendi.", "separadas, e tudo bem"]],
          },
          {
            t: "A palavra do meio dá o nome",
            txt: "Veja o que ela faz com as duas ideias. O nome da oração <b>vem daí</b>.",
            d: [
              "lista",
              ["=e", "Aditiva", "soma uma à outra"],
              ["=mas", "Adversativa", "uma vai contra a outra"],
              ["=ou", "Alternativa", "uma ou a outra"],
              ["=logo", "Conclusiva", "o resultado do raciocínio"],
              ["=pois", "Explicativa", "o motivo"],
            ],
          },
        ],
      ],
      subord: [
        [
          {
            t: "É como o quadro no prego",
            txt: "O prego fica na parede sozinho. O quadro, <b>sem o prego, cai</b>.",
            d: [
              "compara",
              ["prego", "a principal", "segura a outra", "Ana disse"],
              ["quadro", "a subordinada", "precisa de apoio", "que abriu"],
            ],
          },
        ],
        [
          {
            t: "Leia só um pedaço",
            txt: "Fica faltando alguma coisa, não fica? É sinal de <b>subordinada</b>.",
            bt: "Onde ela se apoia?",
            d: ["frases", ["<mark>que o pão acabou</mark>", "quem disse? como assim?"]],
          },
          {
            t: "Ache o apoio",
            txt: "“Ana disse” é a <b>principal</b>. A outra conta o que ela disse.",
            d: ["frases", ["<mark>Ana disse</mark> que o pão acabou.", "a principal segura a outra"]],
          },
        ],
      ],
      testes: [
        [
          {
            t: "É como trocar uma palavra",
            txt: "No lugar de uma palavra só, entra uma oração inteira. Ela faz <b>o mesmo trabalho</b>.",
            d: [
              "frases",
              ["Quero <mark>pão</mark>.<br>Quero <mark>que abra</mark>.", "no lugar de um substantivo"],
              ["Pão <mark>quente</mark>.<br>Pão <mark>que queima</mark>.", "no lugar de um adjetivo"],
              ["Saí <mark>cedo</mark>.<br>Saí <mark>quando abriu</mark>.", "no lugar de um advérbio"],
            ],
          },
        ],
        [
          {
            t: "Teste 1: “isso”",
            txt: "Troque a oração por <b>isso</b>. Se funcionar, é <b>substantiva</b>.",
            bt: "E se não der?",
            d: [
              "frases",
              ["Ana disse <mark>que o pão acabou</mark>."],
              ["Ana disse <mark>isso</mark>.", "funcionou: substantiva"],
            ],
          },
          {
            t: "Teste 2: “o qual”",
            txt: "Troque só o <b>que</b> por “o qual” ou “a qual”. Se funcionar, é <b>adjetiva</b>, e esse “que” é um <b>pronome relativo</b>.",
            bt: "E se não der também?",
            d: [
              "frases",
              ["O bolo <mark>que</mark> sobrou é meu."],
              ["O bolo <mark>o qual</mark> sobrou é meu.", "funcionou: adjetiva"],
            ],
          },
          {
            t: "Teste 3: qual pergunta responde?",
            txt: "Se diz quando, por quê ou em que condição, é <b>adverbial</b>.",
            d: [
              "frases",
              ["Fechei <mark>quando choveu</mark>.", "quando?"],
              ["Fechei <mark>porque choveu</mark>.", "por quê?"],
              ["Fecho <mark>se chover</mark>.", "em que condição?"],
            ],
          },
        ],
      ],
      virgula: [
        [
          {
            t: "É como chamar na fila",
            txt: "“Quem está de boné pode entrar” chama <b>só alguns</b>. “Vocês, que estão de boné, podem entrar” chama <b>todos</b>.",
            d: [
              "compara",
              ["=sem vírgula", "só alguns", "separa quem tem boné", "restringe"],
              ["=com vírgula", "todos", "e todos têm boné", "explica"],
            ],
          },
        ],
        [
          {
            t: "Sem vírgula",
            txt: "Uns queimaram, outros não. Só os queimados foram para o lixo. A oração <b>restringe</b>.",
            bt: "Ponha a vírgula",
            d: ["frases", ["Os pães <mark>que queimaram</mark> foram para o lixo.", "quais pães? só esses"]],
          },
          {
            t: "Com vírgula",
            txt: "Agora todos queimaram, e todos foram para o lixo. A oração só <b>explica</b> algo sobre eles.",
            d: ["frases", ["Os pães<mark>, que queimaram,</mark> foram para o lixo.", "todos os pães"]],
          },
        ],
      ],
    },
    reais: {
      mascara: { jeito: "coord", dicas: ["atrozes", "contraposição"] },
      historias: { jeito: "testes", dicas: ["sintaticamente"] },
      agente: { jeito: "virgula", dicas: ["agente passivo"] },
      biopirataria: { jeito: "coord", dicas: ["sujeitos"] },
      cabralina: { jeito: "testes", dicas: ["cabralina", "função adverbial"] },
      ques: { jeito: "testes", dicas: ["vocábulo", "aprendera"] },
    },
    porques: {
      biopirataria:
        "Dois verbos e dois sujeitos: o <b>problema</b> continua, a <b>biopirataria</b> é constante. As orações estão lado a lado, ligadas por “e”.",
      cabralina: "O “<b>se</b>” põe uma condição: só compreende se apreciar desde antes. É subordinada adverbial.",
      ques: "Só o segundo é relativo: “uma voz <b>a qual</b> vinha”. No primeiro, “explicou <b>isso</b>”: ali o “que” é conjunção.",
    },
  },

  {
    id: "conectivos",
    capa: [["=chuva", "bolo"], "aluna2", "ana"],
    nome: "Palavras que ligam ideias",
    depois: "oracoes",
    chaves: ["Português|Conectivos e sequência do texto", "Português|Coesão: referência, substituição e repetição"],
    revisao: ["embora", "masno", "naoobst"],
    fontes: [
      [
        "Nomenclatura Gramatical Brasileira: os tipos de conjunção",
        "https://www.portaldalinguaportuguesa.org/?action=ngbras",
      ],
    ],
    nota: "Os nomes dos tipos vêm da norma oficial. Os exemplos e os testes são deste treino.",
    passos: () => [
      {
        t: "O que uma palavrinha muda?",
        blocos: [
          "São as palavras que mostram a relação entre duas ideias: contra, motivo, resultado.",
          "É um dos assuntos que mais caem. A prova diz que “contudo” é conclusão e espera você concordar.",
          "Conjunção liga ideias. Oração é um pedaço de frase com verbo.",
        ],
        bt: "Trocar a primeira",
      },
      {
        t: "Uma ideia contra a outra",
        jeito: "contra",
        txt: "O <b>mas</b> traz a ideia que pesa mais: é <b>contraste</b>. O <b>embora</b> traz um obstáculo que <b>não impediu</b>: é <b>concessão</b>.",
        bt: "Há outras iguais?",
        d: [
          "frases",
          ["Choveu, <mark>mas</mark> abrimos.", "abrir pesa mais"],
          ["<mark>Embora</mark> chovesse, abrimos.", "a chuva não impediu"],
        ],
      },
      {
        t: "Quem pode entrar no lugar",
        jeito: "troca",
        txt: "Do mesmo grupo, <b>troca de lugar</b> sem mudar a ideia. <b>Portanto</b> é de outro: tira uma <b>conclusão</b>. E depois de “embora” o verbo muda: “<b>chovesse</b>”, no <b>subjuntivo</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=mas", "porém, contudo, todavia", "contraste"],
          ["=porém", "no entanto, não obstante", "contraste também"],
          ["=embora", "ainda que, mesmo que", "concessão"],
          ["=portanto", "logo, por isso", "conclusão"],
        ],
      },
      {
        t: "Que ideia o “porém” traz?",
        jeito: "contra",
        txt: "É o que Dona Lúcia contou sobre a fila da padaria. Pense na relação entre as duas partes.",
        op: ["Contraste", "Conclusão"],
        ok: 0,
        d: ["frases", ["A fila era longa, <mark>porém</mark> andou rápido."]],
        sim: "Dá para trocar por “mas”. Fila longa e andar rápido vão <b>uma contra a outra</b>.",
        nao: "Tente trocar por “portanto”: “a fila era longa, portanto andou rápido”. Não faz sentido. Com “mas”, faz: é <b>contraste</b>.",
      },
      {
        t: "O motivo e o resultado",
        jeito: "causa",
        txt: "Pergunte <b>o que veio primeiro</b>. O que veio antes é a <b>causa</b>. O que veio depois é a <b>consequência</b>. A <b>conclusão</b> é o que você deduz.",
        bt: "E o objetivo?",
        d: [
          "frases",
          ["Fechei <mark>porque</mark> choveu.", "causa: já que, uma vez que"],
          ["Choveu <mark>tanto que</mark> fechei.", "consequência: de modo que"],
          ["Choveu, <mark>portanto</mark> fechei.", "conclusão: logo, por isso"],
        ],
      },
      {
        t: "Para quê? Em que condição?",
        jeito: "fim",
        txt: "<b>Finalidade</b> é o que se <b>quer</b>, e pode nem acontecer. Consequência é o que <b>aconteceu</b>. <b>Condição</b> é o que precisa ocorrer para o resto valer. <b>Adição</b> só soma.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["Abri cedo <mark>para</mark> vender mais.", "finalidade: a fim de que"],
          ["Abro cedo <mark>se</mark> houver pão.", "condição: caso, desde que"],
          ["Vendo pão e <mark>também</mark> café.", "adição: além disso, como também"],
        ],
      },
      {
        t: "Finalidade ou consequência?",
        jeito: "fim",
        txt: "É o que Ana contou a Dona Lúcia. Veja que ideia a palavra marcada traz.",
        op: ["Finalidade", "Consequência"],
        ok: 0,
        d: ["frases", ["Ana estudou <mark>para</mark> abrir a loja."]],
        sim: "Abrir a loja era o que ela <b>queria</b>. Para quê? Finalidade.",
        nao: "A frase não diz que ela já abriu. Diz o que ela <b>queria</b>: é finalidade.",
      },
      {
        t: "Palavras que apontam para trás",
        jeito: "coesao",
        txt: "<b>Ela</b>, <b>isso</b> e <b>esse</b> evitam repetir. Ache de quem elas falam. Essa costura do texto se chama <b>coesão</b>.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["Ana saiu. <mark>Ela</mark> volta logo.", "ela = Ana"],
          ["A loja fechou. <mark>Isso</mark> assustou Beto.", "isso = a loja ter fechado"],
        ],
      },
      {
        t: "“Isso” fala de quê?",
        jeito: "coesao",
        txt: "É o aviso de Ana a quem ficou esperando. Troque “isso” por cada resposta.",
        op: ["Do forno", "De o forno ter quebrado"],
        ok: 1,
        d: ["frases", ["O forno quebrou. <mark>Isso</mark> atrasou os pães."]],
        sim: "O que atrasou foi o <b>acontecimento</b>, e não o forno em si.",
        nao: "O forno sozinho não atrasa nada. O que atrasou foi <b>ele ter quebrado</b>. “Isso” retoma a frase inteira.",
      },
      {
        real: "contudo",
        arte: liga(["contudo", LI, "contraste", VE], ["portanto", AM, "conclusão", VE]),
        por: "“Contudo” é do grupo do <b>mas</b>: contraste. Trocar por “portanto” muda a ideia.",
      },
      {
        real: "paraque",
        arte: liga(["o que se quer", LI, "finalidade", VE], ["o que ocorreu", AM, "consequência", VE]),
        por: "Os conventos serviam <b>para quê?</b> Para formar adultos. É <b>finalidade</b>.",
      },
      {
        real: "afim",
        arte: liga(["a fim de que", LI, "finalidade", VE]),
        por: "“A fim de que” é o mesmo que “<b>para que</b>”: mostra a finalidade.",
      },
    ],
    jeitos: {
      contra: [
        [
          {
            t: "É como o cabo de guerra",
            txt: "Cada ideia puxa para um lado. No <b>mas</b>, ganha a que vem depois dele. No <b>embora</b>, <b>perde</b> a que vem com ele.",
            d: [
              "compara",
              ["=mas+ok", "a ideia do “mas”", "é a que ganha", "contraste"],
              ["=embora+x", "a do “embora”", "tentou e não impediu", "concessão"],
            ],
          },
        ],
        [
          {
            t: "As ideias combinam?",
            txt: "Choveu, e o esperado é fechar. Só que abrimos. Uma vai <b>contra</b> a outra.",
            bt: "Que palavra usar?",
            d: ["muda", ["=choveu", "O esperado", "fechar a loja"], ["=abrimos", "O que houve", "a loja abriu"]],
          },
          {
            t: "Com “mas”",
            txt: "Ele fica <b>junto da ideia que vence</b>: abrimos.",
            bt: "E com “embora”?",
            d: ["frases", ["Choveu, <mark>mas abrimos</mark>.", "esta venceu"]],
          },
          {
            t: "Com “embora”",
            txt: "Ele fica <b>junto da ideia que perdeu</b>: a chuva. E o verbo muda para “chovesse”.",
            d: ["frases", ["<mark>Embora chovesse</mark>, abrimos.", "esta não impediu"]],
          },
        ],
      ],
      troca: [
        [
          {
            t: "É como trocar de camisa do time",
            txt: "Camisa do mesmo time pode trocar: o jogo segue igual. Camisa <b>do outro time</b> muda tudo.",
            d: [
              "compara",
              ["=mas+ok", "mesmo time", "porém, contudo, no entanto", "pode trocar"],
              ["=portanto+x", "outro time", "logo, por isso, então", "muda a ideia"],
            ],
          },
        ],
        [
          {
            t: "Troque dentro do grupo",
            txt: "A ideia ficou igual. A troca <b>é aceita</b>.",
            bt: "E fora do grupo?",
            d: [
              "frases",
              ["Choveu, <mark>mas</mark> abrimos."],
              ["Choveu; <mark>no entanto</mark>, abrimos.", "mesma ideia"],
            ],
          },
          {
            t: "Troque por outro grupo",
            txt: "Agora parece que abrimos <b>por causa</b> da chuva. A ideia mudou.",
            bt: "E entre mas e embora?",
            d: ["frases", ["Choveu, <mark>portanto</mark> abrimos.", "mudou o sentido"]],
          },
          {
            t: "Olhe também o verbo",
            txt: "“Embora <b>choveu</b>” soa errado. Ele pede “<b>chovesse</b>”. Trocar só a palavrinha estraga a frase.",
            d: ["frases", ["<s>Embora choveu</s>", "errado"], ["Embora <mark>chovesse</mark>", "certo"]],
          },
        ],
      ],
      causa: [
        [
          {
            t: "É como o dominó",
            txt: "A primeira peça derruba a segunda. A que <b>empurra</b> é a causa. A que <b>cai</b> é a consequência.",
            d: [
              "caminho",
              [
                ["=choveu", "empurrou: causa"],
                ["=fechei", "caiu: consequência"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que veio primeiro?",
            txt: "Primeiro choveu. Depois fechei. A chuva é a <b>causa</b>.",
            bt: "Onde está a palavrinha?",
            d: [
              "caminho",
              [
                ["=choveu", "primeiro"],
                ["=fechei", "depois"],
              ],
            ],
          },
          {
            t: "Ela está na causa?",
            txt: "“Porque” vem colado <b>no motivo</b>.",
            bt: "E se estiver no resultado?",
            d: ["frases", ["Fechei <mark>porque choveu</mark>.", "colado no motivo: causa"]],
          },
          {
            t: "Ou está no resultado?",
            txt: "“Tanto que” e “portanto” vêm colados <b>no resultado</b>.",
            d: [
              "frases",
              ["Choveu <mark>tanto que fechei</mark>.", "o que aconteceu: consequência"],
              ["Choveu, <mark>portanto fechei</mark>.", "o que se deduz: conclusão"],
            ],
          },
        ],
      ],
      fim: [
        [
          {
            t: "É como planejar uma viagem",
            txt: "Você junta dinheiro <b>para</b> viajar: é o plano. Viaja <b>se</b> tiver folga: é a condição. Leva mala <b>e também</b> mochila: é a soma.",
            d: [
              "lista",
              ["=para", "O plano", "finalidade"],
              ["=se", "Depende de algo", "condição"],
              ["=também", "Mais uma coisa", "adição"],
            ],
          },
        ],
        [
          {
            t: "Pergunte: para quê?",
            txt: "Se a frase responde, é <b>finalidade</b>.",
            bt: "E se não responder?",
            d: ["frases", ["Abri cedo <mark>para vender mais</mark>.", "para quê? vender mais"]],
          },
          {
            t: "Pergunte: em que condição?",
            txt: "Se uma coisa <b>depende</b> da outra, é condição.",
            bt: "E se só somar?",
            d: ["frases", ["Abro cedo <mark>se houver pão</mark>.", "sem pão, não abro"]],
          },
          {
            t: "Só somou?",
            txt: "Pôs mais uma informação do mesmo lado. É <b>adição</b>.",
            d: ["frases", ["Vendo pão <mark>como também</mark> café.", "pão + café"]],
          },
        ],
      ],
      coesao: [
        [
          {
            t: "É como apontar com o dedo",
            txt: "Em vez de repetir o nome, você aponta: <b>ela</b>. Quem ouve olha para trás e acha quem é.",
            d: [
              "caminho",
              [
                ["=ela", "a palavra que aponta"],
                ["ana", "a pessoa de antes"],
              ],
            ],
          },
        ],
        [
          {
            t: "Aponta para um nome?",
            txt: "Troque a palavra pelo nome. Se a frase funciona, achou.",
            bt: "E se não for um nome?",
            d: [
              "frases",
              ["Ana saiu. <mark>Ela</mark> volta logo."],
              ["Ana saiu. <mark>Ana</mark> volta logo.", "funcionou"],
            ],
          },
          {
            t: "Ou para uma ideia inteira?",
            txt: "“Isso” costuma retomar <b>tudo o que foi dito</b> antes, e não só um nome.",
            d: ["frases", ["<mark>A loja fechou.</mark> Isso assustou Beto.", "isso = a frase toda"]],
          },
        ],
      ],
    },
    reais: {
      contudo: { jeito: "troca", dicas: ["reivindicar", "vocábulo"] },
      paraque: { jeito: "fim", dicas: ["circunstância"] },
      afim: { jeito: "fim" },
      embora: { jeito: "contra", dicas: ["conector", "autodeclaradas", "flexão"] },
      masno: { jeito: "troca", dicas: ["incorreção gramatical", "coerência"] },
      naoobst: { jeito: "troca", dicas: ["coerência"] },
    },
    porques: {
      embora: "“Embora” traz um obstáculo que não impediu: é <b>concessão</b>. Condição seria com “se”.",
      masno: "Os dois são do grupo do <b>contraste</b>. A ideia fica igual.",
      naoobst: "“Não obstante” também é do grupo do <b>contraste</b>: mesmo sentido de “no entanto”.",
    },
  },

  {
    id: "verbos",
    capa: [["hospital", "remedio"], "aluna1", "caio"],
    nome: "Quando aconteceu",
    depois: "palavras",
    chaves: ["Português|Tempos e modos verbais"],
    revisao: ["pode", "sera", "significar"],
    fontes: [
      [
        "Nomenclatura Gramatical Brasileira: tempos e modos do verbo",
        "https://www.portaldalinguaportuguesa.org/?action=ngbras",
      ],
    ],
    nota: "Os nomes dos tempos e modos vêm da norma oficial. Os exemplos e os truques são deste treino.",
    passos: () => [
      {
        t: "Vendeu, vendia ou venderia?",
        blocos: [
          "É como o verbo mostra quando algo acontece e se é certo ou só possível.",
          "A prova troca um tempo pelo outro e pergunta se o sentido mudou.",
          "Verbo é a palavra da ação ou do estado: vender, abrir, ser.",
        ],
        bt: "Ver o passado",
      },
      {
        t: "Acabou ou continuava?",
        jeito: "passado",
        txt: "<b>Tomou</b>: terminou, é o <b>pretérito perfeito</b> (pretérito é passado). <b>Tomava</b>: durava ou se repetia, é o <b>pretérito imperfeito</b>. Até o acento muda o tempo: <b>pode</b> é agora, <b>pôde</b> é passado.",
        bt: "E antes disso?",
        d: [
          "frases",
          ["Seu Jorge <mark>tomou</mark> o remédio.", "terminou: já está tomado"],
          ["Seu Jorge <mark>tomava</mark> o remédio.", "durava ou se repetia"],
        ],
      },
      {
        t: "O passado do passado",
        jeito: "antes",
        txt: "<b>Anotara</b> é o mesmo que <b>tinha anotado</b>. Aconteceu antes de outra coisa que também já passou. É o <b>pretérito mais-que-perfeito</b>.",
        bt: "Agora eu tento",
        d: ["frases", ["Bia já <mark>anotara</mark> a febre quando ele saiu.", "anotara = tinha anotado"]],
      },
      {
        t: "O que aconteceu primeiro?",
        jeito: "antes",
        txt: "É o que Bia escreveu no caderno do setor. Compare os dois verbos marcados.",
        op: ["O médico chegou", "Seu Jorge saiu"],
        ok: 1,
        d: ["frases", ["Quando o médico <mark>chegou</mark>, seu Jorge já <mark>saíra</mark>."]],
        sim: "“Saíra” é “tinha saído”. Quando o médico chegou, seu Jorge <b>já não estava</b>.",
        nao: "Troque “saíra” por “<b>tinha saído</b>”. Seu Jorge saiu antes, e o médico não o encontrou.",
      },
      {
        t: "Vai acontecer ou aconteceria?",
        jeito: "futuro",
        txt: "<b>Fará</b> é <b>futuro do presente</b>. <b>Faria</b> é <b>futuro do pretérito</b>: depende de algo ou é incerto. Numa pergunta, “será” pode ser só <b>dúvida</b>.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["O médico <mark>fará</mark> o exame.", "vai acontecer"],
          ["O médico <mark>faria</mark>, se desse tempo.", "depende de algo"],
          ["Bateram. <mark>Será</mark> o médico?", "dúvida sobre agora"],
        ],
      },
      {
        t: "“Será” fala do futuro aqui?",
        jeito: "futuro",
        txt: "É o que seu Jorge pergunta ao sentir o cheiro que chega ao quarto.",
        op: ["Sim", "Não, é uma dúvida"],
        ok: 1,
        d: ["frases", ["Que cheiro bom! <mark>Será</mark> o almoço?"]],
        sim: "O cheiro é de <b>agora</b>. Ele só não tem certeza do que é.",
        nao: "O cheiro já está no ar. “Será” quer dizer “<b>deve ser?</b>”: é dúvida, e não futuro.",
      },
      {
        t: "Certeza, hipótese ou ordem",
        jeito: "modos",
        txt: "<b>Modo</b> é o jeito do verbo: o <b>indicativo</b> afirma, o <b>subjuntivo</b> imagina e o <b>imperativo</b> manda.<br><b>Pulo do gato:</b> “toma<b>ria</b>” parece suposição, mas é <b>indicativo</b>. A prova troca.",
        bt: "E o subjuntivo?",
        d: [
          "frases",
          ["Seu Jorge <mark>toma</mark> o remédio.", "indicativo: certeza"],
          ["Talvez ele <mark>tome</mark> sozinho.", "subjuntivo: hipótese"],
          ["<mark>Tome</mark> o remédio!", "imperativo: ordem ou pedido"],
        ],
      },
      {
        t: "O “se” chama o subjuntivo",
        jeito: "subj",
        txt: "<b>Dormisse</b>: imaginado. <b>Dormir</b>: ainda pode acontecer, é o <b>futuro do subjuntivo</b>. Na dúvida, troque por fazer: “se ele <b>fizer</b>”. Falando de um só, “ele”, é a <b>3ª pessoa do singular</b>.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["Se ele <mark>dormisse</mark>, melhoraria.", "só imagina: imperfeito"],
          ["Se ele <mark>dormir</mark>, melhora.", "ainda pode: futuro"],
          ["Espero que ele <mark>durma</mark>.", "deseja: presente"],
        ],
      },
      {
        t: "Em que modo está “dormisse”?",
        jeito: "subj",
        txt: "É o recado de Bia ao médico. Veja se a frase mostra certeza ou só uma ideia.",
        op: ["Indicativo", "Subjuntivo"],
        ok: 1,
        d: ["frases", ["Se seu Jorge <mark>dormisse</mark> mais, melhoraria."]],
        sim: "Ele não dorme mais que isso: é só <b>imaginado</b>. O “se” e o “-sse” entregam o subjuntivo.",
        nao: "O indicativo mostra certeza: “seu Jorge <b>dorme</b> pouco”. Aqui é só <b>imaginado</b>: subjuntivo.",
      },
      {
        real: "lavrava",
        arte: liga(["lavrou", LI, "terminou", VE], ["lavrava", AM, "durava", VE]),
        por: "“Lavrava” termina em <b>-ava</b>: é o imperfeito. A doença <b>estava se espalhando</b>, não tinha terminado.",
      },
      {
        real: "seria",
        arte: liga(["seria", LI, "indicativo", VE], ["fosse", AM, "subjuntivo", VE]),
        por: "“Seria” é futuro do pretérito, do <b>indicativo</b>. No subjuntivo seria “fosse”.",
      },
      {
        real: "antesdo",
        arte: liga(["aprendera", LI, "veio antes", VE], ["explicou", AM, "veio depois", VE]),
        por: "“Aprendera” é “<b>tinha aprendido</b>”: o passado antes do outro passado.",
      },
    ],
    jeitos: {
      passado: [
        [
          {
            t: "É como foto e filme",
            txt: "<b>Vendeu</b> é uma foto: clicou, acabou. <b>Vendia</b> é um filme: a cena está <b>acontecendo</b>.",
            d: [
              "compara",
              ["=vendeu", "foto", "um fato que terminou", "perfeito"],
              ["=vendia", "filme", "a ação durava", "imperfeito"],
            ],
          },
        ],
        [
          {
            t: "Ponha “ontem”",
            txt: "Combinou com um dia só e terminou? É <b>perfeito</b>.",
            bt: "E o outro?",
            d: ["frases", ["Ontem, Ana <mark>vendeu</mark> dez pães.", "terminou"]],
          },
          {
            t: "Ponha “todo dia”",
            txt: "Combinou com algo que se repetia? É <b>imperfeito</b>. Costuma terminar em <b>-ava</b> ou <b>-ia</b>.",
            bt: "E o acento?",
            d: [
              "frases",
              ["Todo dia, Ana <mark>vendia</mark> dez pães.", "repetia"],
              ["Todo dia, ela <mark>assava</mark> cedo.", "repetia"],
            ],
          },
          {
            t: "Um chapéu muda o tempo",
            txt: "<b>Pode</b> é hoje. <b>Pôde</b>, com acento, é passado. Tirou o acento, mudou o tempo.",
            d: [
              "frases",
              ["Ana <mark>pode</mark> sair.", "agora"],
              ["Ana <mark>pôde</mark> sair.", "ontem, e acabou"],
            ],
          },
        ],
      ],
      antes: [
        [
          {
            t: "É como contar uma novela",
            txt: "Você conta o capítulo de <b>ontem</b> e precisa explicar algo do de <b>anteontem</b>. Para esse, usa “<b>tinha saído</b>”.",
            d: [
              "caminho",
              [
                ["=saíra", "anteontem"],
                ["=chegou", "ontem"],
                ["=hoje", "você conta"],
              ],
            ],
          },
        ],
        [
          {
            t: "Ache os dois passados",
            txt: "Há duas ações, e as duas já passaram.",
            bt: "Qual veio antes?",
            d: ["frases", ["Beto <mark>chegou</mark>. Ana já <mark>saíra</mark>.", "as duas já passaram"]],
          },
          {
            t: "Troque por “tinha”",
            txt: "A que aceita <b>tinha saído</b> veio antes. É o mais-que-perfeito.",
            bt: "Como reconheço?",
            d: ["frases", ["Ana já <mark>saíra</mark>."], ["Ana já <mark>tinha saído</mark>.", "mesma coisa"]],
          },
          {
            t: "Olhe a terminação",
            txt: "<b>-ra</b> sem acento no fim é passado do passado. <b>-rá</b>, com acento, é futuro.",
            d: [
              "frases",
              ["Ela <mark>vendera</mark> tudo.", "tinha vendido"],
              ["Ela <mark>venderá</mark> tudo.", "vai vender"],
            ],
          },
        ],
      ],
      futuro: [
        [
          {
            t: "É como falar de sábado",
            txt: "“<b>Irei</b> à festa” é promessa. “<b>Iria</b>, se tivesse folga” é um talvez.",
            d: [
              "compara",
              ["=irei", "promessa", "vai acontecer", "do presente"],
              ["=iria", "talvez", "falta alguma coisa", "do pretérito"],
            ],
          },
        ],
        [
          {
            t: "Termina em -rá?",
            txt: "É o que se espera que aconteça: <b>futuro do presente</b>.",
            bt: "E em -ria?",
            d: ["frases", ["Amanhã, Ana <mark>venderá</mark> mais.", "espera-se que aconteça"]],
          },
          {
            t: "Termina em -ria?",
            txt: "Depende de algo ou é incerto: <b>futuro do pretérito</b>.",
            bt: "E a pegadinha?",
            d: ["frases", ["Ana <mark>venderia</mark> mais, se abrisse cedo.", "depende de abrir cedo"]],
          },
          {
            t: "É uma pergunta?",
            txt: "Troque por “<b>deve ser</b>”. Se couber, é dúvida sobre agora, e não futuro.",
            d: [
              "frases",
              ["<mark>Será</mark> o Beto na porta?"],
              ["<mark>Deve ser</mark> o Beto na porta?", "coube: é dúvida"],
            ],
          },
        ],
      ],
      modos: [
        [
          {
            t: "É como três pessoas falando",
            txt: "Uma <b>afirma</b>, outra <b>imagina</b> e outra <b>manda</b>.",
            d: [
              "lista",
              ["ana", "Eu vendo pão", "indicativo: afirma"],
              ["caio", "Tomara que eu venda", "subjuntivo: imagina"],
              ["beto", "Venda logo!", "imperativo: manda"],
            ],
          },
        ],
        [
          {
            t: "É um fato?",
            txt: "Aconteceu, acontece ou vai acontecer: <b>indicativo</b>.",
            bt: "E se for só ideia?",
            d: ["frases", ["Ana <mark>vende</mark>, <mark>vendeu</mark>, <mark>venderá</mark>.", "fatos"]],
          },
          {
            t: "É só uma ideia?",
            txt: "Desejo, dúvida ou suposição: <b>subjuntivo</b>. Costuma vir com <b>que</b>, <b>se</b> ou <b>quando</b>.",
            bt: "E a pegadinha?",
            d: ["frases", ["Espero <mark>que venda</mark>.", "desejo"], ["<mark>Se vendesse</mark>...", "suposição"]],
          },
          {
            t: "Venderia fica no indicativo",
            txt: "Mesmo falando de algo incerto. O subjuntivo é o que vem <b>com o “se”</b>.",
            d: ["frases", ["Se <mark>fosse</mark> barato,", "subjuntivo"], ["<mark>seria</mark> bom.", "indicativo"]],
          },
        ],
      ],
      subj: [
        [
          {
            t: "É como planos de loteria",
            txt: "“Se eu <b>ganhasse</b>...” é sonho. “Se eu <b>ganhar</b>...” é de quem <b>já comprou</b> o bilhete.",
            d: [
              "compara",
              ["=ganhasse", "só sonha", "não espera de verdade", "imperfeito"],
              ["=ganhar", "tem o bilhete", "ainda pode acontecer", "futuro"],
            ],
          },
        ],
        [
          {
            t: "Termina em -sse?",
            txt: "É imaginado: <b>imperfeito do subjuntivo</b>.",
            bt: "E o futuro?",
            d: ["frases", ["Se eu <mark>vendesse</mark>...", "imagine só"]],
          },
          {
            t: "Veio depois de “se” ou “quando”?",
            txt: "Pode ser o <b>futuro do subjuntivo</b>, mesmo parecendo o nome do verbo.",
            bt: "Como ter certeza?",
            d: ["frases", ["Quando eu <mark>vender</mark>, aviso.", "ainda vai acontecer"]],
          },
          {
            t: "Troque por fazer",
            txt: "Se virar <b>fizer</b>, é futuro do subjuntivo. Se ficar <b>fazer</b>, é o infinitivo, o nome do verbo.",
            d: [
              "frases",
              ["Se eu <mark>fizer</mark>, aviso.", "futuro do subjuntivo"],
              ["Quero <mark>fazer</mark> pão.", "infinitivo"],
            ],
          },
        ],
      ],
    },
    reais: {
      lavrava: { jeito: "passado", dicas: ["Lavrava", "denota", "Grassava"] },
      seria: { jeito: "modos", dicas: ["flexionada", "conjectura"] },
      antesdo: { jeito: "antes", dicas: ["denotam"] },
      pode: { jeito: "passado", dicas: ["coerência"] },
      sera: { jeito: "futuro", dicas: ["projeta"] },
      significar: { jeito: "subj", dicas: ["conectivo"] },
    },
    porques: {
      pode: "“Pôde” é <b>passado</b>, e “pode” é <b>presente</b>. Tirar o acento muda o sentido.",
      sera: "É uma pergunta de quem <b>imagina</b> o que vê pela janela, em 1920. “Será” mostra <b>dúvida</b>, não futuro.",
      significar:
        "Troque por fazer: “se a expressão <b>fizer</b>”. É <b>futuro do subjuntivo</b>, chamado pelo “se”.",
    },
  },

  {
    id: "pontos",
    capa: [["=,", "=:", "=—"], "caio", "betoFeliz"],
    nome: "Vírgula e companhia",
    depois: "conectivos",
    chaves: ["Português|Pontuação"],
    revisao: ["semduvida", "sujeitos", "hojevirg"],
    fontes: [["Manual de Redação da Presidência, 3ª edição: pontuação", MANUAL]],
    passos: () => [
      {
        t: "Vírgula é para respirar?",
        blocos: [
          "São os sinais que mostram onde a frase para, muda ou explica.",
          "A prova pergunta se dá para tirar, pôr ou trocar um sinal sem errar.",
          "Sujeito é de quem se fala. Oração é um pedaço de frase com verbo.",
        ],
        bt: "Ver onde não vai",
      },
      {
        t: "Onde a vírgula é proibida",
        jeito: "nunca",
        txt: "No cartaz de Caio, a vírgula separou o <b>sujeito</b> do <b>verbo</b>. Isso não pode, nem entre o verbo e o que o completa. Respirar ali não importa.",
        bt: "E onde ela entra?",
        d: [
          "frases",
          ["<s>Os jogos de sábado, começam cedo.</s>", "cortou o sujeito do verbo"],
          ["<mark>Os jogos de sábado</mark> <mark>começam</mark> cedo.", "certo"],
        ],
      },
      {
        t: "O que entra no meio vai cercado",
        jeito: "cerca",
        txt: "Se algo <b>interrompe</b> a frase, <b>duas</b> vírgulas isolam o pedaço. Se for curtinho, como <b>hoje</b>, elas só dão destaque (<b>ênfase</b>), e dá para tirar as duas. Nunca só uma.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["Caio<mark>,</mark> embora cansado<mark>,</mark> refez.", "duas: é um pedaço no meio"],
          ["O juiz é<mark>,</mark> sem dúvida<mark>,</mark> justo.", "curtinho: pode tirar as duas"],
        ],
      },
      {
        t: "Posso tirar só a primeira?",
        jeito: "cerca",
        txt: "Caio quer apagar só a primeira vírgula do aviso. Veja o pedaço que interrompe a frase.",
        op: ["Pode", "Não pode"],
        ok: 1,
        d: ["frases", ["O juiz disse que<mark>,</mark> se chover<mark>,</mark> não vem."]],
        sim: "“Se chover” está no meio. A cerca precisa dos <b>dois lados</b>.",
        nao: "Sem a primeira, a cerca fica aberta de um lado. São <b>duas vírgulas ou nenhuma</b>.",
      },
      {
        t: "Dois-pontos, travessão, parênteses",
        jeito: "sinais",
        txt: "Os <b>dois-pontos</b> anunciam. Os <b>travessões</b> e os <b>parênteses</b> cercam uma explicação, o <b>aposto</b>. No fim da frase, um travessão pode fazer o papel dos dois-pontos.",
        bt: "E antes do “e”?",
        d: [
          "frases",
          ["Falta uma coisa<mark>:</mark> a bola.", "anuncia"],
          ["Os três<mark> — </mark>Ana, Beto e Caio<mark> — </mark>vieram.", "cerca: ou parênteses"],
        ],
      },
      {
        t: "Vírgula antes do “e”",
        jeito: "ee",
        txt: "Pode, quando as duas partes têm <b>sujeitos diferentes</b>. Com o mesmo sujeito, em geral não se usa.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["<mark>O juiz</mark> apitou, e <mark>o time</mark> saiu.", "dois sujeitos: pode"],
          ["<mark>O juiz</mark> apitou e saiu.", "um sujeito só"],
        ],
      },
      {
        t: "Por que há vírgula aqui?",
        jeito: "ee",
        txt: "É o aviso de Caio às famílias na final. Procure quem faz cada ação.",
        op: ["São dois sujeitos", "É só uma pausa"],
        ok: 0,
        d: ["frases", ["O apito quebrou, e o jogo atrasou."]],
        sim: "<b>O apito</b> quebrou, e <b>o jogo</b> atrasou. Cada verbo tem o seu sujeito.",
        nao: "Pausa não é regra. O que quebrou? O apito. O que atrasou? O jogo. São <b>dois sujeitos</b>.",
      },
      {
        real: "doispontos",
        arte: liga(["anuncia no fim", LI, "dois-pontos", VE], ["também serve", AM, "um travessão", VE]),
        por: "O que vem depois <b>explica</b> qual é o pressuposto. Para isso servem dois-pontos ou travessão.",
      },
      {
        real: "travessoes",
        arte: liga(["cerca o aposto", LI, "travessões", VE], ["cerca o aposto", AM, "parênteses", VE]),
        por: "O pedaço explica quem são essas populações. É um <b>aposto</b>, e os dois sinais servem para cercá-lo.",
      },
      {
        real: "quevirgula",
        arte: liga(["pedaço no meio", LI, "duas vírgulas", VE]),
        por: "“Embora... necessárias” interrompe a frase. A vírgula depois do “que” <b>abre a cerca</b>: é obrigatória.",
      },
    ],
    jeitos: {
      nunca: [
        [
          {
            t: "É como a mão e o braço",
            txt: "O sujeito está <b>preso</b> ao verbo. A vírgula é uma tesoura: ali ela machuca a frase.",
            d: [
              "compara",
              ["=os pães", "o sujeito", "de quem se fala", "o braço"],
              ["=acabaram", "o verbo", "o que houve", "a mão"],
            ],
          },
        ],
        [
          {
            t: "Ache o verbo",
            txt: "Qual é a palavra da ação? <b>Acabaram</b>.",
            bt: "E depois?",
            d: ["frases", ["Os pães da Ana <mark>acabaram</mark>."]],
          },
          {
            t: "Pergunte quem",
            txt: "O que acabou? <b>Os pães da Ana</b>. Entre essa resposta e o verbo não entra vírgula sozinha.",
            d: ["frases", ["<mark>Os pães da Ana</mark> acabaram.", "tudo isto é o sujeito"]],
          },
        ],
      ],
      cerca: [
        [
          {
            t: "É como a cerca do cachorro",
            txt: "Cerca de um lado só não segura nada. Ou você põe os <b>dois lados</b>, ou tira tudo.",
            d: [
              "compara",
              ["=, ... ,+ok", "dois lados", "o pedaço fica preso", "certo"],
              ["=, ...+x", "um lado só", "a frase quebra", "errado"],
            ],
          },
        ],
        [
          {
            t: "Tire o pedaço",
            txt: "Se a frase ainda funciona sem ele, ele <b>estava no meio</b>.",
            bt: "E então?",
            d: ["frases", ["Beto disse que <s>, se chover,</s> não vem.", "ainda funciona"]],
          },
          {
            t: "Cerque dos dois lados",
            txt: "Ponha vírgula <b>antes e depois</b>.",
            bt: "É sempre obrigatório?",
            d: ["frases", ["Beto disse que<mark>,</mark> se chover<mark>,</mark> não vem."]],
          },
          {
            t: "É curtinho?",
            txt: "<b>Hoje, sem dúvida, talvez</b>: as vírgulas dão destaque. Dá para tirar as <b>duas</b>.",
            d: [
              "frases",
              ["Ana é<mark>, hoje,</mark> famosa.", "com destaque"],
              ["Ana é hoje famosa.", "sem destaque"],
            ],
          },
        ],
      ],
      sinais: [
        [
          {
            t: "É como apresentar alguém",
            txt: "Os dois-pontos dizem “<b>olha quem vem aí</b>”. Os travessões são um <b>cochicho</b> no meio da conversa.",
            d: [
              "compara",
              ["=:", "dois-pontos", "anunciam o que vem", "olha aí"],
              ["=—  —", "travessões", "explicam no meio", "um cochicho"],
            ],
          },
        ],
        [
          {
            t: "Está no fim?",
            txt: "A explicação fecha a frase. Use <b>dois-pontos</b> ou <b>um</b> travessão.",
            bt: "E no meio?",
            d: [
              "frases",
              ["Falta uma coisa<mark>:</mark> farinha."],
              ["Falta uma coisa<mark> — </mark>farinha.", "também certo"],
            ],
          },
          {
            t: "Está no meio?",
            txt: "Use <b>dois</b> travessões, parênteses ou vírgulas.",
            d: [
              "frases",
              ["Beto<mark> (</mark>o padeiro<mark>) </mark>saiu."],
              ["Beto<mark> — </mark>o padeiro<mark> — </mark>saiu.", "mesma ideia"],
            ],
          },
        ],
      ],
      ee: [
        [
          {
            t: "É como duas pessoas falando",
            txt: "Quando muda <b>quem faz</b>, a vírgula avisa que outra pessoa entrou em cena.",
            d: [
              "caminho",
              [
                ["ana", "Ana assou"],
                ["betoFeliz", "e Beto vendeu"],
              ],
              "mudou quem faz",
            ],
          },
        ],
        [
          {
            t: "Quem faz o primeiro verbo?",
            txt: "Quem assou? <b>Ana</b>.",
            bt: "E o segundo?",
            d: ["frases", ["<mark>Ana assou</mark>, e Beto vendeu."]],
          },
          {
            t: "É a mesma pessoa?",
            txt: "Quem vendeu? <b>Beto</b>. Mudou: a vírgula pode entrar.",
            d: ["frases", ["Ana assou<mark>,</mark> e <mark>Beto vendeu</mark>."]],
          },
        ],
      ],
    },
    reais: {
      doispontos: { jeito: "sinais", dicas: ["pressuposto"] },
      travessoes: { jeito: "sinais" },
      quevirgula: { jeito: "cerca", dicas: ["facultativa", "vocábulo"] },
      semduvida: { jeito: "cerca", dicas: ["suprimissem"] },
      sujeitos: { jeito: "ee" },
      hojevirg: { jeito: "cerca", dicas: ["circunstância"] },
    },
    porques: {
      semduvida: "É um pedaço curto no meio. Tirando as <b>duas</b> vírgulas, a frase continua certa.",
      sujeitos: "Primeiro sujeito: o problema. Segundo: a biopirataria. São <b>diferentes</b>, então a vírgula cabe.",
      hojevirg: "“Hoje” poderia ficar sem vírgulas. Cercado, ele ganha <b>destaque</b>.",
    },
  },

  {
    id: "concorda",
    capa: [["doc"], "caio", "aluna2"],
    nome: "Quem manda no verbo",
    depois: "palavras",
    chaves: ["Português|Concordância verbal e nominal"],
    revisao: ["inumeros", "utilizadas", "tentativas"],
    fontes: [["Manual de Redação da Presidência, 3ª edição: concordância", MANUAL]],
    passos: () => [
      {
        t: "O pão acabou ou acabaram?",
        blocos: [
          "É a <b>concordância</b>: combinar singular com singular, plural com plural.",
          "A prova esconde quem manda no verbo e aponta a palavra errada.",
          "Sujeito é de quem se fala. O verbo combina com ele.",
        ],
        bt: "Achar quem manda",
      },
      {
        t: "O verbo obedece ao sujeito",
        jeito: "nucleo",
        txt: "O que chegou? <b>A caixa</b>. Essa palavra principal, o <b>núcleo</b>, manda no verbo: “a caixa de papéis <b>chegou</b>”. Manda também na qualidade: “as fotos são <b>usadas</b>”, feminino e plural.",
        bt: "E se vier depois?",
        d: [
          "frases",
          ["<mark>A caixa</mark> de papéis <mark>chegou</mark>.", "o que chegou? a caixa"],
          ["<mark>As fotos</mark> da entrega <mark>são usadas</mark>.", "o que é usado? as fotos"],
        ],
      },
      {
        t: "O sujeito pode vir depois",
        jeito: "depois",
        txt: "Ponha a frase na ordem comum e o sujeito aparece. A palavra que vem <b>antes</b> do verbo pode ser só uma qualidade. E <b>têm</b>, com acento, é o plural de <b>tem</b>.",
        bt: "Agora eu tento",
        d: [
          "muda",
          ["=Raros são", "Raros são os atrasos", "raros é só qualidade"],
          ["=Os atrasos", "Os atrasos são raros", "este é o sujeito"],
        ],
      },
      {
        t: "Quem manda em “chegaram”?",
        jeito: "nucleo",
        txt: "É a frase de Caio no relatório para a chefe. Pergunte o que chegou.",
        op: ["Reclamações", "Clientes"],
        ok: 0,
        d: ["frases", ["Desses clientes, muitas reclamações <mark>chegaram</mark>."]],
        sim: "O que chegou? <b>Muitas reclamações</b>. “Desses clientes” só diz de quem.",
        nao: "“Desses clientes” começa com <b>de</b>: não é o sujeito. O que chegou foram <b>as reclamações</b>.",
      },
      {
        t: "Três verbos que não vão para o plural",
        jeito: "fixos",
        txt: "<b>Haver</b>, quando quer dizer existir. <b>Fazer</b>, quando conta tempo. E o verbo cujo sujeito é uma <b>ação</b>: <b>cabe destacar</b>.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["<mark>Houve</mark> dois pedidos.", "existiram: fica no singular"],
          ["<mark>Faz</mark> dez anos.", "tempo: singular"],
          ["<mark>Cabe</mark> lembrar as regras.", "o que cabe? lembrar"],
        ],
      },
      {
        t: "Qual está certo?",
        jeito: "fixos",
        txt: "Caio vai contar que a loja atendeu três festas no mês. É “haver” com o sentido de existir.",
        op: ["Houveram três festas", "Houve três festas"],
        ok: 1,
        d: [
          "caminho",
          [
            ["=houve", "haver"],
            ["bolo", "três festas"],
          ],
        ],
        sim: "Com o sentido de existir, <b>haver</b> não tem sujeito. Fica no singular.",
        nao: "“Três festas” não é o sujeito. <b>Haver</b>, com o sentido de existir, fica sempre no <b>singular</b>.",
      },
      {
        t: "Porcentagem: os dois valem",
        jeito: "parte",
        txt: "Em <b>68% da clientela</b>, o verbo pode combinar com o número (<b>voltaram</b>) ou com a clientela (<b>voltou</b>). Com <b>a maioria das pessoas</b> é parecido.",
        bt: "Ver as questões",
        d: [
          "frases",
          ["<mark>68%</mark> da clientela <mark>voltaram</mark>.", "combina com 68"],
          ["68% <mark>da clientela</mark> <mark>voltou</mark>.", "combina com clientela"],
        ],
      },
      {
        real: "deverao",
        arte: liga(["68%", LI, "deverão", VE], ["população", AM, "deverá", VE]),
        por: "O verbo pode combinar com o <b>número</b> ou com <b>população</b>. As duas formas estão certas.",
      },
      {
        real: "houveram",
        arte: liga(["haver = existir", LI, "houve", VE], ["houveram", AM, "errado aqui", CO]),
        por: "Com o sentido de existir, é sempre <b>houve</b>: “Houve outras, sem dúvida”.",
      },
      {
        real: "cabem",
        arte: liga(["o que cabe?", LI, "destacar", VE], ["então", AM, "cabe destacar", VE]),
        por: "O sujeito é a ação de <b>destacar</b>. Uma ação só: <b>cabe</b> destacar, mesmo com várias leis.",
      },
    ],
    jeitos: {
      nucleo: [
        [
          {
            t: "É como achar o chefe",
            txt: "Numa equipe, muita gente fala, mas <b>um</b> decide. As palavras que vêm depois de “de” são só os ajudantes.",
            d: [
              "compara",
              ["=a caixa+ok", "o chefe", "decide o verbo", "núcleo"],
              ["=de pães", "o ajudante", "só explica a caixa", "não manda"],
            ],
          },
        ],
        [
          {
            t: "Ache o verbo",
            txt: "A ação é <b>chegou</b>.",
            bt: "Quem manda?",
            d: ["frases", ["A caixa de pães <mark>chegou</mark>."]],
          },
          {
            t: "Pergunte o que chegou",
            txt: "<b>A caixa de pães</b>. O sujeito é tudo isso.",
            bt: "Qual é a principal?",
            d: ["frases", ["<mark>A caixa de pães</mark> chegou."]],
          },
          {
            t: "Risque o que começa com “de”",
            txt: "Sobrou <b>a caixa</b>, no singular. O verbo fica no singular.",
            d: ["frases", ["<mark>A caixa</mark> <s>de pães</s> <mark>chegou</mark>."]],
          },
        ],
      ],
      depois: [
        [
          {
            t: "É como a fila ao contrário",
            txt: "O dono da vez pode estar <b>no fim da fila</b>. Você não olha a posição: olha a senha.",
            d: [
              "caminho",
              [
                ["=raros", "a qualidade"],
                ["=são", "o verbo"],
                ["=os pães", "o dono"],
              ],
              "o sujeito está no fim",
            ],
          },
        ],
        [
          {
            t: "Pergunte ao verbo",
            txt: "“Inúteis foram as buscas.” <b>O que</b> foi inútil?",
            bt: "E a resposta?",
            d: ["frases", ["Inúteis <mark>foram</mark> as buscas."]],
          },
          {
            t: "Arrume a ordem",
            txt: "<b>As buscas</b> foram inúteis. O sujeito é “as buscas”; “inúteis” só diz como foram.",
            d: ["frases", ["<mark>As buscas</mark> foram inúteis.", "ordem comum"]],
          },
        ],
      ],
      fixos: [
        [
          {
            t: "É como o relógio da parede",
            txt: "Tem uma hora só para todo mundo. Pode entrar <b>uma</b> pessoa ou <b>vinte</b>: ele não muda.",
            d: [
              "lista",
              ["=houve", "Haver, de existir", "um ou vinte: houve"],
              ["=faz", "Fazer, de tempo", "um ou dez anos: faz"],
              ["=cabe", "Cabe + uma ação", "uma lei ou dez: cabe citar"],
            ],
          },
        ],
        [
          {
            t: "Dá para trocar por existir?",
            txt: "“Existiram dois pedidos.” Deu certo: então <b>houve</b>, no singular.",
            bt: "E se conta tempo?",
            d: [
              "frases",
              ["<mark>Houve</mark> dois pedidos."],
              ["<mark>Existiram</mark> dois pedidos.", "este, sim, vai para o plural"],
            ],
          },
          {
            t: "Conta tempo?",
            txt: "<b>Faz</b> dois dias. Nunca “fazem dois dias”.",
            bt: "E cabe destacar?",
            d: ["frases", ["<s>Fazem dois dias.</s>", "errado"], ["<mark>Faz</mark> dois dias.", "certo"]],
          },
          {
            t: "O sujeito é uma ação?",
            txt: "O que cabe? <b>Destacar</b>. Uma ação vale por um: singular.",
            d: ["frases", ["<mark>Cabe</mark> destacar três leis.", "o que cabe? destacar"]],
          },
        ],
      ],
      parte: [
        [
          {
            t: "É como olhar a pizza",
            txt: "Você pode contar os <b>pedaços</b> ou olhar a <b>pizza</b>. Os dois jeitos falam da mesma coisa.",
            d: [
              "compara",
              ["=68%", "o número", "é plural", "deverão"],
              ["=turma", "o grupo", "é singular", "deverá"],
            ],
          },
        ],
        [
          {
            t: "Combine com o número",
            txt: "68 é mais de um: <b>vieram</b>.",
            bt: "E o outro?",
            d: ["frases", ["<mark>68%</mark> da turma <mark>vieram</mark>."]],
          },
          {
            t: "Ou com o que vem depois",
            txt: "A turma é uma: <b>veio</b>. As duas estão certas.",
            d: ["frases", ["68% da <mark>turma veio</mark>."]],
          },
        ],
      ],
    },
    reais: {
      deverao: { jeito: "parte", dicas: ["segmento", "coerência"] },
      houveram: { jeito: "fixos", dicas: ["sintático-semântica"] },
      cabem: { jeito: "fixos", dicas: ["normativos legais"] },
      inumeros: { jeito: "depois", dicas: ["flexão"] },
      utilizadas: { jeito: "nucleo", dicas: ["flexionado"] },
      tentativas: { jeito: "nucleo", dicas: ["motivada"] },
    },
    porques: {
      inumeros: "O que são inúmeros? <b>Os benefícios</b>. Ele é o sujeito, e “inúmeros” é só a qualidade.",
      utilizadas: "O que é utilizado? <b>As imagens</b>. “De pessoas famosas” só diz de quem são.",
      tentativas: "O que tem sido feito? <b>Descobertas maravilhosas</b>. “Dessas tentativas” só diz de onde vieram.",
    },
  },

  {
    id: "crase",
    capa: [["=a", "=à"], "betoFeliz"],
    nome: "Regência e crase",
    depois: "concorda",
    chaves: ["Português|Regência verbal e nominal", "Português|Crase"],
    revisao: ["era", "piche", "direita"],
    fontes: [
      ["Manual de Redação da Presidência, 3ª edição: regência", MANUAL],
      ["Acordo Ortográfico de 1990: acento grave, Base XII", ACORDO],
    ],
    nota: "Os testes para achar a crase são deste treino.",
    passos: () => [
      {
        t: "Por que “à” tem acento?",
        blocos: [
          "Regência é a palavra pedir um par: gostar <b>de</b>, ir <b>a</b>. Crase é quando dois “a” se juntam.",
          "É uma das questões mais certas da prova: o acento é obrigatório, proibido ou tanto faz?",
          "Preposição é a palavrinha que liga: a, de, em. Artigo é o que vem antes do nome: a, o.",
        ],
        bt: "Ver quem pede o quê",
      },
      {
        t: "Cada palavra pede o seu par",
        jeito: "pede",
        txt: "Quem gosta, gosta <b>de</b>: por isso a placa diz “de que”. Quem quer, quer <b>algo</b>, sem preposição. Trocou a palavra? Confira o par.",
        bt: "E quando pede “a”?",
        d: [
          "frases",
          ["O corte <mark>de que</mark> eu <mark>gosto</mark>.", "gostar pede “de”"],
          ["O corte <mark>que</mark> eu <mark>quero</mark>.", "querer não pede nada"],
        ],
      },
      {
        t: "Crase: um “a” em cima do outro",
        jeito: "soma",
        txt: "A palavra pede <b>a</b>, e o nome feminino traz o artigo definido <b>a</b>. Os dois viram <b>à</b>: o acento é o <b>sinal indicativo de crase</b>.<br><b>Pulo do gato:</b> troque por um masculino. Virou <b>ao</b>? Tem crase.",
        bt: "Agora eu tento",
        d: ["frases", ["Vá <mark>à</mark> recepção."], ["Vá <mark>ao</mark> balcão.", "virou “ao”: tem crase"]],
      },
      {
        t: "Tem crase aqui?",
        jeito: "soma",
        txt: "É a faixa de inauguração de Beto. Troque “festa” por “baile” e veja.",
        op: ["Tem", "Não tem"],
        ok: 0,
        d: ["frases", ["Venha <mark>a</mark> festa de abertura."]],
        sim: "“Venha <b>ao</b> baile.” Virou “ao”, então é “<b>à</b> festa”.",
        nao: "Faça a troca: “Venha <b>ao</b> baile”. Apareceu <b>ao</b>: são dois “a”, e tem crase.",
      },
      {
        t: "Onde ela é proibida",
        jeito: "nunca",
        txt: "Sem o artigo “a”, não há soma. Antes de <b>masculino</b>, <b>verbo</b>, <b>ela</b> e de um <b>plural</b> com o “a” sozinho, nada de acento.",
        bt: "E quando é fixa?",
        d: [
          "lista",
          ["=a pé", "Antes de masculino", "cheiro a piche, andar a pé"],
          ["=a sair", "Antes de verbo", "começou a sair"],
          ["=a ela", "Antes de ela", "entreguei a ela"],
          ["=a lojas", "“a” + plural", "fui a lojas"],
        ],
      },
      {
        t: "Expressões que já vêm com acento",
        jeito: "fixa",
        txt: "Expressões femininas de <b>lugar, tempo ou modo</b> levam crase: <b>à direita</b>, <b>às vezes</b>, <b>à noite</b>, <b>à toa</b>. É obrigatória.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=à direita", "Lugar", "vire à direita"],
          ["=às 8h", "Tempo", "abre às 8h"],
          ["=à toa", "Modo", "ficou à toa"],
        ],
      },
      {
        t: "Leva acento?",
        jeito: "nunca",
        txt: "É a última placa de Beto. Olhe a palavra que vem depois do “a”.",
        op: ["Leva", "Não leva"],
        ok: 1,
        d: ["frases", ["Começamos <mark>a</mark> atender hoje."]],
        sim: "“Atender” é <b>verbo</b>. Verbo não tem artigo: sem soma, sem crase.",
        nao: "Depois do “a” vem um <b>verbo</b>. Verbo não leva artigo, então só há um “a”.",
      },
      {
        real: "domestica",
        arte: liga(["vulneráveis a", LI, "pede “a”", VE], ["a violência", AM, "traz “a”", VE]),
        por: "“Vulnerável” <b>pede “a”</b>, e “violência” traz o artigo <b>a</b>. Teste: vulneráveis <b>ao</b> perigo.",
      },
      {
        real: "minorias",
        arte: liga(["a + plural", LI, "sem crase", CO], ["às + plural", AM, "com crase", VE]),
        por: "“Minorias” está no plural, e o “a” está sozinho: só existe a preposição. Aqui a crase é <b>proibida</b>, não facultativa.",
      },
      {
        real: "almeja",
        arte: liga(["depender", LI, "pede “de”", VE], ["almejar", AM, "não pede", CO]),
        por: "Ninguém almeja <b>de</b> algo. O certo seria “serviços <b>que</b> a sociedade almeja”. A troca <b>erra a gramática</b>.",
      },
    ],
    jeitos: {
      pede: [
        [
          {
            t: "É como a tomada",
            txt: "Cada aparelho tem o seu plugue. <b>Gostar</b> só encaixa com “de”. Trocou o aparelho, pode precisar de outra tomada.",
            d: [
              "compara",
              ["=gostar", "gostar", "encaixa com “de”", "gosto de pão"],
              ["=querer", "querer", "encaixa direto", "quero pão"],
            ],
          },
        ],
        [
          {
            t: "Faça a pergunta com o verbo",
            txt: "Quem depende, depende <b>de quê?</b> Apareceu o “de”.",
            bt: "E na troca?",
            d: ["frases", ["Eu dependo <mark>do</mark> ônibus.", "depender pede “de”"]],
          },
          {
            t: "Repita com o verbo novo",
            txt: "Quem almeja, almeja <b>o quê?</b> Não apareceu “de”: a frase precisa mudar.",
            d: ["frases", ["<s>O cargo de que almejo.</s>"], ["O cargo <mark>que</mark> almejo.", "certo"]],
          },
        ],
      ],
      soma: [
        [
          {
            t: "É como duas gotas",
            txt: "Uma gota é a <b>preposição</b>. A outra é o <b>artigo</b>. Encostaram, viraram uma só: <b>à</b>.",
            d: [
              "caminho",
              [
                ["=a", "a preposição"],
                ["=a", "o artigo"],
                ["=à+ok", "crase"],
              ],
            ],
          },
        ],
        [
          {
            t: "A palavra pede “a”?",
            txt: "Quem vai, vai <b>a</b> algum lugar. Pede.",
            bt: "E o nome?",
            d: ["frases", ["Vou <mark>a</mark> algum lugar."]],
          },
          {
            t: "O nome traz “a”?",
            txt: "Dizemos <b>a</b> padaria é boa. Traz.",
            bt: "E na dúvida?",
            d: ["frases", ["<mark>A</mark> padaria é boa."]],
          },
          {
            t: "Troque por um masculino",
            txt: "Virou <b>ao</b>? Então, no feminino, é <b>à</b>.",
            d: ["frases", ["Vou <mark>ao</mark> mercado."], ["Vou <mark>à</mark> padaria."]],
          },
        ],
      ],
      nunca: [
        [
          {
            t: "É como apertar a mão de ninguém",
            txt: "Crase precisa de <b>dois</b> “a”. Se o segundo não apareceu, não há com quem juntar.",
            d: [
              "compara",
              ["=a + a+ok", "os dois vieram", "à padaria", "com crase"],
              ["=a+x", "veio só um", "a pé, a sair, a ela", "sem crase"],
            ],
          },
        ],
        [
          {
            t: "O que vem depois?",
            txt: "Verbo, masculino ou “ela” <b>não levam</b> o artigo “a”.",
            bt: "E o plural?",
            d: ["frases", ["andar <mark>a</mark> pé"], ["começou <mark>a</mark> rir"], ["falei <mark>a</mark> ela"]],
          },
          {
            t: "O nome está no plural?",
            txt: "Se houvesse artigo, seria <b>as</b>. Com o “a” sozinho, falta o artigo.",
            d: [
              "frases",
              ["fui <mark>a</mark> lojas", "sem artigo: sem crase"],
              ["fui <mark>às</mark> lojas", "com artigo: com crase"],
            ],
          },
        ],
      ],
      fixa: [
        [
          {
            t: "É como nome composto",
            txt: "“À direita” já vem <b>pronto</b>. Você decora inteiro, com o acento.",
            d: [
              "lista",
              ["=à noite", "Quando?", "à noite, às vezes, às 8h"],
              ["=à direita", "Onde?", "à direita, à porta"],
              ["=à toa", "Como?", "à toa, às pressas"],
            ],
          },
        ],
        [
          {
            t: "É uma expressão feminina?",
            txt: "Direita, noite, toa, pressa: todas <b>femininas</b>.",
            bt: "E o que ela diz?",
            d: ["frases", ["vire <mark>à direita</mark>"]],
          },
          {
            t: "Diz onde, quando ou como?",
            txt: "Se responde, leva acento <b>sempre</b>. Não é opcional.",
            d: ["frases", ["<mark>À noite</mark>, a loja fecha.", "quando? à noite"]],
          },
        ],
      ],
    },
    reais: {
      domestica: { jeito: "soma", dicas: ["delimita"] },
      minorias: { jeito: "nunca", dicas: ["facultativo"] },
      almeja: { jeito: "pede", dicas: ["almeja"] },
      era: { jeito: "soma" },
      piche: { jeito: "nunca", dicas: ["piche"] },
      direita: { jeito: "fixa" },
    },
    porques: {
      era: "Necessárias <b>a</b> + <b>a</b> era. Teste: necessárias <b>ao</b> tempo. A crase é <b>obrigatória</b>.",
      piche: "“Piche” é <b>masculino</b>. Não há artigo “a”: crase proibida, não opcional.",
      direita: "“À direita” é expressão de <b>lugar</b>, feminina. O acento é obrigatório.",
    },
  },

  {
    id: "pronomes",
    nome: "Se tornou ou tornou-se?",
    depois: "crase",
    chaves: ["Português|Colocação dos pronomes átonos", "Português|Ortografia oficial"],
    revisao: ["trescausas", "bemestar", "esqueca"],
    fontes: [["Acordo Ortográfico de 1990: acentos e hífen", ACORDO]],
    nota: "A colocação do pronome segue a norma-padrão ensinada nas gramáticas. Os testes são deste treino.",
    passos: () => [
      {
        t: "Me diga ou diga-me?",
        blocos: [
          "É o lugar do <b>me, se, lhe, o</b> na frase, mais as regras de acento e de hífen.",
          "A prova pergunta se o pronome pode mudar de lugar e se três palavras têm acento pelo mesmo motivo.",
          "Pronome fica no lugar do nome. Sílaba é cada pedacinho da palavra: pa-da-ria.",
        ],
        bt: "Ver os três lugares",
      },
      {
        t: "Antes, no meio ou depois",
        jeito: "lugares",
        txt: "<b>Me, se, lhe, o</b> são <b>pronomes átonos</b>, fracos. Antes do verbo é <b>próclise</b>. Depois é <b>ênclise</b>. No meio é <b>mesóclise</b>, só com verbo no futuro.",
        bt: "Quem escolhe?",
        d: [
          "frases",
          ["não <mark>se</mark> tornou", "antes: próclise"],
          ["tornou<mark>-se</mark>", "depois: ênclise"],
          ["tornar<mark>-se</mark>-á", "no meio: mesóclise"],
        ],
      },
      {
        t: "Palavras que são ímã",
        jeito: "ima",
        txt: "<b>Não, nunca, já, que, quem, quando</b> puxam o pronome para antes do verbo. Sem ímã, depois do sujeito, vale <b>antes ou depois</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=não se foi+ok", "com ímã", "só antes do verbo", "obrigatório"],
          ["=ele se foi", "sem ímã", "ele se foi, ele foi-se", "tanto faz"],
        ],
      },
      {
        t: "O “se” pode ir para depois?",
        jeito: "ima",
        txt: "É a frase da carta que Ana escreveu sobre Caio. Procure um ímã antes do verbo.",
        op: ["Pode", "Não pode"],
        ok: 1,
        d: ["frases", ["Caio nunca <mark>se</mark> atrasa."]],
        sim: "“<b>Nunca</b>” é ímã. O “se” fica preso antes do verbo.",
        nao: "“<b>Nunca</b>” puxa o pronome. “Nunca atrasa-se” está errado.",
      },
      {
        t: "Por que essa palavra tem acento?",
        jeito: "acento",
        txt: "Conte as sílabas de trás para a frente. <b>Antepenúltima</b> forte: sempre leva acento. <b>Penúltima</b>: leva se termina em som duplo, como <b>-ia, -io</b>. E <b>i</b> ou <b>u</b> forte, sozinho após vogal: sa-<b>ú</b>-de.",
        bt: "E o hífen?",
        d: [
          "lista",
          ["=mé-di-co", "Antepenúltima forte", "sempre: médico, lâmpada"],
          ["=his-tó-ria", "Termina em som duplo", "história, área, prévio"],
          ["=sa-í-da", "i ou u sozinhos", "saída, conteúdo"],
          ["=i-nú-teis", "Termina em -eis", "inúteis, possíveis"],
        ],
      },
      {
        t: "Têm acento pelo mesmo motivo?",
        jeito: "acento",
        txt: "São duas palavras do formulário de Caio. Separe as sílabas e veja o acento.",
        op: ["Mesmo motivo", "Motivos diferentes"],
        ok: 1,
        d: ["compara", ["=água", "á-gua", "", ""], ["=saúde", "sa-ú-de", "", ""]],
        sim: "Água termina em <b>som duplo</b>. Em saúde, o <b>u fica sozinho</b> na sílaba.",
        nao: "Separe: á-<b>gua</b>, som duplo no fim. Sa-<b>ú</b>-de, u sozinho. São regras diferentes.",
      },
      {
        t: "Com hífen ou sem?",
        jeito: "hifen",
        txt: "<b>Bem</b> costuma ir com hífen: <b>bem-estar</b>, bem-humorado. <b>Dia a dia</b> e <b>fim de semana</b> não levam mais.",
        bt: "Ver as questões",
        d: [
          "compara",
          ["=bem-estar+ok", "com hífen", "bem-vindo, bem-estar", "certo"],
          ["=dia a dia+ok", "sem hífen", "dia a dia, pé de moleque", "certo"],
        ],
      },
      {
        real: "jaselas",
        arte: liga(["já", LI, "é ímã", VE], ["ímã", AM, "próclise", VE]),
        por: "“<b>Já</b>” é um ímã. Ele puxa o “se” para antes do verbo.",
      },
      {
        real: "tornouse",
        arte: liga(["sem ímã", LI, "tanto faz", VE]),
        por: "Antes do verbo há só o sujeito, sem ímã. “<b>Se tornou</b>” e “<b>tornou-se</b>” estão certos.",
      },
      {
        real: "previo",
        arte: liga(["-ia, -ea, -io", LI, "som duplo", VE]),
        por: "Inteligênc<b>ia</b>, ár<b>ea</b>, prév<b>io</b>: as três terminam em <b>som duplo</b>.",
      },
    ],
    jeitos: {
      lugares: [
        [
          {
            t: "É como sentar no banco",
            txt: "O verbo é o banco. O pronome pode sentar <b>na frente</b>, <b>no fundo</b> ou <b>no meio</b>.",
            d: [
              "lista",
              ["=se foi", "Na frente", "próclise: vem primeiro"],
              ["=foi-se", "No fundo", "ênclise: vem depois"],
              ["=ir-se-á", "No meio", "mesóclise: só no futuro"],
            ],
          },
        ],
        [
          {
            t: "Ache o verbo",
            txt: "Em “não se tornou”, é <b>tornou</b>.",
            bt: "Onde está o “se”?",
            d: ["frases", ["não se <mark>tornou</mark>"]],
          },
          {
            t: "Olhe de que lado ele está",
            txt: "Antes: <b>pró</b>clise, como pró-logo, que vem antes. Depois: <b>ên</b>clise.",
            d: [
              "frases",
              ["não <mark>se</mark> tornou", "antes: próclise"],
              ["tornou<mark>-se</mark>", "depois: ênclise"],
            ],
          },
        ],
      ],
      ima: [
        [
          {
            t: "É como o ímã da geladeira",
            txt: "O pronome é de metal. Se há um ímã na frente do verbo, ele <b>gruda ali</b>.",
            d: [
              "caminho",
              [
                ["=não", "o ímã"],
                ["=se", "gruda"],
                ["=foi", "o verbo"],
              ],
              "não se foi",
            ],
          },
        ],
        [
          {
            t: "Há palavra de negação?",
            txt: "<b>Não, nunca, ninguém, nada</b>: ímãs fortes.",
            bt: "E outras?",
            d: ["frases", ["<mark>Ninguém</mark> <mark>se</mark> mexeu."]],
          },
          {
            t: "Há “já”, “que”, “quando”?",
            txt: "Palavras de tempo e as que ligam orações também puxam.",
            bt: "E se não houver?",
            d: [
              "frases",
              ["O homem <mark>que</mark> <mark>se</mark> foi."],
              ["Ela <mark>já</mark> <mark>se</mark> foi."],
            ],
          },
          {
            t: "Só o sujeito antes?",
            txt: "Sem ímã, <b>os dois lugares</b> servem. Só não comece a frase com o pronome.",
            d: ["frases", ["Ana <mark>se</mark> sentou."], ["Ana sentou<mark>-se</mark>.", "as duas certas"]],
          },
        ],
      ],
      acento: [
        [
          {
            t: "É como contar degraus",
            txt: "Comece do <b>fim</b> da palavra e suba até a sílaba forte. Três degraus: acento <b>sempre</b>.",
            d: [
              "caminho",
              [
                ["=mé", "3º degrau"],
                ["=di", "2º degrau"],
                ["=co", "1º degrau"],
              ],
              "médico: forte no 3º",
            ],
          },
        ],
        [
          {
            t: "Fale devagar e separe",
            txt: "Área: <b>á</b>-rea. A forte é a penúltima.",
            bt: "E o fim?",
            d: ["frases", ["<mark>á</mark>-rea", "forte na penúltima"]],
          },
          {
            t: "Olhe como termina",
            txt: "Termina em <b>-ea</b>, dois sons juntos: por isso leva acento. Igual a prév<b>io</b> e ciênc<b>ia</b>.",
            bt: "E conteúdo?",
            d: ["frases", ["á-<mark>rea</mark>, pré-<mark>vio</mark>, ci-ên-<mark>cia</mark>", "o mesmo motivo"]],
          },
          {
            t: "O i ou o u ficou sozinho?",
            txt: "Con-te-<b>ú</b>-do, sa-<b>í</b>-da. É outro motivo: ele não juntou com a vogal de antes.",
            d: ["frases", ["con-te-<mark>ú</mark>-do, ca-<mark>í</mark>-ram", "u e i sozinhos"]],
          },
        ],
      ],
      hifen: [
        [
          {
            t: "É como casal de mãos dadas",
            txt: "<b>Bem</b> e <b>estar</b> viraram um nome só e dão as mãos. Em <b>dia a dia</b>, a palavrinha do meio já liga.",
            d: [
              "compara",
              ["=bem-estar", "de mãos dadas", "duas palavras", "com hífen"],
              ["=dia a dia", "alguém no meio", "o “a” já liga", "sem hífen"],
            ],
          },
        ],
        [
          {
            t: "Começa com “bem”?",
            txt: "Bem-estar, bem-vindo, bem-humorado: em geral, <b>hífen</b>.",
            bt: "E as de três palavras?",
            d: ["frases", ["<mark>bem-estar</mark>", "certo"], ["<s>bem estar</s>", "errado como nome"]],
          },
          {
            t: "Tem palavrinha no meio?",
            txt: "Dia <b>a</b> dia, fim <b>de</b> semana: desde o Acordo, <b>sem</b> hífen. Há poucas exceções, como cor-de-rosa.",
            d: ["frases", ["<mark>dia a dia</mark>", "certo"], ["<s>dia-a-dia</s>", "grafia antiga"]],
          },
        ],
      ],
    },
    reais: {
      jaselas: { jeito: "ima", dicas: ["defrontam"] },
      tornouse: { jeito: "ima", dicas: ["proclítica", "enclítica"] },
      previo: { jeito: "acento" },
      trescausas: { jeito: "acento" },
      bemestar: { jeito: "hifen", dicas: ["substantivo"] },
      esqueca: { jeito: "ima", dicas: ["facultativa"] },
    },
    porques: {
      trescausas:
        "<b>Có</b>lera: antepenúltima forte. Cemité<b>rio</b>: som duplo. Inú<b>teis</b>: termina em -eis. São motivos diferentes.",
      bemestar: "Ser substantivo não tira o hífen. O certo é <b>bem-estar</b>.",
      esqueca: "“<b>Não</b>” é ímã: o “se” fica antes do verbo, e é <b>obrigatório</b>.",
    },
  },

  {
    id: "leitura",
    capa: [["lupa"], "ana", "betoFeliz"],
    nome: "O que o texto diz mesmo",
    depois: "pontos",
    chaves: ["Português|Compreensão e interpretação de textos", "Português|Tipos e gêneros textuais"],
    revisao: ["maioria", "ludopatia", "injuntivo"],
    fontes: [["Os textos são os das próprias provas do Cebraspe", "https://www.cebraspe.org.br/concursos/"]],
    nota: "O método de leitura e os exemplos são deste treino.",
    passos: () => [
      {
        t: "Está no texto ou na sua cabeça?",
        blocos: [
          "É separar o que o texto diz do que você acha.",
          "Em quase toda prova são as primeiras questões. O item errado parece verdade, mas aumenta ou troca um detalhe.",
          "Portanto mostra conclusão. Porque mostra causa. Isso faz diferença aqui.",
        ],
        bt: "Ver o primeiro truque",
      },
      {
        t: "Está escrito ou dá para concluir?",
        jeito: "infere",
        txt: "<b>De acordo com o texto</b>: precisa estar escrito, mesmo com outras palavras. <b>Infere-se</b>: não está escrito, mas o texto <b>obriga</b> a concluir.",
        bt: "Agora eu tento",
        d: [
          "frases",
          ["Ana fechou a loja mais cedo e levou o guarda-chuva.", "o texto"],
          ["Ana <mark>fechou antes da hora</mark>.", "está escrito"],
          ["Ana <mark>esperava chuva</mark>.", "infere-se"],
        ],
      },
      {
        t: "Dá para inferir?",
        jeito: "infere",
        txt: "Depois do bilhete, Beto disse à vizinha: “A loja estava vazia.”",
        op: ["Dá", "Não dá"],
        ok: 1,
        d: ["frases", ["Ana fechou a loja mais cedo e levou o guarda-chuva."]],
        sim: "O texto não fala de clientes. Pode ser verdade, mas <b>nada obriga</b> a concluir isso.",
        nao: "Você imaginou um motivo. O texto <b>não fala</b> de clientes: isso está na cabeça, não no papel.",
      },
      {
        t: "Três jeitos de falsificar um item",
        jeito: "truques",
        txt: "A banca copia quase tudo e mexe <b>numa palavra</b>. Compare o item com o texto, pedaço por pedaço.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=todos", "Aumenta", "muitos vira a maioria ou todos"],
          ["=porque", "Inventa a causa", "junta dois fatos soltos"],
          ["=ao contrário", "Troca o lado", "antes vira depois"],
        ],
      },
      {
        t: "O que está errado no item?",
        jeito: "truques",
        txt: "Beto repetiu o cartaz assim: “A maioria dos clientes prefere bolo.”",
        op: ["Aumentou", "Nada, está certo"],
        ok: 0,
        d: ["frases", ["<mark>Muitos</mark> clientes da Ana preferem bolo.", "o texto"]],
        sim: "<b>Muitos</b> não quer dizer mais da metade. Beto aumentou.",
        nao: "Muitos podem ser 30 de 100. <b>A maioria</b> seria mais de 50. Beto aumentou o que o texto disse.",
      },
      {
        t: "O que o texto está fazendo?",
        jeito: "tipos",
        txt: "O <b>tipo</b> (tipologia) é o que o texto faz. O <b>gênero</b> é o formato: notícia, receita, carta. Numa história, quem conta é o <b>narrador</b>. Se diz “<b>meu</b> avô”, está dentro dela: é <b>personagem</b>.",
        bt: "Ver as questões",
        d: [
          "lista",
          ["=conta", "Narrativo", "história, com gente e tempo"],
          ["=pinta", "Descritivo", "mostra como algo é"],
          ["=informa", "Expositivo", "explica, sem defender lado"],
          ["=defende", "Argumentativo", "quer convencer você"],
          ["=manda", "Injuntivo", "faça isto: receita, manual"],
        ],
      },
      {
        real: "municipios",
        arte: liga(["no texto", LI, "atua em 86", VE], ["no item", AM, "cresceu até 86", CO]),
        por: "O texto só diz que ela atua em 86 municípios, <b>por meio</b> dos contratos. Não fala em <b>expansão</b>: o item inventou.",
      },
      {
        real: "desempenho",
        arte: liga(["governo", LI, "justificar-se", VE], ["cidadãos", AM, "são os de fora", VE]),
        por: "O texto diz que ela serve <b>não apenas</b> dentro do governo, mas também para justificá-lo <b>perante os cidadãos</b>: é relevância externa.",
      },
      {
        real: "meuavo",
        arte: liga(["meu avô", LI, "quem conta", VE], ["ele é neto", AM, "personagem", VE]),
        por: "Há pessoas, ações e tempo: é <b>narrativo</b>. E “<b>meu</b> avô” mostra que quem conta faz parte da história.",
      },
    ],
    jeitos: {
      infere: [
        [
          {
            t: "É como as pegadas na areia",
            txt: "Você não viu ninguém, mas <b>as pegadas obrigam</b> a concluir que alguém passou. A cor da roupa, já é imaginação.",
            d: [
              "compara",
              ["=pegadas+ok", "alguém passou", "a pista obriga", "infere-se"],
              ["=azul?+x", "a roupa era azul", "não há pista", "imaginação"],
            ],
          },
        ],
        [
          {
            t: "Procure a frase",
            txt: "Está escrito, com estas ou outras palavras? Então é <b>de acordo com o texto</b>.",
            bt: "E se não estiver?",
            d: ["frases", ["Ana <mark>fechou a loja mais cedo</mark>.", "está escrito"]],
          },
          {
            t: "Procure a pista",
            txt: "Há algo que só faz sentido se a afirmação for verdade? O guarda-chuva é a <b>pista</b>.",
            bt: "E sem pista?",
            d: ["frases", ["Ana levou <mark>o guarda-chuva</mark>.", "pista: esperava chuva"]],
          },
          {
            t: "Sem pista, está errado",
            txt: "Mesmo que pareça <b>verdade na vida</b>, o item é sobre o texto.",
            d: ["frases", ["<s>A loja estava vazia.</s>", "nenhuma pista"]],
          },
        ],
      ],
      truques: [
        [
          {
            t: "É como o jogo dos sete erros",
            txt: "As duas figuras parecem iguais. Você acha a diferença comparando <b>parte por parte</b>, sem confiar na primeira impressão.",
            d: [
              "compara",
              ["=muitos", "o texto", "muitos clientes", "original"],
              ["=a maioria+x", "o item", "a maioria deles", "mexeram aqui"],
            ],
          },
        ],
        [
          {
            t: "Marque as palavras fortes",
            txt: "<b>Todos, sempre, só, a maioria, nunca</b>. O texto disse isso mesmo?",
            bt: "E a causa?",
            d: ["frases", ["<mark>Só</mark> a Ana faz bolo.", "o texto disse “só”?"]],
          },
          {
            t: "Confira a ligação",
            txt: "O item usa <b>porque, devido a, por isso</b>? Veja se o texto liga os fatos assim.",
            bt: "E a ordem?",
            d: ["frases", ["Choveu. A loja fechou.", "o texto não disse que foi por isso"]],
          },
          {
            t: "Confira quem e quando",
            txt: "A banca troca o <b>antes</b> pelo <b>depois</b>, ou uma pessoa pela outra.",
            d: ["frases", ["<mark>Antes</mark> era doce, <mark>depois</mark> salgado.", "confira a ordem"]],
          },
        ],
      ],
      tipos: [
        [
          {
            t: "É como falar do mesmo bolo",
            txt: "Dá para <b>contar</b> como ele caiu, <b>dizer</b> como ele é, <b>defender</b> que é o melhor ou <b>ensinar</b> a fazer.",
            d: [
              "lista",
              ["=caiu!", "O dia em que caiu", "narrativo"],
              ["=alto, azul", "Como ele é", "descritivo"],
              ["=o melhor", "Por que é o melhor", "argumentativo"],
              ["=bata 3 ovos", "Como se faz", "injuntivo"],
            ],
          },
        ],
        [
          {
            t: "Tem história?",
            txt: "Gente fazendo coisas, uma depois da outra: <b>narrativo</b>.",
            bt: "E se manda fazer?",
            d: ["frases", ["Ana <mark>abriu</mark> a porta e <mark>viu</mark> o Beto.", "narrativo"]],
          },
          {
            t: "Dá ordens ou passos?",
            txt: "Verbos como <b>misture, clique, assine</b>: <b>injuntivo</b>. Contar a verdade sobre um lugar não é dar ordem.",
            bt: "E os que explicam?",
            d: ["frases", ["<mark>Misture</mark> os ovos e <mark>leve</mark> ao forno.", "injuntivo"]],
          },
          {
            t: "Só informa ou toma partido?",
            txt: "Só informa: <b>expositivo</b>. Defende uma opinião: <b>argumentativo</b>.",
            d: ["frases", ["O pão leva farinha e água.", "expositivo"], ["Pão caseiro é melhor.", "argumentativo"]],
          },
        ],
      ],
    },
    reais: {
      municipios: { jeito: "truques", dicas: ["propiciaram"] },
      desempenho: { jeito: "infere", dicas: ["relevância"] },
      meuavo: { jeito: "tipos", dicas: ["pronome possessivo"] },
      maioria: { jeito: "truques", dicas: ["dimensão"] },
      ludopatia: { jeito: "truques", dicas: ["distinguindo-se"] },
      injuntivo: { jeito: "tipos" },
    },
    porques: {
      maioria: "O texto diz <b>muitos</b>. O item trocou por <b>a maioria</b>, que é mais do que foi dito.",
      ludopatia:
        "Está ao contrário. O controle do impulso era <b>antes</b>. Em 2013, passou a ser vista como <b>dependência</b>.",
      injuntivo: "Injuntivo dá <b>ordens ou passos</b>, como uma receita. Contar a história de um lugar não é isso.",
    },
  },

  {
    id: "reescrita",
    capa: [["livro"], "aluna2", "caio"],
    nome: "Trocou, mudou o sentido?",
    depois: "leitura",
    chaves: [
      "Português|Significação das palavras",
      "Português|Substituição de palavras e trechos",
      "Português|Reorganização de orações e períodos",
      "Português|Reescrita em outros gêneros e níveis de formalidade",
    ],
    revisao: ["superlativa", "paraas", "transplante"],
    fontes: [["Manual de Redação da Presidência, 3ª edição: clareza, coesão e padrão culto", MANUAL]],
    nota: "O teste em duas perguntas e os exemplos são deste treino.",
    passos: () => [
      {
        t: "Dá para dizer de outro jeito?",
        blocos: [
          "É trocar uma palavra ou a ordem da frase e ver o que muda.",
          "A prova faz sempre duas perguntas: continua <b>certo</b>? Continua com o <b>mesmo sentido</b>?",
          "Regência: cada palavra pede o seu par. Crase: dois “a” juntos. Conectivos do mesmo grupo trocam de lugar.",
        ],
        bt: "Ver as duas perguntas",
      },
      {
        t: "Duas perguntas, uma de cada vez",
        jeito: "duas",
        txt: "Primeiro a <b>gramática</b>. Depois o <b>sentido</b>. Se a questão promete as duas coisas, basta uma falhar para o item estar errado.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=certo?", "A gramática aguenta?", "concordância, regência, crase"],
          ["=igual?", "O sentido ficou?", "quem fez, quando, por quê"],
        ],
      },
      {
        t: "O que mudou na troca?",
        jeito: "duas",
        txt: "O cartaz dizia a primeira frase. Caio colou a segunda na porta.",
        op: ["Só a gramática", "O sentido"],
        ok: 1,
        d: [
          "frases",
          ["A biblioteca <mark>só</mark> empresta livros."],
          ["<mark>Só</mark> a biblioteca empresta livros."],
        ],
        sim: "Antes, ela não faz outra coisa com os livros. Depois, <b>ninguém mais</b> empresta. As duas estão certas, mas dizem coisas diferentes.",
        nao: "As duas frases estão certas na gramática. O que mudou foi o <b>sentido</b>: “só” passou a falar da biblioteca.",
      },
      {
        t: "Mesma ideia, outra roupa",
        jeito: "troca",
        txt: "Veja trocas que <b>funcionam</b> e aparecem muito. Mais uma: <b>além disso</b> e <b>ademais</b> são iguais, as duas só somam uma informação.",
        bt: "E a palavra?",
        d: [
          "frases",
          ["<mark>Lendo</mark> o bilhete = <mark>Ao ler</mark> o bilhete", "quando leu"],
          ["<mark>tem sido</mark> = <mark>vem sendo</mark>", "continua até agora"],
          ["foi <mark>para as</mark> lojas = foi <mark>às</mark> lojas", "para as = às"],
        ],
      },
      {
        t: "Sinônimo, contrário e imagem",
        jeito: "sentido",
        txt: "<b>Denotativo</b> é o sentido do dicionário. <b>Conotativo</b>, ou figurado, é o da imagem. Quem decide é a frase. E <b>superlativo</b> é o grau mais alto: muito, muito.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=enorme", "Sinônimo de grande", "quase a mesma ideia"],
          ["=pequeno", "Antônimo de grande", "o contrário"],
          ["coracao", "Conotativo", "Célia tem coração de ouro"],
          ["=órgão", "Denotativo", "o médico ouviu o coração"],
        ],
      },
      {
        t: "Que sentido tem “ponte”?",
        jeito: "sentido",
        txt: "É o que Caio escreveu sobre Dona Célia. Pense se existe uma ponte de verdade.",
        op: ["Denotativo", "Figurado"],
        ok: 1,
        d: ["frases", ["Célia foi a <mark>ponte</mark> entre Caio e o autor."]],
        sim: "Célia não é de concreto. É uma <b>imagem</b>: ela ligou os dois.",
        nao: "No dicionário, ponte é uma construção. Aqui ela é uma <b>imagem</b>: sentido figurado, ou conotativo.",
      },
      {
        t: "A mesma ideia, mais formal",
        jeito: "formal",
        txt: "Mudar de um bilhete para um ofício muda as <b>palavras</b>, e não a informação. Gíria e abreviação saem.",
        bt: "Ver as questões",
        d: [
          "muda",
          ["=manda aí!", "No bilhete", "fala do dia a dia"],
          ["=solicito", "No ofício", "norma-padrão, direto"],
        ],
      },
      {
        real: "aoler",
        arte: liga(["Lendo", LI, "quando leu", VE], ["Ao ler", AM, "quando leu", VE]),
        por: "As duas formas dizem <b>no momento em que leu</b>. O sentido fica.",
      },
      {
        real: "atraindo",
        arte: liga(["atrair", LI, "alguém", VE], ["atrair a", AM, "errado", CO]),
        por: "Quem atrai, atrai <b>alguém</b>, sem preposição. Em “<b>à</b> gente” e “<b>aos</b> fazendeiros” entrou uma preposição que o verbo não pede.",
      },
      {
        real: "ademais",
        arte: liga(["além disso", LI, "soma", VE], ["ademais", AM, "soma", VE]),
        por: "“Ademais” é o mesmo que “<b>além disso</b>”: as duas somam uma informação.",
      },
    ],
    jeitos: {
      duas: [
        [
          {
            t: "É como trocar a peça do carro",
            txt: "Ela <b>encaixa</b>? É a gramática. O carro <b>anda igual</b>? É o sentido. Pode encaixar e andar diferente.",
            d: [
              "compara",
              ["=encaixa?", "a gramática", "a frase está certa", "1ª pergunta"],
              ["=anda igual?", "o sentido", "diz a mesma coisa", "2ª pergunta"],
            ],
          },
        ],
        [
          {
            t: "Leia só a frase nova",
            txt: "Ela está certa sozinha? Veja <b>verbo, crase e preposição</b>.",
            bt: "E depois?",
            d: ["frases", ["<mark>Só</mark> Ana vende pão.", "gramática certa"]],
          },
          {
            t: "Agora compare as duas",
            txt: "Pergunte <b>quem, o quê, quando</b> nas duas. As respostas têm de ser iguais.",
            bt: "E o item?",
            d: [
              "frases",
              ["Ana <mark>só vende pão</mark>.", "não vende bolo"],
              ["<mark>Só Ana</mark> vende pão.", "ninguém mais vende"],
            ],
          },
          {
            t: "Leia o que o item promete",
            txt: "Ele fala só da <b>correção</b>, só do <b>sentido</b> ou dos dois? Julgue só o que ele prometeu.",
            d: [
              "lista",
              ["=correção", "Só a gramática", "o sentido pode mudar"],
              ["=as duas", "Correção e sentido", "nada pode falhar"],
            ],
          },
        ],
      ],
      troca: [
        [
          {
            t: "É como dois caminhos para casa",
            txt: "As ruas são outras, mas você chega <b>no mesmo lugar</b>.",
            d: [
              "caminho",
              [
                ["=lendo", "um caminho"],
                ["=ao ler", "outro caminho"],
                ["=quando leu", "mesmo lugar"],
              ],
            ],
          },
        ],
        [
          {
            t: "Diga com as suas palavras",
            txt: "“Lendo o bilhete, sorriu.” Quer dizer: <b>quando leu</b>, sorriu.",
            bt: "E a outra?",
            d: ["frases", ["<mark>Lendo</mark> o bilhete, sorriu.", "quando leu"]],
          },
          {
            t: "Faça o mesmo com a nova",
            txt: "“Ao ler o bilhete, sorriu.” Também é <b>quando leu</b>. A troca serve.",
            bt: "E “para as”?",
            d: ["frases", ["<mark>Ao ler</mark> o bilhete, sorriu.", "quando leu"]],
          },
          {
            t: "Confira a preposição",
            txt: "“Levou <b>para as</b> lojas” e “levou <b>às</b> lojas”: quem leva, leva <b>a</b> ou <b>para</b>. Servem as duas.",
            d: ["frases", ["levou <mark>para as</mark> lojas"], ["levou <mark>às</mark> lojas", "a + as"]],
          },
        ],
      ],
      sentido: [
        [
          {
            t: "É como a foto e o desenho",
            txt: "A <b>foto</b> mostra a coisa como ela é. O <b>desenho</b> brinca com ela para passar uma ideia.",
            d: [
              "compara",
              ["=frio: 5°", "denotativo", "o dia está frio", "a foto"],
              ["=frio: seco", "conotativo", "o Beto foi frio", "o desenho"],
            ],
          },
        ],
        [
          {
            t: "Tente ao pé da letra",
            txt: "“A Ana tem coração de ouro.” Existe um coração <b>de metal</b>?",
            bt: "E então?",
            d: ["frases", ["coração de <mark>ouro</mark>", "ao pé da letra? não"]],
          },
          {
            t: "Se não couber, é imagem",
            txt: "Quer dizer que ela é <b>boa</b>: sentido figurado, conotativo.",
            bt: "E na troca de palavras?",
            d: ["frases", ["coração de ouro = <mark>bondosa</mark>", "conotativo"]],
          },
          {
            t: "Troque e leia de novo",
            txt: "Se a palavra nova diz o mesmo <b>naquela frase</b>, é sinônimo.",
            d: [
              "frases",
              ["Ele é <mark>extremamente</mark> alto."],
              ["Ele é <mark>muitíssimo</mark> alto.", "sinônimos aqui"],
            ],
          },
        ],
      ],
      formal: [
        [
          {
            t: "É como a roupa da festa",
            txt: "Você é a mesma pessoa de chinelo ou de sapato. Só a <b>roupa</b> combina com o lugar.",
            d: [
              "compara",
              ["=tá, né?", "chinelo", "conversa com o amigo", "informal"],
              ["=está", "sapato", "documento, prova", "formal"],
            ],
          },
        ],
        [
          {
            t: "Ache o que é da fala",
            txt: "<b>Pra, tá, a gente, manda aí</b>: são da conversa.",
            bt: "E troque",
            d: ["frases", ["<mark>A gente tá</mark> sem farinha."]],
          },
          {
            t: "Ponha na norma-padrão",
            txt: "A informação é a mesma. Mudaram <b>só as palavras</b>.",
            d: ["frases", ["<mark>Estamos</mark> sem farinha.", "mesma informação"]],
          },
        ],
      ],
    },
    reais: {
      aoler: { jeito: "troca" },
      atraindo: { jeito: "duas" },
      ademais: { jeito: "troca", dicas: ["vocábulo", "coerência"] },
      superlativa: { jeito: "sentido", dicas: ["vocábulo"] },
      paraas: { jeito: "troca", dicas: ["segmento"] },
      transplante: { jeito: "sentido" },
    },
    porques: {
      superlativa: "As duas palavras dizem <b>em grau muito alto</b>. Aqui são sinônimos.",
      paraas: "Quem leva, leva <b>para</b> as regiões ou <b>às</b> regiões. A troca serve.",
      transplante:
        "Ninguém operou nada. “Transplante” é uma <b>imagem</b> para copiar experiências de fora: sentido <b>conotativo</b>.",
    },
  },

  {
    id: "oficio",
    capa: [["doc"], "aluna1", "aluna2"],
    nome: "Escrever em nome do governo",
    depois: "reescrita",
    chaves: [
      "Português|Redação oficial: aspectos gerais",
      "Português|Redação oficial: finalidade de cada documento",
      "Português|Redação oficial: linguagem e formato",
    ],
    revisao: ["simples", "emailof", "cidadaos"],
    fontes: [
      ["Manual de Redação da Presidência, 3ª edição", MANUAL],
      [
        "Decreto 9.758/2019: o tratamento é “senhor”",
        "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/D9758.htm",
      ],
    ],
    passos: () => [
      {
        t: "Como o governo escreve?",
        blocos: [
          "<b>Redação oficial</b> é o jeito de o serviço público escrever. Tem um manual só disso.",
          "São regras fixas: decorou, acertou. A prova troca o fecho, o tratamento ou o nome do documento.",
          "Norma-padrão é o Português das regras. Vocativo é o chamado: “Senhor Ministro,”.",
        ],
        bt: "Ver as qualidades",
      },
      {
        t: "Simples não é errado",
        jeito: "jeitoof",
        txt: "O texto oficial é <b>claro, objetivo, conciso</b> e <b>impessoal</b>. Usa a <b>norma-padrão</b>, com palavras simples e frases curtas.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=claro", "Clareza e precisão", "ninguém entende errado"],
          ["=curto", "Objetividade e concisão", "vai direto, sem enfeite"],
          ["=o órgão", "Impessoalidade", "quem fala é o serviço público"],
          ["=igual", "Padrão e formalidade", "vale também para e-mail"],
        ],
      },
      {
        t: "Qual é mais oficial?",
        jeito: "jeitoof",
        txt: "Bia refaz o pedido de computadores. As duas aberturas pedem a mesma coisa.",
        op: ["Tenho a honra de solicitar", "Solicito"],
        ok: 1,
        d: [
          "compara",
          ["=6 palavras", "enfeitada", "tenho a honra de vir solicitar", ""],
          ["=1 palavra", "direta", "solicito", ""],
        ],
        sim: "O manual manda usar a <b>forma direta</b>: informo, solicito, comunico.",
        nao: "Enfeite não deixa mais oficial. O manual pede a <b>forma direta</b>.",
      },
      {
        t: "Aviso e memorando viraram ofício",
        jeito: "docs",
        txt: "Eram três documentos com quase a mesma forma. Hoje o nome é um só: <b>ofício</b>. O modelo se chama <b>padrão ofício</b>.",
        bt: "E outros documentos?",
        d: [
          "caminho",
          [
            ["=aviso", "entre ministros"],
            ["=memorando", "dentro do órgão"],
            ["doc+ok", "tudo é ofício"],
          ],
        ],
      },
      {
        t: "Cada documento serve para algo",
        jeito: "docs",
        txt: "O <b>e-mail</b> também é comunicação oficial: segue as mesmas qualidades, sem abreviar “Att.”.",
        bt: "E como se chama a pessoa?",
        d: [
          "lista",
          ["=ofício", "Ofício", "comunicação entre órgãos"],
          ["=motivos", "Exposição de motivos", "ministro ao Presidente"],
          ["=mensagem", "Mensagem", "entre chefes dos Poderes"],
          ["=e-mail", "Correio eletrônico", "rápido, mas oficial"],
        ],
      },
      {
        t: "O chamado e a despedida",
        jeito: "trato",
        txt: "No chamado, <b>Excelentíssimo Senhor</b> é só para chefe de Poder; os outros são <b>Senhor + cargo</b>. “Vossa Excelência” vai <b>dentro</b> do texto. O <b>fecho</b>, a despedida, depende de quem está <b>acima</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=Exmo. Sr.", "Presidente da República", "e do Congresso e do STF"],
          ["=Senhor", "Ministro, juiz, senador", "Senhor Ministro,"],
          ["=acima", "Respeitosamente,", "quem recebe é superior"],
          ["=igual", "Atenciosamente,", "mesmo nível, abaixo e demais"],
        ],
      },
      {
        t: "Que fecho Bia usa?",
        jeito: "trato",
        txt: "Bia agora é chefe de setor e escreve a um colega que também é chefe de setor.",
        op: ["Respeitosamente,", "Atenciosamente,"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna", "chefe Bia"],
            ["doc", "o ofício"],
            ["betoFeliz", "outro chefe"],
          ],
        ],
        sim: "Os dois têm o <b>mesmo nível</b>: Atenciosamente.",
        nao: "Respeitosamente é para quem está <b>acima</b>. Aqui o nível é igual: <b>Atenciosamente</b>.",
      },
      {
        real: "fechos",
        arte: liga(["acima", LI, "Respeitosam.", VE], ["os outros", AM, "Atenciosam.", VE]),
        por: "São só <b>dois</b> fechos, e o que decide é a <b>hierarquia</b>.",
      },
      {
        real: "vocministro",
        arte: liga(["no chamado", LI, "Senhor Ministro", VE], ["no texto", AM, "V. Excelência", VE]),
        por: "O vocativo é <b>Senhor Ministro</b>. “Vossa Excelência” aparece <b>dentro do texto</b>, não no chamado.<br><b>Atenção:</b> isso é o Manual. O <b>Decreto 9.758/2019</b> manda usar só <b>senhor</b> ao falar com agentes públicos federais. Veja qual dos dois a questão cita.",
      },
      {
        real: "padraoof",
        arte: liga(["aviso", LI, "ofício", VE], ["memorando", AM, "ofício", VE]),
        por: "Os três viraram um só modelo: o <b>padrão ofício</b>.",
      },
    ],
    jeitos: {
      jeitoof: [
        [
          {
            t: "É como a placa da rua",
            txt: "Ela é curta, igual em toda a cidade, e não diz a opinião de quem pintou. O texto oficial é <b>assim</b>.",
            d: [
              "compara",
              ["=pare+ok", "a placa", "curta, clara, igual", "oficial"],
              ["=querido...+x", "a carta", "opinião e carinho", "pessoal"],
            ],
          },
        ],
        [
          {
            t: "Quem está falando?",
            txt: "Não é a Ana: é o <b>serviço público</b>. Por isso não cabem opiniões dela.",
            bt: "E as palavras?",
            d: ["frases", ["<s>Eu acho que</s> o prazo acabou."], ["O prazo <mark>acabou</mark>.", "impessoal"]],
          },
          {
            t: "Dá para cortar?",
            txt: "Corte o enfeite, <b>nunca a informação</b>. Isso é concisão.",
            bt: "E a gíria?",
            d: ["frases", ["<s>Venho por meio deste</s> <mark>informar</mark>"], ["<mark>Informo</mark>", "melhor"]],
          },
          {
            t: "Norma-padrão, sem pompa",
            txt: "Certo não é difícil. Evite <b>gíria</b>, mas também o <b>rebuscado</b>.",
            d: [
              "lista",
              ["=tá+x", "Gíria", "fala do dia a dia"],
              ["=outrossim+x", "Pompa", "dificulta a leitura"],
              ["=também+ok", "Simples e certo", "norma-padrão"],
            ],
          },
        ],
      ],
      docs: [
        [
          {
            t: "É como três chaves iguais",
            txt: "Se as três abrem a mesma porta, você guarda <b>uma</b>. O aviso e o memorando foram aposentados.",
            d: [
              "compara",
              ["chaveiro", "antes", "aviso, memorando, ofício", "três nomes"],
              ["chave+ok", "hoje", "só ofício", "um nome"],
            ],
          },
        ],
        [
          {
            t: "É entre órgãos ou setores?",
            txt: "É <b>ofício</b>, sempre no mesmo modelo.",
            bt: "E para o Presidente?",
            d: [
              "caminho",
              [
                ["loja", "um órgão"],
                ["doc", "ofício"],
                ["loja", "outro órgão"],
              ],
            ],
          },
          {
            t: "Ministro ao Presidente?",
            txt: "É <b>exposição de motivos</b>: propõe algo ou informa sobre um assunto.",
            bt: "E entre Poderes?",
            d: [
              "caminho",
              [
                ["beto", "o ministro"],
                ["=motivos", "exposição"],
                ["=Presidente", "quem decide"],
              ],
            ],
          },
          {
            t: "Entre os chefes dos Poderes?",
            txt: "É <b>mensagem</b>, como a do Presidente ao Congresso.",
            d: [
              "caminho",
              [
                ["=Presidente", "o Executivo"],
                ["=mensagem", "o documento"],
                ["=Congresso", "o Legislativo"],
              ],
            ],
          },
        ],
      ],
      trato: [
        [
          {
            t: "É como cumprimentar na festa",
            txt: "Para o dono da casa, um cumprimento <b>especial</b>. Para os outros, “<b>senhor</b>” e o nome do que a pessoa faz.",
            d: [
              "compara",
              ["=chefe", "chefe de Poder", "Excelentíssimo Senhor", "só para ele"],
              ["=os outros", "demais autoridades", "Senhor Ministro, Senhora Juíza", "Senhor + cargo"],
            ],
          },
        ],
        [
          {
            t: "É chefe de Poder?",
            txt: "Presidente da República, do Congresso ou do STF: <b>Excelentíssimo Senhor</b> + cargo.",
            bt: "E os outros?",
            d: ["frases", ["<mark>Excelentíssimo Senhor</mark> Presidente da República,"]],
          },
          {
            t: "Não é?",
            txt: "<b>Senhor</b> ou <b>Senhora</b> + cargo, e vírgula. Mesmo que no texto se use Vossa Excelência.",
            bt: "E no fim?",
            d: ["frases", ["<mark>Senhora</mark> Ministra,"], ["<mark>Senhor</mark> Juiz,"]],
          },
          {
            t: "Ele está acima de quem escreve?",
            txt: "Sim: <b>Respeitosamente</b>. Não: <b>Atenciosamente</b>.",
            d: [
              "lista",
              ["=acima", "Respeitosamente,", "para superior"],
              ["=igual", "Atenciosamente,", "para todos os outros"],
            ],
          },
        ],
      ],
    },
    reais: {
      fechos: { jeito: "trato", dicas: ["hierarquia"] },
      vocministro: { jeito: "trato" },
      padraoof: { jeito: "docs", dicas: ["expedientes"] },
      simples: { jeito: "jeitoof" },
      emailof: { jeito: "docs", dicas: ["prescinde"] },
      cidadaos: { jeito: "jeitoof" },
    },
    porques: {
      simples: "É o contrário: palavras <b>simples</b> e frases <b>curtas</b> deixam o texto claro.",
      emailof: "O e-mail oficial segue as <b>mesmas</b> qualidades: formalidade, padrão, clareza.",
      cidadaos: "É o jeito de o <b>serviço público</b> escrever, e não o cidadão que escreve a ele.",
    },
  },
];
