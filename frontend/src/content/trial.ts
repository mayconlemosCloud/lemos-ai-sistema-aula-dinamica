import { ATOS } from "./animation/acts";
import type { Trial } from "./types";

/* Aulas em teste: /aula/cadeado?teste. Trocam os passos e a história da aula de mesmo id e não gravam progresso.
   Régua: uma criança de 10 anos entenderia? Uma ideia por tela; a história ensina; o nome técnico só vem depois da ideia. */
export const TRIALS: Record<string, Trial> = {
  cadeado: {
    nome: "O bilhete secreto",
    capa: [["cad"], "aluna1", "aluna2"],
    sei: ["HTTP: bilhete aberto", "HTTPS: bilhete na caixa", "portas 80 e 443", "assimétrica e simétrica"],
    passos: () => [
      {
        t: "O bilhete secreto",
        blocos: [
          "Você vai descobrir como um segredo atravessa a internet sem ninguém ler.",
          "Para entender o <b>https</b> que aparece no endereço dos sites. Cai muito na prova.",
          "Nada. É só a história de um bilhete.",
        ],
        bt: "Começar a história",
      },
      {
        t: "O bilhete vai aberto",
        jeito: "aberto",
        txt: "Quem estiver no caminho consegue <b>ler tudo</b>.",
        bt: "E na internet?",
        d: [
          "caminho",
          [
            ["aluna", "Bia"],
            ["golpista", "lê tudo"],
            ["aluna2", "Lia"],
          ],
        ],
      },
      {
        t: "O site também recebe bilhetes",
        jeito: "http",
        txt: "Seu celular <b>pede</b> a página. O site <b>responde</b>. Esse jeito de conversar se chama <b>HTTP</b>. E ele vai aberto, como o bilhete da Bia.",
        bt: "Pense comigo",
        d: [
          "caminho",
          [
            ["fone", "pede"],
            ["servidor", "responde"],
          ],
        ],
      },
      {
        t: "O curioso consegue ler?",
        jeito: "http",
        txt: "Você digitou sua senha num site que usa só HTTP. Tem um curioso no caminho.",
        op: ["Consegue", "Não consegue"],
        ok: 0,
        d: [
          "caminho",
          [
            ["fone", "sua senha"],
            ["golpista", "o curioso"],
            ["servidor", "o site"],
          ],
        ],
        sim: "O HTTP é um bilhete aberto. Quem está no caminho lê.",
        nao: "Lembra do bilhete da Bia? Ele ia aberto, e o curioso leu. Com o HTTP é igual.",
      },
      {
        t: "O bilhete ganhou uma caixa",
        jeito: "https",
        txt: "O bilhete é <b>o mesmo</b>. Ele só viaja dentro de uma caixa trancada.",
        bt: "E no site?",
        d: ["muda", ["=oi, Lia", "Bilhete solto", "o curioso lê"], ["cad", "Bilhete na caixa", "o curioso não lê"]],
      },
      {
        t: "A caixa tem nome: TLS",
        jeito: "https",
        txt: "O site faz igual: põe o HTTP dentro da caixa <b>TLS</b>. Aí o endereço começa com <b>HTTPS</b>. O <b>S</b> é de seguro.",
        bt: "Pense comigo",
        d: [
          "compara",
          ["=oi, Lia", "HTTP", "bilhete aberto", "o curioso lê"],
          ["cad", "HTTPS", "bilhete na caixa", "ele não lê"],
        ],
      },
      {
        t: "O HTTP sumiu?",
        jeito: "https",
        txt: "O site da escola era HTTP. Agora é HTTPS. O que aconteceu com o HTTP?",
        op: ["Está dentro da caixa", "Deixou de existir"],
        ok: 0,
        d: [
          "caminho",
          [
            ["escola", "a escola"],
            ["cad", "HTTPS"],
          ],
        ],
        sim: "O bilhete não some quando entra na caixa. O HTTP também não.",
        nao: "Pense na Bia: ela pôs o bilhete na caixa. O bilhete sumiu? Não, está lá dentro. O HTTP também.",
      },
      {
        t: "Cada um entra por uma porta",
        jeito: "porta",
        txt: "O HTTP entra pela porta <b>80</b>. O HTTPS entra pela porta <b>443</b>.<br><b>Pulo do gato:</b> das duas, a protegida é a do número maior.",
        bt: "E a chave da caixa?",
        d: ["compara", ["porta", "80", "HTTP", "aberto"], ["porta", "443", "HTTPS", "protegido"]],
      },
      {
        t: "Como entregar a chave?",
        jeito: "chaves",
        txt: "A Lia precisa de uma chave <b>igual</b> à da Bia para abrir a caixa. Se a chave for solta pelo caminho, o curioso faz uma cópia.",
        bt: "Ver a ideia da Lia",
        d: [
          "caminho",
          [
            ["aluna", "Bia"],
            ["chave", "e agora?"],
            ["aluna2", "Lia"],
          ],
        ],
      },
      {
        t: "O truque do cadeado aberto",
        jeito: "chaves",
        txt: "O cadeado pode passar por qualquer um: ele só serve para <b>fechar</b>. A chavinha que <b>abre</b> nunca sai da casa da Lia.",
        bt: "Pense comigo",
        d: [
          "compara",
          ["cadaberto", "o cadeado", "todo mundo pode ter", "só fecha"],
          ["chave", "a chavinha", "só a Lia tem", "abre"],
        ],
      },
      {
        t: "O curioso copiou o cadeado",
        jeito: "chaves",
        txt: "Ele ficou com um cadeado igual ao da Lia. Consegue abrir a caixa que a Bia mandou?",
        op: ["Consegue", "Não consegue"],
        ok: 1,
        d: [
          "caminho",
          [
            ["golpista", "o curioso"],
            ["cadaberto", "o cadeado"],
          ],
        ],
        sim: "Cadeado só fecha. Para abrir, precisa da chavinha, e ela está com a Lia.",
        nao: "O cadeado só serve para fechar. Quem abre é a chavinha, e ela nunca saiu da casa da Lia.",
      },
      {
        t: "Agora, os nomes difíceis",
        jeito: "chaves",
        txt: "Uma peça fecha e <b>outra</b> abre: é a <b>assimétrica</b>. A <b>mesma</b> chave fecha e abre: é a <b>simétrica</b>.<br><b>Pulo do gato:</b> simétrico é igual dos dois lados.",
        bt: "Por que usar as duas?",
        d: [
          "compara",
          ["cad", "assimétrica", "uma fecha, outra abre", "diferentes"],
          ["chave", "simétrica", "a mesma nos dois lados", "iguais"],
        ],
      },
      {
        t: "Cada uma na sua hora",
        jeito: "chaves",
        txt: "O truque do cadeado é seguro, mas <b>demora</b>. Por isso só entrega a chave, no começo. Depois, a chave igual é <b>rápida</b> e leva todo o resto.",
        bt: "Pense comigo",
        d: ["muda", ["cad", "Assimétrica", "entrega a chave"], ["chave", "Simétrica", "leva os recados"]],
      },
      {
        t: "Agora vem um filme inteiro",
        jeito: "chaves",
        txt: "Seu celular e o site já têm a chave igual. O site vai mandar um filme bem comprido. Qual das duas protege o filme?",
        op: ["Assimétrica", "Simétrica"],
        ok: 1,
        d: [
          "caminho",
          [
            ["servidor", "o site"],
            ["tela", "o filme"],
            ["fone", "você"],
          ],
        ],
        sim: "A chave igual é rápida: dá conta do filme inteiro.",
        nao: "A assimétrica é o truque do cadeado: demora, e só entrega a chave no começo. O filme vai com a chave igual, a simétrica.",
      },
      {
        t: "A prova fala difícil",
        txt: "Ela conta a <b>mesma história</b> com outras palavras. Troque pela história da Bia e você entende.",
        bt: "Ver a primeira questão",
        d: [
          "lista",
          ["=oi!", "“Dados da comunicação”", "os recados"],
          ["chave", "“Troca de chaves”", "entregar a chave"],
          ["fone", "“Cliente e servidor”", "o celular e o site"],
        ],
      },
      {
        real: "tlschaves",
        por: "A frase trocou as duas. O cadeado (<b>assimétrica</b>) entrega a chave. A chave igual (<b>simétrica</b>) protege os recados.",
      },
      {
        real: "porta443",
        por: "Porta <b>80</b> é o HTTP, o bilhete aberto. Porta <b>443</b> é o HTTPS, o bilhete na caixa.",
      },
      {
        real: "httpsfica",
        por: "O bilhete não some quando entra na caixa. O HTTP continua lá, <b>dentro</b> do TLS.",
      },
    ],
    jeitos: {},
    reais: {
      tlschaves: { jeito: "chaves" },
      porta443: { jeito: "porta", dicas: ["respectivamente"] },
      httpsfica: { jeito: "https" },
    },
    historia: () => ({
      antes: {
        1: [
          ATOS.pensa({
            fala: "Bia quer mandar um bilhete para a amiga Lia.",
            fundo: "casa",
            quem: "aluna1",
            ideia: "=oi, Lia",
          }),
          ATOS.passa({
            fala: "O bilhete vai aberto, de mão em mão.",
            de: ["aluna", "Bia"],
            meio: ["golpista", "um curioso"],
            para: ["aluna2", "Lia"],
            coisa: "=oi, Lia",
          }),
          ATOS.conversa({
            fala: "Um curioso leu no caminho!",
            fundo: "rua",
            esq: "golpista",
            diz: [["esq", "Hum, que segredo bom!"]],
          }),
        ],
        2: [
          ATOS.passa({
            fala: "Quando você abre um site, o celular também manda um bilhete.",
            de: ["fone", "seu celular"],
            para: ["servidor", "o site"],
            coisa: "=quero ver",
            volta: "=página",
          }),
        ],
        4: [
          ATOS.conversa({
            fala: "Bia não gostou nada disso. E teve uma ideia.",
            fundo: "casa",
            esq: "aluna1",
            diz: [["esq", "Vou usar uma caixa trancada!"]],
          }),
          ATOS.passa({
            fala: "A caixa passa pelo curioso, e ele não consegue abrir.",
            de: ["aluna", "Bia"],
            meio: ["golpista", "o curioso"],
            para: ["aluna2", "Lia"],
            coisa: "cad",
          }),
        ],
        7: [
          ATOS.mostra({
            fala: "O computador do site é como um prédio: tem portas com número.",
            figs: [
              ["porta", "porta 80"],
              ["porta", "porta 443"],
            ],
          }),
        ],
        8: [
          ATOS.conversa({
            fala: "A caixa chegou. Mas faltou uma coisa.",
            fundo: "casa",
            esq: "aluna2",
            diz: [["esq", "E como eu abro isso?"]],
          }),
          ATOS.passa({
            fala: "Se a Bia mandar a chave solta, o curioso copia.",
            de: ["aluna", "Bia"],
            meio: ["golpista", "copia"],
            para: ["aluna2", "Lia"],
            coisa: "chave",
          }),
        ],
        9: [
          ATOS.passa({
            fala: "Lia manda um cadeado aberto para a Bia. A chavinha fica em casa.",
            de: ["aluna2", "Lia"],
            para: ["aluna", "Bia"],
            coisa: "cadaberto",
          }),
          ATOS.mostra({
            fala: "Bia põe a chave dela numa caixa e fecha com o cadeado da Lia.",
            figs: [
              ["chave", "vai dentro"],
              ["cad", "fecha a caixa"],
            ],
          }),
          ATOS.passa({
            fala: "O curioso vê a caixa passar. Só a Lia tem a chavinha que abre.",
            de: ["aluna", "Bia"],
            meio: ["golpista", "não abre"],
            para: ["aluna2", "Lia"],
            coisa: "cad",
          }),
        ],
        11: [
          ATOS.passa({
            fala: "Agora as duas têm chaves iguais e trocam recados o dia todo.",
            de: ["aluna", "Bia"],
            para: ["aluna2", "Lia"],
            coisa: "=oi!",
            volta: "=tudo bem?",
          }),
        ],
      },
    }),
  },
};
