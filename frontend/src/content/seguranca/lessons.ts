import { AM, CO, L, LI, S, VE, X, cx, liga } from "../drawings/board";
import type { Lesson } from "../types";

/* Aulas de Segurança da informação. O formato está explicado em ../aulas.js */
export const lessons: Lesson[] = [
  {
    id: "acesso",
    capa: [["escudo"], "aluna1", "caio"],
    nome: "Quem entra e o que pode",
    chaves: ["Segurança da informação|Autenticação, autorização e gestão de identidades"],
    revisao: ["aut2", "conf", "fatores"],

    fontes: [
      ["NIST: confidencialidade", "https://csrc.nist.gov/glossary/term/confidentiality"],
      ["NIST: integridade", "https://csrc.nist.gov/glossary/term/integrity"],
      ["NIST: disponibilidade", "https://csrc.nist.gov/glossary/term/availability"],
      ["NIST: autenticação", "https://csrc.nist.gov/glossary/term/authentication"],
      ["NIST: autorização", "https://csrc.nist.gov/glossary/term/authorization"],
      ["NIST: RBAC", "https://csrc.nist.gov/glossary/term/role_based_access_control"],
      ["NIST: menor privilégio", "https://csrc.nist.gov/glossary/term/least_privilege"],
      ["NIST SP 800-63B: fatores de autenticação", "https://pages.nist.gov/800-63-4/sp800-63b.html"],
    ],
    passos: () => [
      {
        t: "Quem entra e o que pode fazer?",
        blocos: [
          "É conferir quem é a pessoa e decidir o que ela pode usar.",
          "Para um curioso não ver, não mudar e não derrubar o que não é dele.",
          "Nada. Começamos do zero, na escola onde a professora Rita lança notas pela internet.",
        ],
        bt: "Entrar na escola",
      },
      {
        t: "O que pode acontecer com as notas?",
        jeito: "cid",
        d: [
          "lista",
          ["olho", "Confidencialidade", "um curioso vê as notas"],
          ["=4 → 9", "Integridade", "alguém muda uma nota"],
          ["tela+x", "Disponibilidade", "o sistema cai"],
        ],
        txt: "Um curioso <b>vê</b> o que não devia: é a <b>confidencialidade</b>, o segredo. Alguém <b>muda</b>: é a <b>integridade</b>, o dado certo. O sistema <b>cai</b>: é a <b>disponibilidade</b>.<br><b>Pulo do gato:</b> junte as iniciais: <b>C I D</b>.",
        bt: "Agora eu tento",
      },
      {
        t: "O que a troca da nota atingiu?",
        jeito: "cid",
        txt: "Alguém que não podia trocou o 4 de Caio por 9. O sistema seguiu no ar.",
        op: ["Confidencialidade", "Integridade", "Disponibilidade"],
        ok: 1,
        sim: "A nota foi <b>alterada</b> por quem não podia. Isso atinge a integridade.",
        nao: "Pense na nota: ela foi <b>vista</b>, <b>mudada</b> ou o sistema <b>saiu do ar</b>? Ela foi mudada: integridade.",
      },
      {
        t: "Duas portas, uma depois da outra",
        jeito: "portas",
        txt: "Para mexer nas notas, há duas portas. <b>Autenticação</b>: provar que você é você, que é <b>autêntico</b>.<br><b>Autorização</b>: o sistema ver se você tem permissão para aquilo.",
        bt: "Agora eu tento",
      },
      {
        t: "Em qual porta Caio ficou preso?",
        jeito: "portas",
        txt: "Caio entrou com a senha certa, mas o sistema não deixou ele mudar a nota.",
        op: ["Autenticação", "Autorização"],
        ok: 1,
        sim: "A senha certa abriu a porta 1. Caio parou na porta 2: aluno não tem <b>permissão</b> para mudar nota.",
        nao: "A senha estava certa, então a porta 1, autenticação, já abriu. O que faltou foi <b>permissão</b>: autorização.",
      },
      {
        t: "Três jeitos de provar quem é você",
        jeito: "fatores",
        txt: "Só a senha protege pouco a conta de Rita. Há três tipos de prova: o que você <b>sabe</b> (senha), o que <b>tem</b> (celular, crachá) e o que <b>é</b> (sua digital). Juntar dois tipos são <b>dois fatores</b>.",
        bt: "Agora eu tento",
      },
      {
        t: "Senha mais PIN: são dois fatores?",
        jeito: "fatores",
        txt: "Para entrar, Rita digita a senha e depois um PIN que ela decorou.",
        op: ["Sim", "Não"],
        ok: 1,
        sim: "Senha e PIN são <b>algo que você sabe</b>. É o mesmo tipo duas vezes. Para valer dois fatores, precisa misturar tipos.",
        nao: "São duas telas, mas do <b>mesmo tipo</b>: Rita sabe os dois de cabeça. Dois fatores pedem tipos diferentes, como senha e celular.",
      },
      {
        t: "A permissão fica na função",
        jeito: "rbac",
        d: [
          "lista",
          ["=professor", "Rita", "lança notas"],
          ["=secretaria", "Beto", "vê fichas e corrige notas"],
          ["=aluno", "Caio", "só vê o próprio boletim"],
        ],
        txt: "A escola libera pela função: é o <b>RBAC</b>, controle de acesso baseado em função. Criar, ajustar e cortar contas é a <b>gestão de identidades</b>. A regra é dar só o necessário: <b>menor privilégio</b>.",
        bt: "Agora eu tento",
      },
      {
        t: "Beto foi para a biblioteca",
        jeito: "rbac",
        txt: "Ele saiu da secretaria, mas a conta ainda corrige notas. O que fazer?",
        op: ["Deixar, ele já conhece", "Tirar esse acesso"],
        ok: 1,
        sim: "Mudou a função, muda a permissão. Beto fica só com o que a biblioteca exige.",
        nao: "Saber usar não é motivo. Acesso que sobra vira risco: pelo menor privilégio, Beto fica só com o que a biblioteca exige.",
      },
      {
        real: "integ",
        arte: liga(["integridade", LI, "não mudou", VE], ["disponibilidade", AM, "está no ar", VE]),
        por: "Estar disponível quando se precisa é <b>disponibilidade</b>. Integridade é não ter sido alterado.",
      },
      {
        real: "aut1",
        arte: liga(["quem é você", LI, "autenticação", VE], ["o que pode", AM, "autorização", VE]),
        por: "Comprovar a identidade é <b>autenticação</b>, a porta 1. A questão trocou o nome.",
      },
      {
        real: "rbac",
        arte: S(
          70,
          cx(4, 8, 84, 46, "pessoa", AM) +
            L("M92 31H104") +
            cx(108, 8, 84, 46, "função", LI) +
            L("M196 31H208") +
            cx(212, 8, 84, 46, "acesso", VE),
        ),
        por: "É isso mesmo: no <b>RBAC</b>, o acesso vem da função que a pessoa tem.",
      },
    ],
    jeitos: {
      cid: [
        [
          {
            t: "É como o caderno de receitas",
            txt: "Um curioso <b>lê</b>, um arteiro <b>rabisca</b> ou o caderno <b>some</b>. São três estragos diferentes.",
            d: [
              "lista",
              ["olho", "Leram escondido", "quebrou a confidencialidade"],
              ["=1 ovo → 9", "Rabiscaram", "quebrou a integridade"],
              ["errado", "Sumiu na hora de usar", "quebrou a disponibilidade"],
            ],
          },
        ],
        [
          {
            t: "Alguém viu",
            txt: "O dado está igual e no lugar. O problema é que <b>viu quem não podia</b>: confidencialidade.",
            bt: "E se alguém mexer?",
            d: ["muda", ["cad", "Em segredo", "só a Rita vê as notas"], ["olho", "Visto", "um colega abriu a lista"]],
          },
          {
            t: "Alguém mudou",
            txt: "O dado ainda está lá, mas <b>não é mais o verdadeiro</b>: integridade.",
            bt: "E se sair do ar?",
            d: ["muda", ["=4,0+ok", "Nota certa", "a Rita lançou"], ["=9,0+x", "Nota trocada", "um invasor mexeu"]],
          },
          {
            t: "Ninguém consegue abrir",
            txt: "Ninguém viu e ninguém mudou. Só que <b>não dá para usar</b> na hora: disponibilidade.",
            d: ["muda", ["tela+ok", "No ar", "a Rita lança as notas"], ["tela+x", "Fora do ar", "o prazo passa"]],
          },
        ],
      ],
      portas: [
        [
          {
            t: "É como chegar num hotel",
            txt: "Na recepção, você mostra o documento: <b>autenticar</b>. Depois, a sua chave só abre o seu quarto: <b>autorizar</b>.",
            d: [
              "compara",
              ["cart", "o documento", "mostra quem é você", "autenticar"],
              ["cad", "a chave", "abre só o seu quarto", "autorizar"],
            ],
          },
        ],
        [
          {
            t: "Primeiro, quem é?",
            txt: "Caio digita a senha, e ela bate. O sistema já sabe que é ele: <b>autenticação</b>.",
            bt: "E depois?",
            d: [
              "caminho",
              [
                ["caio", "Caio chega"],
                ["=••••+ok", "a senha bate"],
              ],
              "porta 1 abriu",
            ],
          },
          {
            t: "Depois, pode?",
            txt: "Caio pede para mudar uma nota. O sistema olha a permissão dele e diz não: <b>autorização</b>.",
            bt: "Como não confundir?",
            d: [
              "caminho",
              [
                ["caio", "Caio pede"],
                ["=mudar+x", "não tem permissão"],
              ],
              "porta 2 fechada",
            ],
          },
          {
            t: "Olhe para dentro da palavra",
            txt: "Uma tem <b>autêntico</b> dentro. A outra tem <b>autorização</b>, como a que os pais assinam.",
            d: [
              "compara",
              ["=quem é?", "autenticar", "é você mesmo", "vem antes"],
              ["=pode?", "autorizar", "alguém deu permissão", "vem depois"],
            ],
          },
        ],
      ],
      fatores: [
        [
          {
            t: "É como buscar uma encomenda",
            txt: "Você diz o código, mostra o documento e a pessoa confere o seu rosto. São <b>três provas diferentes</b>.",
            d: [
              "lista",
              ["=4821", "O código", "algo que você sabe"],
              ["cart", "O documento", "algo que você tem"],
              ["ana", "O rosto", "algo que você é"],
            ],
          },
        ],
        [
          {
            t: "Está na cabeça?",
            txt: "Senha e PIN você decorou. Os dois são algo que você <b>sabe</b>.",
            bt: "E se estiver na mão?",
            d: ["lista", ["=••••", "Senha", "você decorou"], ["=2580", "PIN", "você decorou"]],
          },
          {
            t: "Está na mão?",
            txt: "O celular e o crachá você carrega. São algo que você <b>tem</b>.",
            bt: "E o corpo?",
            d: ["lista", ["fone", "Celular", "você carrega"], ["crach", "Crachá", "você carrega"]],
          },
          {
            t: "Está no corpo?",
            txt: "A digital e o rosto vão com você. São algo que você <b>é</b>.",
            bt: "E os dois fatores?",
            d: ["lista", ["digital", "Digital", "é só sua"], ["ana", "Rosto", "é só seu"]],
          },
          {
            t: "Conte os tipos, não as etapas",
            txt: "Dois fatores pedem <b>dois tipos</b>. Se os dois são do mesmo tipo, conta como um só.",
            d: [
              "compara",
              ["=senha e PIN+x", "um tipo", "você sabe os dois", "não vale"],
              ["fone+ok", "dois tipos", "senha você sabe, celular você tem", "vale"],
            ],
          },
        ],
      ],
      rbac: [
        [
          {
            t: "É como o uniforme",
            txt: "Quem veste o avental entra na cozinha. A porta não pergunta o nome, olha o <b>uniforme</b>. Trocou de uniforme, trocou de porta.",
            d: [
              "caminho",
              [
                ["betoFeliz", "a pessoa"],
                ["padeiro", "o uniforme"],
                ["=cozinha", "a porta que abre"],
              ],
            ],
          },
        ],
        [
          {
            t: "A pessoa ganha uma função",
            txt: "Beto foi trabalhar na <b>secretaria</b>. Ainda não falamos do que ele pode.",
            bt: "E a permissão?",
            d: [
              "caminho",
              [
                ["betoFeliz", "Beto"],
                ["=secretaria", "a função dele"],
              ],
            ],
          },
          {
            t: "A função traz a permissão",
            txt: "Quem é da secretaria vê as fichas. Se entrar outra pessoa lá, ela também vê. Isso é o <b>RBAC</b>.",
            bt: "Quanto acesso dar?",
            d: [
              "caminho",
              [
                ["=secretaria", "a função"],
                ["=fichas+ok", "o que ela pode"],
              ],
            ],
          },
          {
            t: "Só o que o trabalho pede",
            txt: "Dar só o necessário é o <b>menor privilégio</b>. O que sobra vira risco.",
            d: [
              "lista",
              ["=livros+ok", "Emprestar livros", "a biblioteca precisa disso"],
              ["=notas+x", "Corrigir notas", "a biblioteca não precisa"],
            ],
          },
        ],
      ],
    },
    reais: {
      integ: { jeito: "cid" },
      aut1: { jeito: "portas", dicas: ["componentes de segurança"] },
      rbac: { jeito: "rbac", dicas: ["atribui"] },
      aut2: { jeito: "portas", dicas: ["entidade", "recurso"] },
      conf: { jeito: "cid", dicas: ["mecanismos", "recursos informacionais"] },
      fatores: { jeito: "fatores", dicas: ["legitimidade"] },
    },
    porques: {
      aut2: "Decidir se alguém tem <b>permissão</b> é autorização, a porta 2. Autenticação é provar quem é.",
      conf: "Limitar o acesso a quem pode ver protege o segredo. É a <b>confidencialidade</b>.",
      fatores: "São os três tipos: algo que você <b>sabe</b>, algo que você <b>tem</b> e algo que você <b>é</b>.",
    },
  },

  {
    id: "oauth",
    capa: [["quadro", "fone"], "aluna1"],
    nome: "O crachá de visitante",
    depois: "acesso",
    chaves: ["Segurança da informação|OAuth 2.0 e OpenID Connect"],
    revisao: ["avulsa", "refresh", "token"],

    fontes: [
      ["RFC 6749: OAuth 2.0", "https://www.rfc-editor.org/rfc/rfc6749.txt"],
      ["Especificação do OpenID Connect", "https://openid.net/specs/openid-connect-core-1_0.html"],
    ],
    passos: () => [
      {
        t: "O que é OAuth?",
        blocos: [
          "É um jeito de deixar um aplicativo usar algo seu sem dar a sua senha.",
          "Para um app que revela fotos pegar as suas, sem você arriscar a conta, por exemplo.",
          "Autenticar é provar quem é. Autorizar é dar permissão.",
        ],
        bt: "Ver acontecer",
      },
      {
        t: "Um app quer as fotos de Júlia",
        jeito: "token",
        d: [
          "caminho",
          [
            ["aluna", "Júlia deixa"],
            ["crach", "o app ganha um crachá"],
            ["quadro", "abre só as fotos"],
          ],
          "a senha não vai para o app",
        ],
        txt: "Ela não dá a senha. O app ganha um crachá que abre <b>só as fotos</b>.<br>Isso é o <b>OAuth 2.0</b>. O crachá é o <b>token de acesso</b>: um texto que representa essa permissão.",
        bt: "Agora eu tento",
      },
      {
        t: "O que o app recebeu?",
        jeito: "token",
        txt: "Júlia permitiu na tela do serviço de fotos, e o app passou a ver as fotos.",
        op: ["A senha de Júlia", "Um token de acesso"],
        ok: 1,
        sim: "O token é o crachá: abre só o que Júlia deixou e pode perder a validade.",
        nao: "Júlia só tocou em Permitir: a senha não foi para o app. Ele recebeu um <b>token</b>, que abre só as fotos.",
      },
      {
        t: "E quando o crachá vence?",
        jeito: "refresh",
        txt: "Para Júlia não fazer <b>login</b> (entrar com a senha) de novo, existe o <b>refresh token</b>, um vale que só serve para buscar um novo token de acesso. O serviço <b>pode ou não</b> dar esse vale.",
        bt: "Entendi",
      },
      {
        t: "E o botão “entrar com a conta”?",
        jeito: "oidc",
        txt: "Ele usa o <b>OpenID Connect</b> (<b>OIDC</b>): uma camada de <b>identidade</b> por cima do OAuth, que não funciona sem ele. Junto do crachá vem uma carteirinha que diz quem é Júlia: o <b>ID token</b>.",
        bt: "Comparar os dois",
      },
      {
        t: "Dois tokens, duas funções",
        jeito: "dois",
        txt: "<b>OAuth 2.0</b> diz o que o app <b>pode</b> fazer: é <b>autorização</b>. <b>OpenID Connect</b> diz <b>quem</b> é Júlia: é <b>autenticação</b>.<br><b>Pulo do gato:</b> Open<b>ID</b> tem ID no nome, de <b>identidade</b>.",
        bt: "Agora eu tento",
      },
      {
        t: "Qual dos dois resolve?",
        jeito: "oidc",
        txt: "O site da liga quer saber <b>quem é</b> Júlia, sem ela criar outra senha.",
        op: ["Só o OAuth 2.0", "OpenID Connect"],
        ok: 1,
        sim: "A liga quer saber quem é a atleta. Isso é identidade, e o OpenID Connect foi feito para isso.",
        nao: "O OAuth sozinho trata de <b>permissão</b>, como ver fotos. Para saber <b>quem é</b> Júlia, entra o OpenID Connect, por cima dele.",
      },
      {
        real: "oauth1",
        arte: S(
          116,
          cx(4, 6, 292, 44, "acessa os dados: certo", VE) +
            cx(4, 64, 292, 44, "expõe a senha: errado", CO) +
            X(272, 86),
        ),
        por: "A primeira metade está certa. A segunda não: o app recebe um <b>token</b>, e a senha não é mostrada.",
      },
      {
        real: "oauth2",
        arte: S(
          76,
          cx(4, 8, 84, 46, "usuário", VE) +
            L("M92 31H104") +
            cx(108, 8, 84, 46, "token", AM) +
            L("M196 31H208") +
            cx(212, 8, 84, 46, "app", LI),
        ),
        por: "É o crachá de Júlia em palavras difíceis: acesso em nome de alguém, <b>sem compartilhar a senha</b>.",
      },
      {
        real: "troca",
        arte: liga(["OAuth 2.0", LI, "autorização", VE], ["OpenID", AM, "autenticação", VE]),
        por: "Os dois foram trocados. OAuth é <b>autorização</b>. OpenID Connect é <b>autenticação</b>.",
      },
    ],
    jeitos: {
      token: [
        [
          {
            t: "É como a chave do manobrista",
            txt: "Alguns carros têm uma chave extra que <b>só dirige</b> e não abre o porta-malas. Você empresta essa e guarda a sua.",
            d: [
              "compara",
              ["chave", "a chave extra", "vai com o manobrista", "token de acesso"],
              ["chaveiro", "a sua chave", "abre tudo", "senha"],
            ],
          },
        ],
        [
          {
            t: "O app pede",
            txt: "O app quer ver as fotos. Ele não pede a senha: pede <b>permissão</b>.",
            bt: "E Júlia?",
            d: [
              "caminho",
              [
                ["fone", "o app"],
                ["aluna", "Júlia decide"],
              ],
              "posso ver as fotos?",
            ],
          },
          {
            t: "Júlia deixa",
            txt: "Ela diz sim no <b>próprio serviço</b> de fotos. O serviço cria um crachá para o app.",
            bt: "E o app faz o quê?",
            d: [
              "caminho",
              [
                ["aluna", "Júlia diz sim"],
                ["crach", "nasce o crachá"],
              ],
              "a senha não saiu daqui",
            ],
          },
          {
            t: "O app usa o crachá",
            txt: "O crachá abre <b>só as fotos</b>. O nome dele é <b>token de acesso</b>, e o sistema todo é o <b>OAuth 2.0</b>.",
            d: [
              "caminho",
              [
                ["fone", "o app"],
                ["crach", "o crachá"],
                ["quadro", "só as fotos"],
              ],
            ],
          },
        ],
      ],
      refresh: [
        [
          {
            t: "É como a pulseira do parque",
            txt: "A pulseira vale só hoje. Quem tem o <b>passe da semana</b> troca por outra amanhã, sem novo cadastro.",
            d: [
              "compara",
              ["pulseira", "a pulseira", "abre os brinquedos", "token de acesso"],
              ["=semana", "o passe", "só troca a pulseira", "refresh token"],
            ],
          },
        ],
        [
          {
            t: "O crachá vence",
            txt: "O token de acesso dura pouco. Se alguém roubar, <b>logo não serve mais</b>.",
            bt: "E como continuar?",
            d: ["muda", ["crach+ok", "Token novo", "abre as fotos"], ["crach+x", "Token vencido", "não abre mais"]],
          },
          {
            t: "O vale busca outro",
            txt: "O app mostra o <b>refresh token</b> e recebe um crachá novo. O vale, sozinho, não abre as fotos.",
            bt: "E Júlia, faz o quê?",
            d: [
              "caminho",
              [
                ["=vale", "refresh token"],
                ["crach+ok", "crachá novo"],
              ],
            ],
          },
          {
            t: "Júlia nem percebe",
            txt: "Com o vale, ela não digita a senha de novo. Se o serviço <b>não der</b> o vale, ela entra outra vez.",
            d: [
              "compara",
              ["=vale+ok", "com vale", "o app renova sozinho", "ela não faz nada"],
              ["=vale+x", "sem vale", "o crachá venceu", "ela entra de novo"],
            ],
          },
        ],
      ],
      oidc: [
        [
          {
            t: "É como bolo com cobertura",
            txt: "A massa vem embaixo. A cobertura vai por cima e <b>não fica de pé sem ela</b>.",
            d: [
              "lista",
              ["=cobertura", "OpenID Connect", "diz quem é a pessoa"],
              ["=massa", "OAuth 2.0", "dá a permissão"],
            ],
          },
        ],
        [
          {
            t: "O OAuth abre a porta",
            txt: "Com o crachá, o app entra nas fotos. O crachá fala de <b>permissão</b>.",
            bt: "O que falta?",
            d: [
              "caminho",
              [
                ["crach", "o crachá"],
                ["quadro", "abre as fotos"],
              ],
            ],
          },
          {
            t: "Falta saber quem é",
            txt: "A liga quer chamar a atleta pelo nome. O crachá não foi feito para <b>dizer quem ela é</b>.",
            bt: "Quem resolve?",
            d: [
              "caminho",
              [
                ["predio", "a liga"],
                ["sombra", "quem é você?"],
              ],
            ],
          },
          {
            t: "Vem uma carteirinha junto",
            txt: "O <b>OpenID Connect</b> acrescenta o <b>ID token</b>, que diz quem é a pessoa.",
            d: [
              "caminho",
              [
                ["cart", "ID token"],
                ["aluna", "é a Júlia"],
              ],
            ],
          },
        ],
      ],
      dois: [
        [
          {
            t: "É como ir ao cinema",
            txt: "O ingresso abre a sala, seja quem for você. A carteirinha de estudante diz <b>quem é você</b>.",
            d: [
              "compara",
              ["ingresso", "o ingresso", "abre a sala", "token de acesso"],
              ["cart", "a carteirinha", "diz quem é você", "ID token"],
            ],
          },
        ],
        [
          {
            t: "Pergunte: pode o quê?",
            txt: "Se a resposta é uma <b>permissão</b>, é autorização. É o trabalho do OAuth.",
            bt: "E a outra pergunta?",
            d: [
              "lista",
              ["crach", "Token de acesso", "diz o que pode"],
              ["=OAuth 2.0", "Autorização", "dá a permissão"],
            ],
          },
          {
            t: "Pergunte: quem é?",
            txt: "Se a resposta é uma <b>pessoa</b>, é autenticação. É o trabalho do OpenID Connect.",
            d: ["lista", ["cart", "ID token", "diz quem é"], ["=OpenID", "Autenticação", "confirma a pessoa"]],
          },
        ],
      ],
    },
    reais: {
      oauth1: { jeito: "token", dicas: ["serviços de terceiros"] },
      oauth2: { jeito: "token", dicas: ["delegação de acesso", "recursos"] },
      troca: { jeito: "dois", dicas: ["protocolo"] },
      avulsa: { jeito: "oidc", dicas: ["OIDC"] },
      refresh: { jeito: "refresh", dicas: ["protocolo"] },
      token: { jeito: "token", dicas: ["credencial", "string", "cliente"] },
    },
    porques: {
      avulsa: "Ele não é avulso: o OpenID Connect é uma camada <b>por cima</b> do OAuth 2.0.",
      refresh: "O <b>refresh token</b> é o vale-troca, e o OpenID Connect fica por cima, com a autenticação.",
      token: "O token de acesso é um texto, uma <b>string</b>, que representa a permissão dada ao app. É o crachá.",
    },
  },

  {
    id: "umlogin",
    capa: [["hospital"], "aluna2"],
    nome: "Um login só",
    depois: "oauth",
    chaves: ["Segurança da informação|Login único (SSO) e SAML"],
    revisao: ["ssorisco", "samloauth", "ssofisico"],
    fontes: [
      ["NIST: login único", "https://csrc.nist.gov/glossary/term/single_sign_on"],
      ["IBM: tipos de SSO, com o adaptável", "https://www.ibm.com/br-pt/think/topics/single-sign-on"],
      ["NIST: SAML", "https://csrc.nist.gov/glossary/term/security_assertion_markup_language"],
      [
        "OASIS, dona do padrão: visão geral do SAML 2.0",
        "https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html",
      ],
      ["OpenID Connect: a especificação", "https://openid.net/specs/openid-connect-core-1_0.html"],
    ],
    passos: () => [
      {
        t: "Dá para entrar uma vez só?",
        blocos: [
          "É digitar a senha uma vez e abrir vários sistemas.",
          "A enfermeira Joana usa prontuário, farmácia e escala. Três senhas para decorar é pedir para esquecer.",
          "Autenticar é provar quem é. Autorizar é dar permissão. O OpenID Connect diz quem é a pessoa.",
        ],
        bt: "Começar o plantão",
      },
      {
        t: "Uma senha abre todos",
        jeito: "sso",
        d: [
          "lista",
          ["doc", "Prontuário", "abre sem pedir senha de novo"],
          ["remedio", "Farmácia", "abre sem pedir senha de novo"],
          ["agenda", "Escala", "abre sem pedir senha de novo"],
        ],
        txt: "Joana digita a senha uma vez e abre os três <b>sem digitar de novo</b>. O nome disso é <b>SSO</b>, de <i>single sign-on</i>: login único.",
        bt: "Quem confere a senha?",
      },
      {
        t: "Um confere, os outros confiam",
        jeito: "partes",
        txt: "Quem confere Joana é o <b>provedor de identidade</b>. A farmácia é o <b>provedor de serviço</b>: ela <b>confia</b> na resposta. Joana é o <b>sujeito</b>. São as três partes da <b>autenticação</b>, conferir quem ela é.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["aluna2", "Sujeito", "Joana, que quer entrar"],
          ["cad", "Provedor de identidade", "confere quem ela é"],
          ["remedio", "Provedor de serviço", "a farmácia confia e libera"],
        ],
      },
      {
        t: "Quem conferiu a senha?",
        jeito: "partes",
        txt: "Joana digitou a senha na tela de entrada do hospital, e a farmácia abriu.",
        op: ["A própria farmácia", "O provedor de identidade"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna2", "Joana"],
            ["remedio", "a farmácia"],
          ],
        ],
        sim: "A senha foi digitada <b>na tela dele</b>. A farmácia só recebeu a resposta.",
        nao: "A farmácia nem viu a senha. Ela mandou Joana para quem confere: o <b>provedor de identidade</b>.",
      },
      {
        t: "A resposta vai numa carta",
        jeito: "saml",
        d: [
          "caminho",
          [
            ["cad", "o provedor"],
            ["doc", "a carta"],
            ["remedio", "a farmácia"],
          ],
          "a farmácia lê e confia",
        ],
        txt: "O provedor avisa a farmácia por uma carta. O padrão dela é o <b>SAML</b>: ela se chama <b>asserção</b> e vai em <b>XML</b>, um texto com etiquetas.<br><b>Pulo do gato:</b> SAM<b>L</b> e XM<b>L</b>.",
        bt: "E os outros nomes?",
      },
      {
        t: "Três nomes que a prova mistura",
        jeito: "nomes",
        txt: 'São <b>padrões diferentes</b>: o OAuth não é uma versão do SAML. O ID token do OpenID Connect é um <b>JWT</b>, um token escrito em <b>JSON</b>. JSON é outro formato de texto, sem etiquetas: "nome": "Joana".',
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=SAML", "Diz quem é", "asserção em XML"],
          ["=OpenID", "Diz quem é", "ID token em JSON"],
          ["=OAuth", "Diz o que pode", "dá permissão, não identidade"],
        ],
      },
      {
        t: "Em que formato vai a asserção?",
        jeito: "saml",
        txt: "O hospital usa SAML para avisar a farmácia de que Joana entrou.",
        op: ["JSON", "XML"],
        ok: 1,
        d: [
          "caminho",
          [
            ["cad", "o provedor"],
            ["remedio", "a farmácia"],
          ],
        ],
        sim: "SAML usa <b>XML</b>. Os dois terminam com L.",
        nao: "JSON é o formato do <b>JWT</b>. O SAML usa <b>XML</b>: os dois terminam com L.",
      },
      {
        t: "E se roubarem essa senha?",
        jeito: "risco",
        txt: "Uma senha abre <b>tudo</b>. Reforços: a <b>MFA</b> exige dois ou mais tipos de prova, e o <b>logout global</b> sai de todos. O <b>SSO adaptável</b> muda a exigência conforme o risco: num aparelho estranho, pede mais prova.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["golpista+x", "Roubou a senha", "abriria todos os sistemas"],
          ["fone+ok", "Mais uma prova", "falta o celular de Joana"],
          ["=sair+ok", "Logout global", "sai de todos de uma vez"],
        ],
      },
      {
        t: "O computador é de todos",
        jeito: "risco",
        txt: "Acabou o plantão de Joana, e outra pessoa vai usar o computador. O que ela faz?",
        op: ["Fecha só a farmácia", "Faz o logout global"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna2", "Joana sai"],
            ["jovem", "Rui chega"],
          ],
        ],
        sim: "O <b>logout global</b> sai de todos os sistemas de uma vez.",
        nao: "Fechando só a farmácia, prontuário e escala podem <b>continuar abertos</b> no nome dela. O logout global sai de todos.",
      },
      {
        real: "sso1",
        arte: liga(["um login", LI, "vários sistemas", VE]),
        por: "É a definição de <b>login único</b>: entra uma vez e usa várias aplicações.",
      },
      {
        real: "samltres",
        arte: liga(["quem confere", LI, "identidade", VE], ["quem confia", AM, "serviço", VE]),
        por: "São as três partes: a <b>pessoa</b>, quem <b>confere</b> e quem <b>confia</b>.",
      },
      {
        real: "samljson",
        arte: liga(["SAML", LI, "XML", VE], ["JWT", AM, "JSON", VE]),
        por: "O JWT usa JSON. O SAML usa <b>XML</b>. A questão juntou os dois.",
      },
    ],
    jeitos: {
      sso: [
        [
          {
            t: "É como a pulseira do parque",
            txt: "Você mostra o ingresso uma vez, na entrada. Depois, a pulseira vale em <b>todos os brinquedos</b>.",
            d: [
              "compara",
              ["=3 filas+x", "sem pulseira", "mostra o ingresso em cada brinquedo", "três senhas"],
              ["pulseira+ok", "com pulseira", "mostra uma vez só", "login único"],
            ],
          },
        ],
        [
          {
            t: "Sem login único",
            txt: "Joana digita uma senha em cada sistema. Acaba usando a mesma, ou anota num papel.",
            bt: "E com ele?",
            d: [
              "lista",
              ["=••••", "Prontuário", "uma senha"],
              ["=••••", "Farmácia", "outra senha"],
              ["=••••", "Escala", "mais uma"],
            ],
          },
          {
            t: "Com login único",
            txt: "Ela digita uma vez. Os outros <b>já sabem</b> que é ela.",
            d: [
              "lista",
              ["=••••+ok", "Prontuário", "digitou a senha"],
              ["certo", "Farmácia", "abriu direto"],
              ["certo", "Escala", "abriu direto"],
            ],
          },
        ],
      ],
      partes: [
        [
          {
            t: "É como o RG",
            txt: "O governo confere quem é você e faz o documento. O hotel <b>não investiga</b>: olha o documento e confia.",
            d: [
              "compara",
              ["cart", "quem faz o RG", "confere quem é você", "identidade"],
              ["loja", "o hotel", "confia no documento", "serviço"],
            ],
          },
        ],
        [
          {
            t: "Joana quer a farmácia",
            txt: "A farmácia não conhece a senha dela. Ela manda Joana para quem conhece.",
            bt: "Quem conhece?",
            d: [
              "caminho",
              [
                ["aluna2", "o sujeito"],
                ["remedio", "provedor de serviço"],
              ],
              "quem é você?",
            ],
          },
          {
            t: "O provedor confere",
            txt: "Ela digita a senha na tela do <b>provedor de identidade</b>. Ele confere.",
            bt: "E depois?",
            d: [
              "caminho",
              [
                ["aluna2", "digita a senha"],
                ["cad+ok", "provedor de identidade"],
              ],
            ],
          },
          {
            t: "A farmácia confia",
            txt: "O provedor avisa: é Joana. A farmácia aceita a palavra dele e <b>abre</b>.",
            d: [
              "caminho",
              [
                ["cad", "avisa que é ela"],
                ["remedio+ok", "abre"],
              ],
            ],
          },
        ],
      ],
      saml: [
        [
          {
            t: "É como carta de apresentação",
            txt: "O chefe antigo escreve: “Este é o Beto, eu conheço”. O chefe novo lê e confia. O <b>SAML</b> define como essa carta é escrita.",
            d: [
              "caminho",
              [
                ["loja", "quem conhece"],
                ["doc", "a carta"],
                ["loja", "quem confia"],
              ],
            ],
          },
        ],
        [
          {
            t: "A carta diz quem é",
            txt: "Ela traz algo como: esta é Joana, e ela entrou com a senha. O nome é <b>asserção</b>, que quer dizer afirmação.",
            bt: "Escrita como?",
            d: [
              "caminho",
              [
                ["cad", "quem conferiu"],
                ["doc", "a asserção"],
              ],
            ],
          },
          {
            t: "Com etiquetas",
            txt: "Em <b>XML</b>, cada informação fica entre duas etiquetas, uma que abre e uma que fecha.",
            d: ["frases", ["<mark>&lt;nome&gt;</mark> Joana <mark>&lt;/nome&gt;</mark>", "isto é XML"]],
          },
        ],
      ],
      nomes: [
        [
          {
            t: "É como três papéis de todo dia",
            txt: "O RG e a carteira de motorista dizem <b>quem é você</b>. A autorização do chefe diz <b>o que você pode</b>.",
            d: [
              "lista",
              ["cart", "O RG", "diz quem é: SAML"],
              ["crach", "A carteira", "diz quem é: OpenID Connect"],
              ["doc", "A autorização", "diz o que pode: OAuth"],
            ],
          },
        ],
        [
          {
            t: "Quem é a pessoa?",
            txt: "Para isso há <b>dois</b> padrões. Os dois servem para o login único.",
            bt: "E a permissão?",
            d: [
              "lista",
              ["=SAML", "SAML", "asserção escrita em XML"],
              ["=OpenID", "OpenID Connect", "fica por cima do OAuth"],
            ],
          },
          {
            t: "O que ela pode?",
            txt: "Para isso há o <b>OAuth 2.0</b>. Ele não nasceu do SAML nem é uma parte dele.",
            d: [
              "caminho",
              [
                ["=OAuth", "dá o crachá"],
                ["agenda", "só para a agenda"],
              ],
            ],
          },
        ],
      ],
      risco: [
        [
          {
            t: "É como a chave mestra",
            txt: "Uma chave que abre todas as portas é prática. Se cair na mão errada, <b>abre todas também</b>.",
            d: [
              "compara",
              ["chave+ok", "com Joana", "abre tudo rápido", "prático"],
              ["golpista+x", "com o ladrão", "abre tudo também", "perigoso"],
            ],
          },
        ],
        [
          {
            t: "Peça mais uma prova",
            txt: "Além da senha, o celular. O ladrão tem a senha, mas <b>não tem o aparelho</b>. É a <b>MFA</b>.",
            bt: "E na hora de sair?",
            d: [
              "caminho",
              [
                ["golpista", "só tem a senha"],
                ["fone+x", "falta o celular"],
              ],
            ],
          },
          {
            t: "Saia de todos",
            txt: "O <b>logout</b> é a saída. O <b>global</b> fecha todos os sistemas juntos.",
            d: [
              "muda",
              ["=3 abertos+x", "Joana foi embora", "e deixou tudo aberto"],
              ["=0 abertos+ok", "Logout global", "tudo fechado de uma vez"],
            ],
          },
        ],
      ],
    },
    reais: {
      sso1: { jeito: "sso", dicas: ["credenciais", "sessão"] },
      samltres: { jeito: "partes" },
      samljson: { jeito: "saml", dicas: ["afirmações de segurança"] },
      ssorisco: { jeito: "risco", dicas: ["mecanismos"] },
      samloauth: { jeito: "nomes", dicas: ["implementação"] },
      ssofisico: { jeito: "risco", dicas: ["adaptável"] },
    },
    porques: {
      ssorisco: "Uma senha abre tudo. Por isso o reforço: <b>MFA</b> e <b>logout global</b>.",
      samloauth: "São padrões <b>diferentes</b>. O OAuth não é uma versão do SAML, e trata de <b>permissão</b>.",
      ssofisico:
        "O SSO adaptável <b>pede mais prova quando há risco</b>, como um aparelho novo. Ele não gera pendrive nem cartão.",
    },
  },

  {
    id: "fator2",
    capa: [["cad"], "velho", "golpista"],
    nome: "Segundo fator e biometria",
    depois: "acesso",
    chaves: [
      "Segurança da informação|Múltiplos fatores (MFA) e FIDO2/WebAuthn",
      "Segurança da informação|Biometria: comportamento, rosto, íris, voz e digital",
    ],
    revisao: ["bioimagem", "biorosto", "tokenfis"],
    fontes: [
      ["NIST: múltiplos fatores", "https://csrc.nist.gov/glossary/term/multi_factor_authentication"],
      ["NIST SP 800-63B: códigos, push, FIDO2 e biometria", "https://pages.nist.gov/800-63-4/sp800-63b.html"],
      ["W3C: WebAuthn", "https://www.w3.org/TR/webauthn-2/"],
      ["NIST: biometria", "https://csrc.nist.gov/glossary/term/biometrics"],
    ],
    passos: () => [
      {
        t: "E se descobrirem a sua senha?",
        blocos: [
          "É pedir uma segunda prova, de outro tipo. Pode ser até o seu corpo.",
          "Senha vaza. Seu Jorge recebe a aposentadoria no banco: com outra prova, o ladrão fica de fora.",
          "Os três tipos de prova: algo que você sabe, algo que você tem e algo que você é.",
        ],
        bt: "Barrar o ladrão",
      },
      {
        t: "O golpista tem a senha. E agora?",
        jeito: "mfa",
        txt: "Se o banco pedir também o celular de Jorge, o golpista <b>não entra</b>. Dois ou mais tipos de prova é a <b>MFA</b>. Se são exatamente dois, também se chama <b>2FA</b>.",
        bt: "Que outra prova?",
        d: [
          "caminho",
          [
            ["golpista", "quer entrar"],
            ["=••••+ok", "sabe a senha"],
            ["fone+x", "não tem o celular"],
          ],
        ],
      },
      {
        t: "Três jeitos de provar que tem",
        jeito: "meios",
        txt: "O banco oferece três: um <b>código</b> que você digita; o <b>push</b>, um aviso em que é só tocar em aprovar; e o <b>token de hardware</b>, um aparelho que mostra um código ou encaixa na porta USB.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=482 913", "Código", "você digita, e ele logo vence"],
          ["fone+ok", "Aviso, o push", "você toca em aprovar"],
          ["chaveusb", "Token de hardware", "mostra código ou vai na USB"],
        ],
      },
      {
        t: "Como Jorge aprova o push?",
        jeito: "meios",
        txt: "Jorge digitou a senha no computador, e chegou no celular: “É você entrando?”",
        op: ["Digitando a senha no aviso", "Tocando em aprovar"],
        ok: 1,
        d: [
          "caminho",
          [
            ["velho", "Jorge"],
            ["fone", "o aviso"],
          ],
        ],
        sim: "No push, basta <b>tocar</b>. Ter o celular na mão já é a prova.",
        nao: "A senha já foi digitada antes, no computador. No push, a prova é <b>ter o celular</b>: basta tocar em aprovar.",
      },
      {
        t: "O site falso que copia o código",
        jeito: "fido",
        txt: "É o <b>phishing</b>: o site falso leva a senha <b>e o código</b>. No padrão <b>FIDO2</b>, uma <b>chave</b> (um aparelhinho, ou o próprio celular) confere o endereço e só responde ao site verdadeiro. O <b>WebAuthn</b> é a parte dele no navegador.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=482 913+x", "código digitado", "o site falso repassa ao golpista", "pode ser copiado"],
          ["chaveusb+ok", "chave FIDO2", "não responde ao site falso", "resiste ao golpe"],
        ],
      },
      {
        t: "O que teria barrado o golpe?",
        jeito: "fido",
        txt: "Jorge caiu num site igualzinho ao do banco e digitou ali o que pediram.",
        op: ["Código digitado", "Chave FIDO2"],
        ok: 1,
        d: [
          "caminho",
          [
            ["velho", "Jorge"],
            ["tela", "o site falso"],
          ],
        ],
        sim: "A chave confere o <b>endereço do site</b>. No falso, ela não responde.",
        nao: "O código Jorge digita em qualquer lugar, até no site falso. A chave <b>confere o endereço</b> antes de responder.",
      },
      {
        t: "O corpo como prova",
        jeito: "corpo",
        txt: "No caixa, Jorge pode usar o corpo. <b>Biometria</b> é reconhecer a pessoa pelo corpo ou pelo jeito de agir. É o tipo “algo que você é”.",
        bt: "O banco guarda a foto?",
        d: [
          "lista",
          ["digital", "Digital", "as linhas do dedo"],
          ["velho", "Rosto", "olhos, nariz, boca, distâncias"],
          ["olho", "Íris", "a parte colorida do olho"],
          ["voz", "Voz", "o som de quem fala"],
          ["=digita", "Comportamento", "o jeito de digitar ou andar"],
        ],
      },
      {
        t: "Ele guarda medidas",
        jeito: "modelo",
        txt: "O sistema tira <b>medidas</b> e guarda um <b>modelo</b>. <b>Não precisa</b> guardar a foto. Na <b>verificação</b>, ele captura de novo, compara com o modelo e aceita se for parecido o bastante.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["velho", "o rosto"],
            ["=medidas", "distâncias, formas"],
            ["banco", "guarda o modelo"],
          ],
        ],
      },
      {
        t: "O que o banco guarda?",
        jeito: "modelo",
        txt: "Jorge cadastrou o dedo no caixa eletrônico. O que precisa ficar guardado?",
        op: ["A foto do dedo", "Um modelo com as medidas"],
        ok: 1,
        d: [
          "caminho",
          [
            ["digital", "o dedo"],
            ["banco", "o banco"],
          ],
        ],
        sim: "Basta o <b>modelo</b>. É com ele que o caixa compara depois.",
        nao: "A foto não é necessária. O sistema tira as medidas e guarda um <b>modelo</b> para comparar.",
      },
      {
        real: "mfadois",
        arte: liga(["senha + PIN", LI, "um tipo", CO], ["senha + digital", AM, "dois tipos", VE]),
        por: "No mínimo dois, e de <b>tipos diferentes</b>. É isso.",
      },
      {
        real: "push",
        arte: liga(["código", LI, "digita", VE], ["push", AM, "toca", VE]),
        por: "No push você <b>toca em aprovar</b>. Não digita senha.",
      },
      {
        real: "biocompara",
        arte: liga(["dedo de agora", LI, "modelo salvo", VE]),
        por: "Primeiro captura, depois <b>compara</b> com o que está guardado. É a verificação.",
      },
    ],
    jeitos: {
      mfa: [
        [
          {
            t: "É como o cofre com duas chaves",
            txt: "Uma chave fica com a mãe, e a outra com o pai. Roubar uma <b>não adianta</b>.",
            d: [
              "compara",
              ["chave+x", "uma chave", "o cofre não abre", "só a senha"],
              ["chaveiro+ok", "as duas", "o cofre abre", "senha e celular"],
            ],
          },
        ],
        [
          {
            t: "O golpista tenta",
            txt: "Ele descobriu a senha. Num site com uma prova só, <b>entraria</b>.",
            bt: "E com duas?",
            d: [
              "caminho",
              [
                ["golpista", "sabe a senha"],
                ["=entrou+x", "nada o segura"],
              ],
            ],
          },
          {
            t: "O site pede outra prova",
            txt: "O código chega no celular <b>de Jorge</b>. O golpista está longe do aparelho.",
            bt: "Pode ser outra senha?",
            d: [
              "caminho",
              [
                ["golpista", "espera o código"],
                ["fone", "está com Jorge"],
              ],
            ],
          },
          {
            t: "Tem de ser de outro tipo",
            txt: "Duas senhas são o mesmo tipo: quem rouba uma pode roubar a outra.",
            d: [
              "lista",
              ["=2 senhas+x", "Mesmo tipo", "as duas você sabe"],
              ["fone+ok", "Outro tipo", "a senha sabe, o celular tem"],
            ],
          },
        ],
      ],
      meios: [
        [
          {
            t: "É como provar que mora ali",
            txt: "Você pode dizer o <b>código</b> do portão, <b>acenar</b> para a câmera ou usar a <b>chave</b>.",
            d: [
              "lista",
              ["=4821", "Diz o código", "código digitado"],
              ["=oi!", "Só confirma", "push"],
              ["chave", "Usa a chave", "token de hardware"],
            ],
          },
        ],
        [
          {
            t: "Código: você digita",
            txt: "Aparece no celular ou no aparelho. Vale por pouco tempo e serve <b>uma vez</b>.",
            bt: "E o push?",
            d: [
              "caminho",
              [
                ["fone", "mostra 482 913"],
                ["tela", "você digita no site"],
              ],
            ],
          },
          {
            t: "Push: você toca",
            txt: "O aviso pergunta se é você. Não há nada para copiar nem senha para digitar.",
            bt: "E o físico?",
            d: [
              "caminho",
              [
                ["fone", "É você?"],
                ["=aprovar+ok", "um toque"],
              ],
            ],
          },
          {
            t: "Token de hardware: um aparelho",
            txt: "<b>Hardware</b> é a parte física. Uns mostram um código, outros você encaixa na <b>USB</b>.",
            d: [
              "caminho",
              [
                ["chaveusb", "o aparelho"],
                ["pc", "encaixa ou digita"],
              ],
            ],
          },
        ],
      ],
      fido: [
        [
          {
            t: "É como a chave e a porta falsa",
            txt: "Se alguém pinta uma porta igual à sua, você pode <b>dizer a senha</b> para ela. Mas a sua <b>chave</b> não entra na fechadura errada.",
            d: [
              "compara",
              ["=senha+x", "dizer a senha", "a porta falsa escuta", "código"],
              ["chave+ok", "usar a chave", "não serve na falsa", "FIDO2"],
            ],
          },
        ],
        [
          {
            t: "O golpe com código",
            txt: "O site falso pede o código, e você digita. Em segundos, o golpista usa no <b>site verdadeiro</b>.",
            bt: "E com a chave?",
            d: [
              "caminho",
              [
                ["velho", "digita o código"],
                ["=falso", "o site copia"],
                ["golpista", "entra na conta"],
              ],
            ],
          },
          {
            t: "A chave olha o endereço",
            txt: "Cada chave foi criada para <b>um site</b>. Se o endereço é outro, ela fica quieta.",
            bt: "E os nomes?",
            d: [
              "lista",
              ["=banco+ok", "Site verdadeiro", "a chave responde"],
              ["=bancoo+x", "Site falso", "a chave não responde"],
            ],
          },
          {
            t: "Dois nomes para guardar",
            txt: "<b>FIDO2</b> é o conjunto todo. <b>WebAuthn</b> é a parte que o <b>navegador</b> usa: <i>web</i> está no nome.",
            d: ["lista", ["chaveusb", "FIDO2", "o conjunto"], ["tela", "WebAuthn", "a parte do navegador"]],
          },
        ],
      ],
      corpo: [
        [
          {
            t: "É como reconhecer um amigo",
            txt: "De longe, você sabe quem é pelo rosto, pela voz ou <b>pelo jeito de andar</b>.",
            d: [
              "lista",
              ["betoFeliz", "Pelo rosto", "é do corpo"],
              ["voz", "Pela voz", "é do corpo e do jeito de falar"],
              ["=andar", "Pelo andar", "é do comportamento"],
            ],
          },
        ],
        [
          {
            t: "O que você é",
            txt: "Digital, rosto e íris são <b>partes do corpo</b>.",
            bt: "E o jeito de agir?",
            d: [
              "lista",
              ["digital", "Digital", "o dedo"],
              ["velho", "Rosto", "distâncias e formas"],
              ["olho", "Íris", "o anel colorido do olho"],
            ],
          },
          {
            t: "O jeito que você age",
            txt: "Cada um digita num ritmo e anda de um jeito. Isso também é <b>biometria</b>: a de comportamento.",
            d: ["lista", ["pc", "Digitar", "o ritmo das teclas"], ["=andar", "Andar", "o passo de cada um"]],
          },
        ],
      ],
      modelo: [
        [
          {
            t: "É como o molde da costureira",
            txt: "Ela não guarda você no armário. Guarda as suas <b>medidas</b>. Quando você volta, ela confere se ainda servem.",
            d: [
              "compara",
              ["ana", "a pessoa", "vai embora", "não fica guardada"],
              ["=70, 90, 65", "as medidas", "ficam no caderno", "modelo"],
            ],
          },
        ],
        [
          {
            t: "No cadastro",
            txt: "O leitor captura o dedo e tira as medidas. Guarda o <b>modelo</b>.",
            bt: "E no dia seguinte?",
            d: [
              "caminho",
              [
                ["digital", "captura"],
                ["=medidas", "calcula"],
                ["banco", "guarda o modelo"],
              ],
            ],
          },
          {
            t: "Na hora de entrar",
            txt: "Ele captura de novo e <b>compara</b> com o modelo.",
            bt: "E se o dedo estiver molhado?",
            d: [
              "caminho",
              [
                ["digital", "o dedo de agora"],
                ["banco", "compara com o modelo"],
              ],
            ],
          },
          {
            t: "Não precisa ser idêntico",
            txt: "Nunca sai igualzinho. O sistema aceita se for <b>parecido o bastante</b>.",
            d: ["lista", ["=parecido+ok", "Passou do limite", "aceita"], ["=diferente+x", "Ficou abaixo", "recusa"]],
          },
        ],
      ],
    },
    reais: {
      mfadois: { jeito: "mfa", dicas: ["mecanismos", "fatores distintos"] },
      push: { jeito: "meios", dicas: ["sítio"] },
      biocompara: { jeito: "modelo", dicas: ["algoritmo", "correspondência biométrica"] },
      bioimagem: { jeito: "modelo", dicas: ["imagem biométrica bruta", "amostra"] },
      biorosto: { jeito: "corpo" },
      tokenfis: { jeito: "meios", dicas: ["interface"] },
    },
    porques: {
      bioimagem:
        "Não precisa guardar a foto original. O sistema guarda e compara <b>modelos</b> feitos com as medidas.",
      biorosto: "O rosto é medido em vários pontos: <b>distâncias e formas</b>.",
      tokenfis: "É o aparelho físico: uns <b>mostram um código</b>, outros vão na <b>porta USB</b>.",
    },
  },

  {
    id: "fabrica",
    capa: [["predio", "escudo"], "aluna1", "caio"],
    nome: "Segurança desde a receita",
    depois: "fator2",
    chaves: ["Segurança da informação|Desenvolvimento seguro: SDL e CLASP", "Segurança da informação|OWASP Top 10"],
    revisao: ["owso", "owcomp", "owfinal"],
    fontes: [
      ["OWASP Top 10, edição 2025", "https://owasp.org/Top10/2025/"],
      [
        "Microsoft, ciclo de desenvolvimento seguro (SDL)",
        "https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-security-development-lifecycle",
      ],
      ["OWASP, conceitos do CLASP", "https://wiki.owasp.org/index.php/CLASP_Concepts"],
    ],
    passos: () => [
      {
        t: "O site da creche vai nascer",
        blocos: [
          "É cuidar da segurança <b>enquanto</b> o programa é feito, não só no fim.",
          "A banca adora dizer que segurança é só na fase de testes. É pegadinha.",
          "Vulnerabilidade é a falha que um atacante pode usar.",
        ],
        bt: "Começar do começo",
      },
      {
        t: "Do começo ao fim",
        jeito: "sdl",
        txt: "Marta muda o plano. O <b>SDL</b>, ciclo de desenvolvimento seguro da Microsoft, põe segurança em <b>todas as fases</b>: requisitos, projeto, código, verificação e entrega. Antes vem treino; depois, resposta.",
        bt: "Onde entra a ameaça?",
        d: [
          "lista",
          ["doc", "Requisitos e projeto", "o que proteger"],
          ["pc", "Código e verificação", "escrever e testar"],
          ["fone", "Entrega e resposta", "publicar e corrigir"],
        ],
      },
      {
        t: "Pensar como o ladrão",
        jeito: "ameaca",
        txt: "<b>Modelagem de ameaças</b>: ainda no <b>projeto</b> (design), a equipe de Davi imagina quem atacaria, por onde e como evitar.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["quadro", "desenha"],
            ["golpista", "imagina"],
            ["escudo", "protege"],
          ],
        ],
      },
      {
        t: "Quando imaginar o ataque?",
        jeito: "ameaca",
        txt: "Davi vai criar o site de matrícula da creche.",
        op: ["No desenho do sistema", "Só depois de publicar"],
        ok: 0,
        d: [
          "caminho",
          [
            ["jovem", "Davi"],
            ["tela", "o site novo"],
          ],
        ],
        sim: "No <b>projeto</b>, mudar custa pouco: o site de Davi ainda é só um desenho.",
        nao: "Depois de publicado, a falha já está <b>na mão do atacante</b>. O melhor momento é o projeto.",
      },
      {
        t: "Cada um tem seu papel",
        jeito: "clasp",
        txt: "Na equipe de Marta, cada um faz uma parte. O <b>CLASP</b>, leve e flexível, liga atividades de segurança a <b>papéis</b> e vale no <b>ciclo todo</b>.",
        bt: "Quais falhas são comuns?",
        d: [
          "lista",
          ["=gerente", "Gerente", "cobra a segurança"],
          ["=arquiteto", "Arquiteto", "desenha a proteção"],
          ["=testador", "Testador", "procura falhas"],
        ],
      },
      {
        t: "A lista dos dez maiores riscos",
        jeito: "top",
        txt: "A <b>OWASP</b> é uma comunidade aberta de segurança de programas. O <b>Top 10</b> dela lista os maiores riscos de <b>aplicações web</b> (sites), não de sistema operacional. É guia, não norma. E ela pede cuidado desde o começo.",
        bt: "O que tem na lista?",
        d: [
          "compara",
          ["doc+ok", "é um guia", "mostra riscos", "conscientiza"],
          ["banco+x", "não é norma", "ninguém é obrigado", "sem punição"],
        ],
      },
      {
        t: "Três que caem bastante",
        jeito: "riscos",
        txt: "Em 1º, <b>quebra de controle de acesso</b>: ver o que não devia. Há também <b>configuração insegura</b> (senha de fábrica) e a <b>cadeia de fornecimento</b>: peça de outro com falha. Vigie as listas de falhas <b>CVE</b> e <b>NVD</b>.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["chave", "Controle de acesso", "ver o que não devia"],
          ["switch", "Configuração insegura", "senha de fábrica ligada"],
          ["prego", "Cadeia de fornecimento", "peça de outro, com falha"],
        ],
      },
      {
        t: "Marcos trocou um número",
        jeito: "riscos",
        txt: "No endereço do site, Marcos trocou 10 por 11 e viu a matrícula de outra criança.",
        op: ["Quebra de controle de acesso", "Configuração insegura"],
        ok: 0,
        d: [
          "caminho",
          [
            ["caio", "Marcos"],
            ["=nº 11", "de outra família"],
          ],
        ],
        sim: "O site não conferiu se Marcos <b>podia</b> ver aquela matrícula.",
        nao: "Não é ajuste errado do servidor. Faltou conferir <b>quem pode ver</b>.",
      },
      {
        real: "sdlameaca",
        arte: liga(["design", LI, "imagina o ataque", VE]),
        por: "A modelagem de ameaças acontece no <b>design</b> e identifica os ataques possíveis.",
      },
      {
        real: "claspfase",
        arte: liga(["CLASP", LI, "ciclo todo", VE], ["no item", AM, "só testes", CO]),
        por: "A palavra <b>exclusivamente</b> denuncia: o CLASP cobre o <b>ciclo inteiro</b>.",
      },
      {
        real: "ownorma",
        arte: liga(["Top 10", LI, "guia", VE], ["norma", AM, "não é", CO]),
        por: "O Top 10 é documento de <b>conscientização</b>. Não é norma obrigatória.",
      },
    ],
    jeitos: {
      sdl: [
        [
          {
            t: "É como a cozinha limpa",
            txt: "Você lava as mãos <b>antes</b>, cuida do forno <b>durante</b> e guarda bem <b>depois</b>.",
            d: [
              "caminho",
              [
                ["ana", "antes"],
                ["padeiro", "durante"],
                ["bolo", "depois"],
              ],
            ],
          },
        ],
        [
          {
            t: "Já começou a escrever código?",
            txt: "Se não, é hora de <b>definir</b> o que proteger e <b>desenhar</b>.",
            bt: "E escrevendo?",
            d: ["frases", ["A matrícula <mark>pede login</mark>.", "requisito"]],
          },
          {
            t: "Verifique antes de entregar",
            txt: "Testes e revisão entram <b>antes</b> do lançamento.",
            bt: "E depois?",
            d: ["frases", ["Teste <mark>passou</mark>.", "verificação"]],
          },
          {
            t: "A resposta continua",
            txt: "Descobriu falha? Tem gente pronta para <b>corrigir</b>.",
            d: ["frases", ["Falha achada, <mark>correção enviada</mark>"]],
          },
        ],
      ],
      ameaca: [
        [
          {
            t: "É como planejar a porta da loja",
            txt: "Na <b>planta</b>, você já vê que a janela é baixa. Põe grade antes de construir.",
            d: ["muda", ["quadro", "Na planta", "janela baixa: risco"], ["loja", "Na obra", "já nasce com grade"]],
          },
        ],
        [
          {
            t: "O que alguém quer roubar?",
            txt: "Liste o que tem <b>valor</b>.",
            bt: "Por onde entraria?",
            d: ["frases", ["<mark>Endereço</mark> das famílias", "valioso"]],
          },
          {
            t: "Escolha a proteção",
            txt: "Para cada caminho, uma <b>defesa</b>.",
            d: ["frases", ["Entrada por senha fraca: <mark>segundo fator</mark>"]],
          },
        ],
      ],
      clasp: [
        [
          {
            t: "É como dividir a festa",
            txt: "Um cuida do bolo, outro da música. Cada um sabe a sua <b>tarefa</b>.",
            d: [
              "lista",
              ["padeiro", "Padeiro", "faz o bolo"],
              ["voz", "DJ", "cuida da música"],
              ["caio", "Porteiro", "confere a lista"],
            ],
          },
        ],
        [
          {
            t: "Qual é o seu papel?",
            txt: "O CLASP diz <b>o que fazer</b> em cada função.",
            bt: "Em que fase?",
            d: ["frases", ["Sou <mark>testador</mark>.", "testo a segurança"]],
          },
          {
            t: "Em todas",
            txt: "Dá para <b>encaixar</b> no processo que a empresa já tem.",
            d: ["frases", ["Projeto, código <mark>e</mark> teste"]],
          },
        ],
      ],
      top: [
        [
          {
            t: "É como a lista de golpes do bairro",
            txt: "O cartaz mostra os golpes mais comuns. <b>Alerta</b>, mas não obriga ninguém.",
            d: [
              "caminho",
              [
                ["quadro", "o cartaz"],
                ["olho", "fique atento"],
              ],
            ],
          },
        ],
        [
          {
            t: "É de quê?",
            txt: "De <b>aplicação web</b>: site, sistema no navegador.",
            bt: "É obrigatória?",
            d: ["frases", ["Riscos de <mark>sites</mark>"]],
          },
          {
            t: "Não obriga",
            txt: "E também não ensina <b>todo teste</b>: é só a lista dos principais riscos.",
            d: ["frases", ["<s>Norma obrigatória</s>"]],
          },
        ],
      ],
      riscos: [
        [
          {
            t: "É como três falhas do prédio",
            txt: "O morador abre a casa do vizinho. A senha do portão é a de fábrica. A fechadura tem defeito.",
            d: [
              "lista",
              ["chave", "Abre a casa do vizinho", "controle de acesso"],
              ["=1234", "Senha de fábrica", "configuração insegura"],
              ["prego", "Fechadura com defeito", "componente"],
            ],
          },
        ],
        [
          {
            t: "Viu o que não podia?",
            txt: "<b>Quebra de controle de acesso</b>.",
            bt: "E se é o ajuste?",
            d: ["frases", ["Vi a <mark>ficha de outro</mark>."]],
          },
          {
            t: "Ficou no padrão?",
            txt: "<b>Configuração insegura</b>.",
            bt: "E se a peça é de fora?",
            d: ["frases", ["Login <mark>admin</mark>, senha <mark>admin</mark>"]],
          },
          {
            t: "Peça com falha conhecida",
            txt: "Consulte as listas públicas de falhas, o <b>CVE</b> e o <b>NVD</b>, e atualize.",
            d: ["frases", ["Biblioteca <mark>antiga</mark>", "atualize"]],
          },
        ],
      ],
    },
    reais: {
      sdlameaca: { jeito: "ameaca" },
      claspfase: { jeito: "clasp" },
      ownorma: { jeito: "top" },
      owso: { jeito: "top" },
      owcomp: { jeito: "riscos" },
      owfinal: { jeito: "top", dicas: ["mitigação"] },
    },
    porques: {
      owso: "O foco é <b>aplicação web</b>, não sistema operacional.",
      owcomp:
        "<b>CVE</b> e <b>NVD</b> são listas públicas de falhas conhecidas. Acompanhá-las ajuda a trocar a peça com defeito.",
      owfinal: "A segurança entra em <b>todas as etapas</b>, não só no produto pronto.",
    },
  },

  {
    id: "conteiner",
    capa: [["pacote"], "aluna2"],
    nome: "O programa na marmita",
    depois: "fabrica",
    chaves: ["Segurança da informação|Segurança de contêineres: Docker, Kubernetes e execução"],
    revisao: ["ctkernelp", "kubmestre", "kubuma"],
    fontes: [
      ["Kubernetes, componentes", "https://kubernetes.io/pt-br/docs/concepts/overview/components/"],
      ["Docker, segurança do Docker Engine", "https://docs.docker.com/engine/security/"],
    ],
    passos: () => [
      {
        t: "Na máquina da Nina funcionava",
        blocos: [
          "<b>Contêiner</b> é um pacote com o programa e tudo de que ele precisa para rodar.",
          "A banca pergunta o que o contêiner divide com a máquina e quem faz o quê no Kubernetes.",
          "Kernel é o miolo do sistema operacional. Host é a máquina que hospeda.",
        ],
        bt: "Abrir a marmita",
      },
      {
        t: "Leva tudo, menos o miolo",
        jeito: "kernel",
        txt: "Nina põe o programa num <b>contêiner</b>, com as bibliotecas. O <b>Docker</b> é a ferramenta mais conhecida para isso. O contêiner <b>usa o kernel da máquina host</b>. A máquina virtual leva um sistema inteiro: o contêiner é <b>mais leve</b>.",
        bt: "E o isolamento?",
        d: [
          "compara",
          ["=app", "contêiner", "divide o kernel", "leve"],
          ["pc", "máquina virtual", "tem kernel próprio", "mais pesada"],
        ],
      },
      {
        t: "Separados, mas no mesmo prédio",
        jeito: "isola",
        txt: "O sistema separa um contêiner do outro, mas furar o <b>kernel</b> atinge todos. Nina usa <b>imagem</b> (o molde do contêiner) confiável, <b>sem root</b> (o usuário que pode tudo) e com poucas permissões.",
        bt: "E a porta de entrada?",
        d: [
          "lista",
          ["lupa", "Imagem confiável", "verificada antes de usar"],
          ["crach", "Sem root", "root é o dono de tudo"],
          ["olho", "Vigiar rodando", "segurança de execução"],
        ],
      },
      {
        t: "Porta publicada, porta aberta",
        jeito: "porta",
        txt: "<b>Porta</b> é a entrada numerada de um programa; <b>publicar</b> é abri-la para fora. Em 8080:80, a 8080 da máquina leva à 80 do contêiner, em <b>todos os endereços de rede</b> dela. Para uso só local, ponha <b>127.0.0.1</b> antes.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["roteador", "8080:80", "todos os endereços", "exposta"],
          ["pc", "127.0.0.1:8080:80", "a própria máquina", "só local"],
        ],
      },
      {
        t: "Nina publicou 8080:80",
        jeito: "porta",
        txt: "É um teste com dados de moradores, num computador ligado à rede do prédio.",
        op: ["Só ela acessa", "Outros podem acessar"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna2", "Nina publica"],
            ["tela", "o teste"],
          ],
        ],
        sim: "Sem endereço, a porta abre em <b>todas as redes</b> da máquina.",
        nao: "Para ficar só com ela, faltou escrever <b>127.0.0.1</b> antes da porta.",
      },
      {
        t: "Muitos contêineres? Um maestro",
        jeito: "kube",
        txt: "O <b>Kubernetes</b> organiza muitos contêineres. O <b>pod</b> agrupa um ou mais. O <b>nó</b> é a máquina que roda pods. Os nós formam o <b>cluster</b>.",
        bt: "Quem manda?",
        d: [
          "caminho",
          [
            ["=pod", "contêineres"],
            ["pc", "o nó"],
            ["grupo", "o cluster"],
          ],
        ],
      },
      {
        t: "Quem escolhe e quem cuida",
        jeito: "kubelet",
        txt: "O <b>plano de controle</b> (<i>control plane</i>, o nó mestre) comanda o cluster. Nele, o <b>scheduler</b> agenda: escolhe o nó de cada pod. Em <b>cada nó</b>, o <b>kubelet</b> é o agente que mantém os contêineres rodando.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["agenda", "scheduler", "escolhe o nó", "decide"],
          ["caio", "kubelet", "mantém o pod rodando", "em cada nó"],
        ],
      },
      {
        t: "Um contêiner parou no nó 3",
        jeito: "kubelet",
        txt: "O contêiner dos avisos parou no nó 3. Quem ali faz ele rodar de novo?",
        op: ["O kubelet do nó 3", "O scheduler"],
        ok: 0,
        d: [
          "caminho",
          [
            ["=pod", "parou"],
            ["pc", "nó 3"],
          ],
        ],
        sim: "Ele é o <b>agente do nó</b>: cuida do que roda ali.",
        nao: "O scheduler só <b>escolhe o nó</b>. Cuidar do que já está lá é do kubelet.",
      },
      {
        t: "O comando pode ter reserva",
        jeito: "plano",
        txt: "O plano de controle pode rodar em <b>várias máquinas</b>, e o cluster costuma ter <b>vários nós</b>. Se uma cair, os avisos continuam.",
        bt: "Ver as questões",
        d: [
          "compara",
          ["errado", "tudo em um só", "caiu, parou", "frágil"],
          ["certo", "espalhado", "outro assume", "resistente"],
        ],
      },
      {
        real: "ctkernel",
        arte: liga(["kernel", LI, "um para todos", VE], ["isolamento", AM, "separa", VE]),
        por: "Contêineres <b>compartilham o kernel</b> do host e são separados pelo próprio sistema.",
      },
      {
        real: "ctporta",
        arte: liga(["sem endereço", LI, "todos", VE], ["127.0.0.1", AM, "só local", VE]),
        por: "Sem endereço, vale para <b>todos os endereços</b> do host. Por isso o cuidado.",
      },
      {
        real: "kubagenda",
        arte: liga(["agendar", LI, "scheduler", VE], ["cuidar no nó", AM, "kubelet", VE]),
        por: "Quem agenda é o <b>scheduler</b>. O kubelet cuida dos contêineres no nó.",
      },
    ],
    jeitos: {
      kernel: [
        [
          {
            t: "É como a marmita no refeitório",
            txt: "Cada um leva a sua comida, mas todos usam o <b>mesmo fogão</b>. A máquina virtual levaria um fogão próprio.",
            d: [
              "compara",
              ["bolo", "marmita", "usa o fogão de lá", "contêiner"],
              ["loja", "cozinha inteira", "leva o fogão", "máquina virtual"],
            ],
          },
        ],
        [
          {
            t: "Tem sistema inteiro dentro?",
            txt: "Se tem, com kernel, é <b>máquina virtual</b>.",
            bt: "E se não tem?",
            d: ["frases", ["Windows dentro do Linux", "máquina virtual"]],
          },
          {
            t: "Usa o do host?",
            txt: "É <b>contêiner</b>: menor e mais rápido para iniciar.",
            d: ["frases", ["Só o app <mark>e suas bibliotecas</mark>", "contêiner"]],
          },
        ],
      ],
      isola: [
        [
          {
            t: "É como apartamentos",
            txt: "Cada um tem sua porta, mas o <b>alicerce</b> é o mesmo. Rachou o alicerce, todos sofrem.",
            d: [
              "caminho",
              [
                ["=apto 1", "separado"],
                ["=alicerce", "de todos"],
                ["=apto 2", "separado"],
              ],
            ],
          },
        ],
        [
          {
            t: "De onde veio a imagem?",
            txt: "Imagem é o <b>molde</b> do contêiner. Use molde de fonte confiável.",
            bt: "Que poder ele tem?",
            d: ["frases", ["Imagem de <s>site estranho</s>"]],
          },
          {
            t: "Dê o mínimo",
            txt: "Sem <b>root</b>, o usuário que pode tudo.",
            bt: "E enquanto roda?",
            d: ["frases", ["Rodar como <mark>usuário comum</mark>"]],
          },
          {
            t: "Vigie",
            txt: "Programa estranho iniciou no contêiner? É sinal de <b>ataque</b>.",
            d: ["frases", ["O site abriu <mark>um terminal</mark>?", "alerta"]],
          },
        ],
      ],
      porta: [
        [
          {
            t: "É como o balcão da padaria",
            txt: "Balcão virado para a <b>rua</b> atende qualquer um. Virado para dentro, só a equipe.",
            d: [
              "compara",
              ["loja", "para a rua", "qualquer pessoa", "exposta"],
              ["padeiro", "para dentro", "só a equipe", "local"],
            ],
          },
        ],
        [
          {
            t: "Tem endereço antes da porta?",
            txt: "Se não tem, abre em <b>todas as redes</b>.",
            bt: "E se for 127.0.0.1?",
            d: ["frases", ["<mark>8080</mark>:80", "aberta"]],
          },
          {
            t: "Só a própria máquina",
            txt: "<b>127.0.0.1</b> quer dizer “eu mesmo”.",
            d: ["frases", ["<mark>127.0.0.1</mark>:8080:80", "local"]],
          },
        ],
      ],
      kube: [
        [
          {
            t: "É como uma rede de padarias",
            txt: "A <b>caixa</b> leva os bolos. A <b>loja</b> recebe caixas. A <b>rede</b> tem várias lojas.",
            d: [
              "caminho",
              [
                ["bolo", "a caixa"],
                ["loja", "a loja"],
                ["grupo", "a rede"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que roda junto?",
            txt: "Um ou mais contêineres em um <b>pod</b>.",
            bt: "Onde?",
            d: ["frases", ["Site + ajudante", "um pod"]],
          },
          {
            t: "Em um nó",
            txt: "Vários nós juntos: <b>cluster</b>.",
            d: ["frases", ["Nó 1, nó 2, nó 3", "cluster"]],
          },
        ],
      ],
      kubelet: [
        [
          {
            t: "É como o escritório e o gerente",
            txt: "O escritório <b>escolhe</b> a loja. O gerente <b>cuida</b> dela no dia a dia.",
            d: [
              "compara",
              ["agenda", "escritório", "escolhe a loja", "scheduler"],
              ["ana", "gerente", "cuida da loja", "kubelet"],
            ],
          },
        ],
        [
          {
            t: "É escolher onde?",
            txt: "<b>Scheduler</b>, no plano de controle.",
            bt: "E se já está no lugar?",
            d: ["frases", ["Vai para o <mark>nó 2</mark>.", "scheduler"]],
          },
          {
            t: "É manter rodando?",
            txt: "<b>Kubelet</b>, em cada nó.",
            d: ["frases", ["Caiu, <mark>sobe de novo</mark>.", "kubelet"]],
          },
        ],
      ],
      plano: [
        [
          {
            t: "É como ter dois padeiros",
            txt: "Se um falta, o outro abre a loja.",
            d: [
              "compara",
              ["padeiro", "um só", "faltou, fechou", "frágil"],
              ["grupo", "vários", "outro abre", "seguro"],
            ],
          },
        ],
        [
          {
            t: "O que acontece se cair um?",
            txt: "Com só uma máquina, <b>para tudo</b>.",
            bt: "E com várias?",
            d: ["frases", ["Um plano de controle", "risco"]],
          },
          {
            t: "Outra assume",
            txt: "Em produção, o normal é <b>espalhar</b>.",
            d: ["frases", ["Três máquinas", "<mark>continua</mark>"]],
          },
        ],
      ],
    },
    reais: {
      ctkernel: { jeito: "kernel", dicas: ["hospedeiro"] },
      ctporta: { jeito: "porta", dicas: ["bind"] },
      kubagenda: { jeito: "kubelet" },
      ctkernelp: { jeito: "kernel" },
      kubmestre: { jeito: "kubelet" },
      kubuma: { jeito: "plano", dicas: ["cluster"] },
    },
    porques: {
      ctkernelp: "Ele <b>não tem kernel próprio</b>: usa o do host.",
      kubmestre: "O kubelet roda <b>em cada nó</b>. No plano de controle ficam scheduler, API server e outros.",
      kubuma: "Normalmente são <b>várias máquinas</b> e vários nós, para aguentar falhas.",
    },
  },

  {
    id: "pistas",
    capa: [["lupa"], "aluna1", "golpista"],
    nome: "À vista de todos",
    depois: "conteiner",
    chaves: ["Segurança da informação|OSINT", "Segurança da informação|Esteganografia"],
    revisao: ["t_osinvasao", "t_estegcripto", "t_osverifica"],
    fontes: [
      ["OSINT", "https://pt.wikipedia.org/wiki/OSINT"],
      ["Esteganografia", "https://pt.wikipedia.org/wiki/Esteganografia"],
    ],
    nota: "Há poucas questões reais destes dois assuntos no banco. Por isso esta aula tem mais frases de treino.",
    passos: () => [
      {
        t: "Tudo isso estava na internet",
        blocos: [
          "<b>OSINT</b> é juntar informação pública. <b>Esteganografia</b> é esconder uma mensagem dentro de outra coisa.",
          "A banca confunde OSINT com invasão e esteganografia com criptografia.",
          "Criptografia embaralha a mensagem: quem vê não entende.",
        ],
        bt: "Procurar pistas",
      },
      {
        t: "Público, sem invadir",
        jeito: "osint",
        txt: "Lia procura como um estranho: jornal, rede social, registro. É <b>OSINT</b>, inteligência de <b>fontes abertas</b>. Se precisou <b>invadir</b> ou furar senha, não é OSINT.",
        bt: "E é tudo verdade?",
        d: [
          "compara",
          ["lupa+ok", "post público", "qualquer um vê", "OSINT"],
          ["golpista+x", "e-mail invadido", "furou a senha", "crime"],
        ],
      },
      {
        t: "Público não quer dizer verdadeiro",
        jeito: "verifica",
        txt: "Antes de concluir, Lia <b>confere</b>: a fonte é boa? A data bate? Outra fonte confirma? Uma foto antiga pode parecer de hoje. É o maior desafio.",
        bt: "E quem usa isso?",
        d: [
          "caminho",
          [
            ["lupa", "acha"],
            ["olho", "confere"],
            ["certo", "usa"],
          ],
        ],
      },
      {
        t: "Serve ao bem e ao mal",
        jeito: "uso",
        txt: "Lia usa para ver <b>o que a empresa expõe</b>. O golpista usa para <b>preparar o golpe</b>. O dado público também segue a <b>LGPD</b>.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["aluna", "defesa", "descobre o que vazou", "corrige"],
          ["golpista", "ataque", "sabe o nome do chefe", "engana"],
        ],
      },
      {
        t: "O golpista leu a rede social",
        jeito: "osint",
        txt: "Ele viu no perfil aberto de Paulo que o chefe viajaria na sexta.",
        op: ["Usou fonte aberta", "Invadiu a conta"],
        ok: 0,
        d: [
          "caminho",
          [
            ["fone", "perfil aberto"],
            ["golpista", "o golpista"],
          ],
        ],
        sim: "O perfil era <b>público</b>. Não precisou invadir.",
        nao: "Ninguém furou senha: a informação estava <b>aberta</b>. Isso é OSINT, usado para o mal.",
      },
      {
        t: "Esconder que existe",
        jeito: "esteg",
        txt: "A <b>esteganografia</b> esconde a <b>existência</b> da mensagem: dentro de foto, som ou texto. A criptografia não esconde: ela <b>embaralha</b>.",
        bt: "Como cabe em uma foto?",
        d: [
          "compara",
          ["quadro", "esteganografia", "ninguém percebe", "esconde"],
          ["cad", "criptografia", "vê, mas não lê", "embaralha"],
        ],
      },
      {
        t: "Um tiquinho de cada ponto",
        jeito: "bit",
        txt: "A foto é feita de pontos, os <b>pixels</b>, guardados em <b>bytes</b>: grupos de 8 <b>bits</b> (0 ou 1). Trocar o último, o <b>bit menos significativo</b>, quase não muda a cor. Juntando muitos, cabe um texto.",
        bt: "Agora eu tento",
        d: ["muda", ["=…1010", "Cor original", "azul"], ["=…1011", "Último bit trocado", "azul, igual ao olho"]],
      },
      {
        t: "A foto da praia tem um recado",
        jeito: "esteg",
        txt: "Quem olha vê só a praia. Um texto vai misturado aos pontos da imagem.",
        op: ["Criptografia", "Esteganografia"],
        ok: 1,
        d: [
          "caminho",
          [
            ["quadro", "a foto"],
            ["olho", "quem olha"],
          ],
        ],
        sim: "A mensagem está <b>escondida</b>: ninguém nota que existe.",
        nao: "Na criptografia, você veria um texto embaralhado. Aqui <b>não se vê recado nenhum</b>.",
      },
      {
        real: "osauth",
        arte: liga(["achar", LI, "fácil", VE], ["conferir", AM, "desafio", VE]),
        por: "Achar é fácil. <b>Conferir</b> se é autêntico e preciso é o desafio.",
      },
      {
        real: "estegbit",
        arte: liga(["imagem", LI, "parece normal", VE], ["último bit", AM, "leva o recado", VE]),
        por: "É a técnica descrita: usa o <b>bit menos significativo</b> para esconder a mensagem na imagem.",
      },
      {
        real: "t_osleg",
        arte: liga(["aberto", LI, "OSINT", VE], ["invadido", AM, "não é", CO]),
        por: "OSINT usa só o que está <b>aberto</b>. Invadir é outra coisa.",
      },
    ],
    jeitos: {
      osint: [
        [
          {
            t: "É como olhar a vitrine",
            txt: "Olhar da <b>calçada</b> todo mundo pode. Entrar pela janela, não.",
            d: [
              "compara",
              ["olho+ok", "da calçada", "todos veem", "aberto"],
              ["golpista+x", "pela janela", "entrou escondido", "invasão"],
            ],
          },
        ],
        [
          {
            t: "Qualquer um consegue ver?",
            txt: "Então é <b>fonte aberta</b>. Pode ser grátis ou paga.",
            bt: "E se pediu senha dos outros?",
            d: ["frases", ["Notícia, mapa, <mark>perfil aberto</mark>"]],
          },
          {
            t: "Passou do limite",
            txt: "Senha furada e sistema invadido <b>não são</b> OSINT.",
            d: ["frases", ["<s>Li o e-mail dela</s>"]],
          },
        ],
      ],
      verifica: [
        [
          {
            t: "É como a fofoca do bairro",
            txt: "Uma pessoa contou. Antes de repetir, você <b>pergunta a outra</b>.",
            d: [
              "caminho",
              [
                ["voz", "ouviu"],
                ["voz", "confirmou"],
                ["certo", "confia"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem publicou?",
            txt: "Veja se a fonte é <b>conhecida</b> e se estava lá.",
            bt: "E quando?",
            d: ["frases", ["Perfil criado <mark>ontem</mark>?", "desconfie"]],
          },
          {
            t: "Confirme em outra fonte",
            txt: "Duas fontes <b>independentes</b> valem mais.",
            d: ["frases", ["O jornal <mark>e</mark> o site oficial dizem"]],
          },
        ],
      ],
      uso: [
        [
          {
            t: "É como o mapa da cidade",
            txt: "O turista usa para passear. O ladrão, para fugir. O <b>mapa é o mesmo</b>.",
            d: [
              "compara",
              ["beto", "turista", "passeia", "bom uso"],
              ["golpista", "ladrão", "planeja a fuga", "mau uso"],
            ],
          },
        ],
        [
          {
            t: "O que a sua empresa mostra?",
            txt: "Procure o <b>próprio nome</b>.",
            bt: "Achou demais?",
            d: ["frases", ["Lista de <mark>e-mails</mark> no site", "prato cheio"]],
          },
          {
            t: "Tire o que sobra",
            txt: "Menos exposição, <b>menos golpe</b>.",
            d: ["frases", ["<s>Celular do chefe</s> no site"]],
          },
        ],
      ],
      esteg: [
        [
          {
            t: "É como a tinta invisível",
            txt: "A carta parece comum. No código secreto, você <b>vê que há segredo</b>.",
            d: [
              "compara",
              ["doc", "tinta invisível", "parece uma carta", "escondida"],
              ["=X7#Q", "código secreto", "dá para ver", "embaralhada"],
            ],
          },
        ],
        [
          {
            t: "Dá para notar que há mensagem?",
            txt: "Se não dá, é <b>esteganografia</b>.",
            bt: "E se dá, mas não se lê?",
            d: ["frases", ["Só uma <mark>foto da praia</mark>"]],
          },
          {
            t: "Criptografia",
            txt: "E dá para <b>usar as duas juntas</b>.",
            d: ["frases", ["<mark>X7#Q@9</mark>", "embaralhada"]],
          },
        ],
      ],
      bit: [
        [
          {
            t: "É como um grão de sal na sopa",
            txt: "Um grão a mais <b>ninguém sente</b>. Mil pratos levam mil grãos de recado.",
            d: ["muda", ["bolo", "Receita normal", "gosto igual"], ["bolo", "Um grão a mais", "gosto igual"]],
          },
        ],
        [
          {
            t: "O que é o último bit?",
            txt: "O que <b>menos pesa</b> no número.",
            bt: "O olho percebe?",
            d: ["frases", ["200 vira <mark>201</mark>", "quase nada"]],
          },
          {
            t: "Muitos pontos, um texto",
            txt: "Cada ponto leva um pedacinho. Quem sabe, <b>junta tudo</b>.",
            d: ["frases", ["0 1 0 0 0 0 0 1 = <mark>A</mark>"]],
          },
        ],
      ],
    },
    reais: {
      osauth: { jeito: "verifica" },
      estegbit: { jeito: "bit" },
      t_osleg: { jeito: "osint" },
      t_osinvasao: { jeito: "uso" },
      t_estegcripto: { jeito: "esteg" },
      t_osverifica: { jeito: "verifica" },
    },
    porques: {
      t_osinvasao: "A empresa também usa, para saber <b>o que está exposto</b> e corrigir.",
      t_estegcripto:
        "Está trocado: a <b>esteganografia</b> esconde a existência; a <b>criptografia</b> embaralha o conteúdo.",
      t_osverifica: "Ser público <b>não garante</b> que seja verdade. É preciso conferir.",
    },
  },

  {
    id: "prova",
    capa: [["chaveusb", "lupa"], "aluna2"],
    nome: "A prova não pode se perder",
    depois: "pistas",
    chaves: ["Segurança da informação|Coleta de evidências digitais", "Segurança da informação|Cadeia de custódia"],
    revisao: ["custmeta", "custexcl", "custcripto"],
    fontes: [
      ["Código de Processo Penal, arts. 158-A a 158-F", "https://www.projuris.com.br/cpp/art-158-ao-art-184-do-cpp/"],
      ["RFC 3227, coleta e guarda de evidências", "https://www.rfc-editor.org/rfc/rfc3227"],
    ],
    passos: () => [
      {
        t: "Invadiram o servidor do órgão",
        blocos: [
          "É recolher a prova digital e <b>registrar cada mão</b> por onde ela passou.",
          "A banca troca a ordem das etapas e diz que só vale para sangue e DNA.",
          "Vestígio é qualquer sinal ligado ao crime, até um arquivo.",
        ],
        bt: "Chamar a perita",
      },
      {
        t: "Identificar e isolar",
        jeito: "isolar",
        txt: "A perita Sônia chega. Antes de coletar, <b>identifique</b> o que pode ser prova e <b>isole</b> o ambiente, para ninguém mexer. Mexer sem cuidado altera o vestígio.",
        bt: "O que coletar antes?",
        d: [
          "caminho",
          [
            ["lupa", "identifica"],
            ["extintor", "isola"],
            ["env", "coleta"],
          ],
        ],
      },
      {
        t: "O que some primeiro vem primeiro",
        jeito: "volatil",
        txt: "A <b>memória</b> some ao desligar. O <b>disco</b> fica. Por isso se coleta do <b>mais volátil</b> (o que some primeiro) para o menos volátil.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["=memória", "some logo", "desligou, perdeu", "coleta antes"],
          ["banco", "disco", "fica guardado", "continua lá"],
        ],
      },
      {
        t: "O computador está ligado",
        jeito: "volatil",
        txt: "Sônia precisa guardar o disco e o que está na memória do computador invadido.",
        op: ["Começa pelo disco", "Começa pela memória"],
        ok: 1,
        d: [
          "caminho",
          [
            ["aluna2", "Sônia"],
            ["pc", "ainda ligado"],
          ],
        ],
        sim: "A memória é <b>volátil</b>: some se desligar.",
        nao: "O disco espera. A <b>memória não</b>: se a luz cair, ela se perde.",
      },
      {
        t: "Cópia igual e impressão digital",
        jeito: "hash",
        txt: "Sônia trabalha na <b>cópia bit a bit</b>, nunca no original. O <b>hash</b> é um código calculado do conteúdo: mudou um bit, muda o código.",
        bt: "Onde ficam os vestígios?",
        d: [
          "caminho",
          [
            ["banco", "original"],
            ["digital", "mesmo hash"],
            ["banco", "cópia"],
          ],
        ],
      },
      {
        t: "Onde procurar",
        jeito: "onde",
        txt: "Em <b>logs</b> (o que o sistema anota), na <b>memória</b> e nos <b>metadados</b> (autor, data do arquivo). Até com criptografia <b>ponta a ponta</b>, em que só quem envia e quem recebe leem, sobra rastro: horários, contatos.",
        bt: "E o caminho da prova?",
        d: [
          "lista",
          ["caderno", "Logs", "o que o sistema anotou"],
          ["=memória", "Memória", "o que rodava na hora"],
          ["doc", "Metadados", "autor, data, aparelho"],
        ],
      },
      {
        t: "O diário da prova",
        jeito: "cadeia",
        txt: "<b>Custódia</b> é guarda. A <b>cadeia de custódia</b> registra quem pegou, quando e para quê, do <b>reconhecimento ao descarte</b>. Vale para <b>todo vestígio</b> e cabe a <b>todos que o manuseiam</b>.",
        bt: "Quais são os passos?",
        d: [
          "caminho",
          [
            ["olho", "reconhece"],
            ["caderno", "registra"],
            ["lixeira", "descarta"],
          ],
        ],
      },
      {
        t: "São dez passos nesta ordem",
        jeito: "dez",
        txt: "Começa na <b>preservação do local</b>. O transporte já é o <b>sexto</b> passo.",
        bt: "Agora eu tento",
        d: [
          "lista",
          ["=1 a 3", "Ver e proteger", "reconhecer, isolar, fixar"],
          ["=4 a 6", "Levar", "coletar, embalar, transportar"],
          ["=7 e 8", "Examinar", "receber, processar"],
          ["=9 e 10", "Guardar", "armazenar, descartar"],
        ],
      },
      {
        t: "Um pen drive sem registro",
        jeito: "cadeia",
        txt: "O pen drive foi recolhido na sexta. Ninguém anotou com quem ele ficou no fim de semana.",
        op: ["Tudo certo", "Falhou a cadeia"],
        ok: 1,
        d: [
          "caminho",
          [
            ["chaveusb", "sexta"],
            ["chaveusb", "segunda"],
          ],
        ],
        sim: "Sem registro, não se sabe se alguém <b>trocou ou mexeu</b> no pen drive.",
        nao: "O pen drive chegou, mas falta saber <b>com quem esteve</b>. A cadeia falhou.",
      },
      {
        real: "custisola",
        arte: liga(["isola", LI, "antes", VE], ["coleta", AM, "depois", VE]),
        por: "Primeiro identifica e <b>isola</b>, depois coleta. Assim a prova não muda.",
      },
      {
        real: "custbio",
        arte: liga(["todo vestígio", LI, "entra", VE], ["só biológico", AM, "falso", CO]),
        por: "Vale para <b>todo vestígio</b>, também o digital. “Apenas” estraga o item.",
      },
      {
        real: "custtransp",
        arte: liga(["começo", LI, "no local", VE], ["transporte", AM, "sexto passo", VE]),
        por: "Começa na <b>preservação do local</b> ou quando se acha o vestígio, não no transporte.",
      },
    ],
    jeitos: {
      isolar: [
        [
          {
            t: "É como o vaso quebrado",
            txt: "Antes de varrer, você <b>fecha a sala</b> e olha. Varreu, perdeu a pista.",
            d: [
              "caminho",
              [
                ["olho", "olha"],
                ["=fechado", "isola"],
                ["lupa", "recolhe"],
              ],
            ],
          },
        ],
        [
          {
            t: "Já sabe o que é prova?",
            txt: "<b>Identifique</b> as máquinas e arquivos.",
            bt: "E agora?",
            d: ["frases", ["<mark>Este</mark> servidor foi invadido"]],
          },
          {
            t: "Ninguém mexe",
            txt: "Isole da rede e das <b>pessoas</b>.",
            d: ["frases", ["Tire da rede, <mark>sem apagar nada</mark>"]],
          },
        ],
      ],
      volatil: [
        [
          {
            t: "É como o sorvete e a lata",
            txt: "Na mudança, o <b>sorvete</b> vai primeiro: derrete. A lata espera.",
            d: ["compara", ["bolo", "sorvete", "derrete", "primeiro"], ["=lata", "conserva", "dura anos", "depois"]],
          },
        ],
        [
          {
            t: "Some se desligar?",
            txt: "<b>Volátil</b>: memória, conexões abertas, programas rodando.",
            bt: "E se não some?",
            d: ["frases", ["Conexão <mark>aberta agora</mark>", "volátil"]],
          },
          {
            t: "Pode esperar",
            txt: "Disco e cópia de segurança ficam para <b>depois</b>.",
            d: ["frases", ["Arquivo no <mark>disco</mark>", "menos volátil"]],
          },
        ],
      ],
      hash: [
        [
          {
            t: "É como o lacre numerado",
            txt: "Se o número do lacre <b>é o mesmo</b>, ninguém abriu.",
            d: [
              "compara",
              ["cad+ok", "lacre 4821", "saiu e chegou igual", "íntegro"],
              ["cad+x", "lacre 9090", "mudou no caminho", "violado"],
            ],
          },
        ],
        [
          {
            t: "Calcule antes e depois",
            txt: "Os dois códigos são <b>iguais</b>? Nada mudou.",
            bt: "E se forem diferentes?",
            d: ["frases", ["a3f9 = <mark>a3f9</mark>", "igual"]],
          },
          {
            t: "Algo mudou",
            txt: "Basta <b>uma vírgula</b> diferente.",
            d: ["frases", ["a3f9 e <s>77c1</s>", "diferente"]],
          },
        ],
      ],
      onde: [
        [
          {
            t: "É como a casa depois da festa",
            txt: "A louça, a lista de convidados e o lixo <b>contam a história</b>.",
            d: [
              "lista",
              ["agenda", "Lista de convidados", "os logs"],
              ["bolo", "O que está na mesa", "a memória"],
              ["=etiqueta", "Etiqueta do presente", "os metadados"],
            ],
          },
        ],
        [
          {
            t: "O arquivo diz algo de si?",
            txt: "<b>Metadados</b>: uma foto guarda data e aparelho.",
            bt: "E está criptografado?",
            d: ["frases", ["Foto feita <mark>às 14h</mark>"]],
          },
          {
            t: "Sempre sobra rastro",
            txt: "Horário, contato, cópia no <b>aparelho</b>.",
            d: ["frases", ["Falou com Léo <mark>às 22h</mark>"]],
          },
        ],
      ],
      cadeia: [
        [
          {
            t: "É como o pacote rastreado",
            txt: "Você vê <b>cada parada</b>: saiu, chegou, entregou. Se faltar uma, desconfia.",
            d: [
              "caminho",
              [
                ["env", "saiu"],
                ["carro", "a caminho"],
                ["certo", "entregue"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem pegou?",
            txt: "Nome, data e <b>motivo</b>, toda vez.",
            bt: "Vale para qual vestígio?",
            d: ["frases", ["<mark>Léo, 10h</mark>, levou para exame"]],
          },
          {
            t: "Para todos",
            txt: "Sangue, faca, celular, <b>arquivo</b>.",
            bt: "Até quando?",
            d: ["frases", ["Pen drive <mark>também</mark>"]],
          },
          {
            t: "Até o descarte",
            txt: "E todos que tocam <b>respondem</b> pelo cuidado.",
            d: ["frases", ["Do achado <mark>ao descarte</mark>"]],
          },
        ],
      ],
      dez: [
        [
          {
            t: "É como a encomenda de bolo",
            txt: "Ver o pedido, proteger, embalar, levar, entregar, usar, <b>guardar a nota</b>.",
            d: [
              "caminho",
              [
                ["olho", "vê"],
                ["env", "leva"],
                ["agenda", "guarda"],
              ],
            ],
          },
        ],
        [
          {
            t: "Ainda no local?",
            txt: "Reconhecer, isolar, <b>fixar</b>, que é descrever e fotografar, e coletar.",
            bt: "E depois?",
            d: ["frases", ["Foto da mesa <mark>antes de mexer</mark>", "fixação"]],
          },
          {
            t: "No caminho",
            txt: "Acondicionar, que é <b>embalar com lacre</b>, e transportar.",
            bt: "E no laboratório?",
            d: ["frases", ["Cada peça <mark>em seu saco</mark>"]],
          },
          {
            t: "Recebe e examina",
            txt: "Depois <b>armazena</b> e só no fim <b>descarta</b>.",
            d: ["frases", ["Laudo pronto, <mark>material guardado</mark>"]],
          },
        ],
      ],
    },
    reais: {
      custisola: { jeito: "isolar" },
      custbio: { jeito: "cadeia" },
      custtransp: { jeito: "dez", dicas: ["criminalística"] },
      custmeta: { jeito: "onde", dicas: ["artefatos"] },
      custexcl: { jeito: "cadeia" },
      custcripto: { jeito: "onde" },
    },
    porques: {
      custmeta: "Os três são lugares certos para procurar: <b>metadados, logs e memória</b>.",
      custexcl:
        "O período está certo. O erro é <b>exclusiva</b>: todos que manuseiam o vestígio têm responsabilidade.",
      custcripto: "Ela protege o conteúdo no caminho. Ainda sobram <b>rastros</b> no aparelho e nos registros.",
    },
  },

  {
    id: "iso",
    capa: [["doc", "escudo"], "aluna1"],
    nome: "O selo de segurança",
    depois: "prova",
    chaves: ["Segurança da informação|ISO 27001:2022", "Segurança da informação|ISO 27002:2022"],
    revisao: ["isodire", "isodono", "isotemas"],
    fontes: [
      ["ISO/IEC 27001, resumo e histórico", "https://en.wikipedia.org/wiki/ISO/IEC_27001"],
      [
        "O que mudou na ISO/IEC 27002:2022",
        "https://cloudsecurityalliance.org/blog/2022/02/23/iso-iec-27002-2022-understanding-the-update",
      ],
    ],
    nota: "A norma completa é paga. Esta aula segue os resumos abertos acima e as questões reais do Cebraspe.",
    passos: () => [
      {
        t: "Um cliente grande pediu o selo",
        blocos: [
          "São duas normas: uma diz <b>o que é exigido</b> e a outra <b>ensina como fazer</b>.",
          "Quase toda prova de TI tem um item sobre elas.",
          "Controle é uma medida que diminui o risco, como senha ou câmera.",
        ],
        bt: "Separar as duas",
      },
      {
        t: "Uma exige, a outra orienta",
        jeito: "duas",
        txt: "A <b>27001</b> traz <b>requisitos</b> (exigências) do <b>SGSI</b>, o sistema de gestão da segurança da informação: as regras e rotinas para cuidar dela. E dá <b>certificado</b>. A <b>27002</b> dá <b>diretrizes</b>: um guia de controles.",
        bt: "Agora eu tento",
        d: ["compara", ["crach", "27001", "requisitos", "certifica"], ["caderno", "27002", "diretrizes", "orienta"]],
      },
      {
        t: "Teresa quer o certificado",
        jeito: "duas",
        txt: "O hospital quer um certificado de que o laboratório de Teresa gere a segurança pela norma.",
        op: ["27001", "27002"],
        ok: 0,
        d: [
          "caminho",
          [
            ["aluna", "Teresa"],
            ["crach", "o selo"],
            ["hospital", "o hospital"],
          ],
        ],
        sim: "Ela tem os <b>requisitos</b>, e é por ela que se certifica.",
        nao: "A 27002 é o guia de apoio. O certificado vem da norma de <b>requisitos</b>.",
      },
      {
        t: "Sem avaliar risco, não vale",
        jeito: "risco",
        txt: "A 27001 <b>obriga</b> a <b>avaliar os riscos</b>: o que pode dar errado, a chance, o estrago. Depois vem o <b>tratamento</b> (reduzir, evitar, dividir ou aceitar), escrito num plano. Copiar todos os controles não substitui isso.",
        bt: "E depois da avaliação?",
        d: [
          "caminho",
          [
            ["lupa", "avalia"],
            ["escudo", "trata"],
            ["olho", "revisa"],
          ],
        ],
      },
      {
        t: "Por que este e não aquele?",
        jeito: "soa",
        txt: "Teresa registra na <b>declaração de aplicabilidade</b> os controles <b>adotados e excluídos</b>, com o <b>motivo</b> de cada decisão.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["certo", "cópia", "há exames guardados", "adotada"],
          ["errado", "sala-cofre", "não há servidor ali", "excluída"],
        ],
      },
      {
        t: "Posso deixar um controle de fora?",
        jeito: "soa",
        txt: "O laboratório não desenvolve sistemas, e o controle de código seguro não se aplica.",
        op: ["Pode, explicando", "Não pode"],
        ok: 0,
        d: [
          "caminho",
          [
            ["aluna", "Teresa"],
            ["doc", "a declaração"],
          ],
        ],
        sim: "Pode, desde que a exclusão tenha <b>justificativa</b> escrita.",
        nao: "A norma não exige todos. Exige <b>justificar</b> o que ficou de fora.",
      },
      {
        t: "Quem é dono do risco",
        jeito: "dono",
        txt: "O plano de tratamento e o <b>risco residual</b>, o que sobra, são aprovados pelo <b>proprietário do risco</b>: quem responde por ele no laboratório. A norma não dá isso à <b>alta direção</b>, a chefia máxima.",
        bt: "E os controles?",
        d: [
          "caminho",
          [
            ["=risco", "antes"],
            ["escudo", "tratou"],
            ["aluna", "o dono aceita"],
          ],
          "sobrou um pouco",
        ],
      },
      {
        t: "93 controles em 4 temas",
        jeito: "temas",
        txt: "Em 2022 são <b>93 controles</b> (eram 114), em quatro temas. Política: <b>organizacional</b>. Trabalho remoto: <b>pessoas</b>. Mídias, como pen drive: <b>físico</b>. Restringir acesso à informação: <b>tecnológico</b>.",
        bt: "Ver as questões",
        d: [
          "lista",
          ["caderno", "Organizacionais: 37", "política de segurança"],
          ["grupo", "Pessoas: 8", "trabalho remoto, seleção"],
          ["cad", "Físicos: 14", "mídias, câmeras, portas"],
          ["pc", "Tecnológicos: 34", "restringir acesso, cópia"],
        ],
      },
      {
        real: "isocert",
        arte: liga(["27001", LI, "requisitos", VE], ["certificado", AM, "pela 27001", VE]),
        por: "A 27001 traz os <b>requisitos</b> do SGSI e serve para <b>certificar</b>.",
      },
      {
        real: "isosoa",
        arte: liga(["adotou", LI, "motivo", VE], ["excluiu", AM, "motivo", VE]),
        por: "Adotados, excluídos e motivos: é a <b>declaração de aplicabilidade</b>.",
      },
      {
        real: "isorisco",
        arte: liga(["risco", LI, "sempre avalia", VE], ["copiar tudo", AM, "não basta", CO]),
        por: "A avaliação de riscos é <b>obrigatória</b>. Adotar tudo da 27002 não a substitui.",
      },
    ],
    jeitos: {
      duas: [
        [
          {
            t: "É como a vigilância e a receita",
            txt: "A <b>regra</b> diz o que a cozinha precisa ter. O <b>livro</b> ensina a fazer.",
            d: [
              "compara",
              ["crach", "regra", "precisa ter pia", "27001"],
              ["caderno", "livro", "como lavar bem", "27002"],
            ],
          },
        ],
        [
          {
            t: "O texto exige?",
            txt: "Diz o que a organização <b>deve</b>: 27001.",
            bt: "E se sugere?",
            d: ["frases", ["A organização <mark>deve</mark> avaliar", "27001"]],
          },
          {
            t: "Se orienta, é o guia",
            txt: "A 27002 usa <b>“convém que”</b>.",
            d: ["frases", ["<mark>Convém que</mark> haja processo", "27002"]],
          },
        ],
      ],
      risco: [
        [
          {
            t: "É como o remédio",
            txt: "Tomar <b>todos</b> os remédios da farmácia não troca a consulta.",
            d: [
              "caminho",
              [
                ["lupa", "consulta"],
                ["doc", "receita"],
                ["coracao", "melhora"],
              ],
            ],
          },
        ],
        [
          {
            t: "O que pode dar errado?",
            txt: "Liste o risco, a <b>chance</b> e o <b>estrago</b>.",
            bt: "E depois?",
            d: ["frases", ["Vazar cliente: <mark>provável e grave</mark>"]],
          },
          {
            t: "Escolha o tratamento",
            txt: "Reduzir, evitar, dividir ou <b>aceitar</b>.",
            d: ["frases", ["Pôr senha", "<mark>reduz</mark>"]],
          },
        ],
      ],
      soa: [
        [
          {
            t: "É como a lista da mala",
            txt: "Casaco: <b>levo</b>, está frio. Sunga: <b>não levo</b>, não tem praia.",
            d: [
              "compara",
              ["certo", "casaco", "está frio", "levo"],
              ["errado", "sunga", "não tem praia", "não levo"],
            ],
          },
        ],
        [
          {
            t: "O controle foi escolhido?",
            txt: "Anote <b>por quê</b>.",
            bt: "E o que não foi?",
            d: ["frases", ["Cópia: <mark>há exames</mark>"]],
          },
          {
            t: "Também leva motivo",
            txt: "Ficar em silêncio <b>não vale</b>.",
            d: ["frases", ["Fora: <mark>não programamos</mark>"]],
          },
        ],
      ],
      dono: [
        [
          {
            t: "É como o guarda-chuva",
            txt: "Saiu com ele, mas ainda pode molhar o pé. <b>Você</b> decide se aceita.",
            d: [
              "muda",
              ["caioTriste", "Sem proteção", "molha tudo"],
              ["caio", "Com guarda-chuva", "só o pé: risco residual"],
            ],
          },
        ],
        [
          {
            t: "O que sobrou?",
            txt: "Nenhuma proteção zera: isso é o <b>residual</b>.",
            bt: "Quem aceita?",
            d: ["frases", ["Ainda pode <mark>faltar luz</mark>"]],
          },
          {
            t: "O dono do risco",
            txt: "Quem tem <b>autoridade</b> e responde por aquele risco.",
            d: ["frases", ["Exames: <mark>chefe da coleta</mark>"]],
          },
        ],
      ],
      temas: [
        [
          {
            t: "É como arrumar a padaria",
            txt: "Papelada, equipe, prédio e máquinas: cada coisa em sua <b>gaveta</b>.",
            d: [
              "lista",
              ["caderno", "Papelada", "organizacional"],
              ["grupo", "Equipe", "pessoas"],
              ["loja", "Prédio", "físico"],
              ["pc", "Computadores", "tecnológico"],
            ],
          },
        ],
        [
          {
            t: "É regra ou papel?",
            txt: "<b>Organizacional</b>: política, classificação, inventário.",
            bt: "É sobre gente?",
            d: ["frases", ["<mark>Política</mark> de segurança"]],
          },
          {
            t: "Pessoas",
            txt: "Seleção, treinamento, <b>trabalho remoto</b>.",
            bt: "Dá para tocar?",
            d: ["frases", ["Trabalho <mark>de casa</mark>"]],
          },
          {
            t: "Físico ou tecnológico",
            txt: "Mídia e porta: <b>físico</b>. Acesso no sistema: <b>tecnológico</b>.",
            d: ["frases", ["Pen drive <mark>na gaveta</mark>", "físico"]],
          },
        ],
      ],
    },
    reais: {
      isocert: { jeito: "duas" },
      isosoa: { jeito: "soa" },
      isorisco: { jeito: "risco" },
      isodire: { jeito: "duas" },
      isodono: { jeito: "dono", dicas: ["formalizadas"] },
      isotemas: { jeito: "temas" },
    },
    porques: {
      isodire: "A 27002 dá <b>diretrizes</b>: como escolher e aplicar os controles.",
      isodono: "Quem aprova é o <b>proprietário do risco</b>, não a alta direção.",
      isotemas: "Restrição de acesso é <b>tecnológico</b> e política é <b>organizacional</b>. O item inverteu.",
    },
  },

  {
    id: "controles",
    capa: [["escudo"], "velho", "caio"],
    nome: "Por onde começar",
    depois: "iso",
    chaves: ["Segurança da informação|CIS Controls", "Segurança da informação|NIST Cybersecurity Framework"],
    revisao: ["csfresp", "cisdados", "cisig"],
    fontes: [
      ["CIS, os 18 controles", "https://www.cisecurity.org/controls/cis-controls-list"],
      ["CIS, grupos de implementação", "https://www.cisecurity.org/controls/implementation-groups"],
      [
        "NIST, Cybersecurity Framework 2.0",
        "https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework",
      ],
    ],
    passos: () => [
      {
        t: "A lista de tarefas é enorme",
        blocos: [
          "São dois guias de segurança. O <b>NIST CSF</b> mostra o mapa do que fazer. O <b>CIS</b> diz por onde começar.",
          "A banca troca as funções entre si e inventa prazos.",
          "Incidente é quando algo dá errado de verdade. Ativo é o que tem valor: computador, programa, dado.",
        ],
        bt: "Abrir o mapa",
      },
      {
        t: "Seis funções",
        jeito: "seis",
        txt: "Bruno abre o <b>CSF 2.0</b>, de 2024: o <i>Cybersecurity Framework</i>, guia do <b>NIST</b>, instituto de padrões dos EUA. Funções: <b>governar</b> (decidir regras e papéis; é a nova), identificar, proteger, detectar, responder e recuperar.",
        bt: "Qual é qual?",
        d: [
          "lista",
          ["agenda", "Governar e identificar", "decidir e conhecer o risco"],
          ["escudo", "Proteger e detectar", "evitar e perceber"],
          ["extintor", "Responder e recuperar", "conter e voltar ao normal"],
        ],
      },
      {
        t: "Antes do problema",
        jeito: "antes",
        txt: "<b>Identificar</b>: conhecer ativos e riscos. <b>Proteger</b>: reduzir a chance, cuidando das contas (identidades e senhas), do controle de acesso, do treino e das cópias.",
        bt: "E quando acontece?",
        d: [
          "compara",
          ["lupa", "identificar", "o que temos?", "conhece"],
          ["escudo", "proteger", "quem pode entrar?", "evita"],
        ],
      },
      {
        t: "Durante e depois",
        jeito: "depois",
        txt: "<b>Detectar</b>: perceber. <b>Responder</b>: analisar, conter e diminuir o estrago. <b>Recuperar</b>: voltar a funcionar.",
        bt: "Agora eu tento",
        d: [
          "caminho",
          [
            ["olho", "detecta"],
            ["extintor", "responde"],
            ["casa", "recupera"],
          ],
        ],
      },
      {
        t: "Tirar da rede o computador",
        jeito: "depois",
        txt: "Bruno achou o vírus e isolou a máquina para ele não se espalhar.",
        op: ["Recuperar", "Responder"],
        ok: 1,
        d: [
          "caminho",
          [
            ["caio", "Bruno"],
            ["pc", "isolado"],
          ],
        ],
        sim: "<b>Conter</b> o incidente é responder.",
        nao: "Recuperar é <b>voltar ao normal</b>, com a cópia de segurança. Isolar ainda é resposta.",
      },
      {
        t: "O CIS põe em ordem",
        jeito: "cis",
        txt: "O <b>CIS</b> (<i>Center for Internet Security</i>) lista <b>18 controles</b> por prioridade. 1 e 2 são <b>inventário</b>, a lista do que se tem. O 3 é proteger dados: classificar, manusear, reter (guardar por um prazo) e descartar.",
        bt: "E o tamanho da empresa?",
        d: [
          "lista",
          ["=1", "Inventário de ativos", "máquinas ligadas à rede"],
          ["=2", "Inventário de programas", "só o autorizado"],
          ["=3", "Proteção de dados", "classificar, guardar, descartar"],
        ],
      },
      {
        t: "Três degraus",
        jeito: "degraus",
        txt: "São os <b>grupos de implementação</b> (IG). <b>IG1</b>: o básico, para todos. <b>IG2</b>: soma mais, para quem tem equipe de TI. <b>IG3</b>: traz tudo, para dado sensível sob <b>fiscalização</b> de um órgão.",
        bt: "E as varreduras?",
        d: [
          "lista",
          ["=IG1", "Higiene básica", "toda empresa"],
          ["=IG2", "Mais complexa", "vários setores"],
          ["=IG3", "Completo", "ataque avançado, fiscalização"],
        ],
      },
      {
        t: "Procurar falhas com frequência",
        jeito: "varre",
        txt: "<b>Varredura</b> é o programa que procura falhas. No CIS: rede <b>interna</b>, a cada três meses ou menos; o que está <b>exposto</b> na internet, todo mês ou menos.",
        bt: "Agora eu tento",
        d: [
          "compara",
          ["pc", "interno", "dentro da empresa", "3 meses ou menos"],
          ["tela", "exposto", "aberto na internet", "1 mês ou menos"],
        ],
      },
      {
        t: "O portal está na internet",
        jeito: "varre",
        txt: "O escritório abriu um portal para clientes. De quanto em quanto tempo o CIS pede a varredura dele?",
        op: ["Até um mês", "Até três meses"],
        ok: 0,
        d: [
          "caminho",
          [
            ["predio", "o escritório"],
            ["tela", "o portal"],
          ],
        ],
        sim: "É ativo <b>exposto</b>: mensal ou mais vezes.",
        nao: "Três meses é o prazo da rede <b>interna</b>. O que está na internet corre mais risco.",
      },
      {
        real: "csfpasso",
        arte: liga(["identificar", LI, "função", VE], ["recuperar", AM, "função", VE]),
        por: "<b>Identificar</b> e <b>recuperar</b> são duas das funções do framework.",
      },
      {
        real: "csfprot",
        arte: liga(["controle de acesso", LI, "proteger", VE]),
        por: "Identidade, login e controle de acesso ficam em <b>proteger</b>.",
      },
      {
        real: "cisvarre",
        arte: liga(["exposto", LI, "mensal", VE], ["interno", AM, "trimestral", VE]),
        por: "Dois erros: o exposto é <b>mensal</b>, e o interno <b>também é pedido</b>, a cada três meses.",
      },
    ],
    jeitos: {
      seis: [
        [
          {
            t: "É como cuidar da casa",
            txt: "Combinar regras, saber o que tem, trancar, ouvir o alarme, chamar ajuda, <b>consertar</b>.",
            d: [
              "caminho",
              [
                ["cad", "tranca"],
                ["voz", "alarme"],
                ["loja", "conserta"],
              ],
            ],
          },
        ],
        [
          {
            t: "Quem decide?",
            txt: "<b>Governar</b>: regras, papéis, estratégia.",
            bt: "E o resto?",
            d: ["frases", ["O chefe define <mark>o risco aceito</mark>"]],
          },
          {
            t: "Siga o tempo",
            txt: "Antes: identificar, proteger. Durante: detectar, responder. Depois: <b>recuperar</b>.",
            d: ["frases", ["Antes, durante, <mark>depois</mark>"]],
          },
        ],
      ],
      antes: [
        [
          {
            t: "É como viajar",
            txt: "Primeiro você <b>lista</b> o que tem de valor. Depois <b>tranca</b>.",
            d: [
              "caminho",
              [
                ["agenda", "lista"],
                ["cad", "tranca"],
              ],
            ],
          },
        ],
        [
          {
            t: "Está só conhecendo?",
            txt: "<b>Identificar</b>.",
            bt: "Está pondo barreira?",
            d: ["frases", ["Temos <mark>12 computadores</mark>", "identificar"]],
          },
          {
            t: "Proteger",
            txt: "Login, permissão, treino, <b>cópia de segurança</b>.",
            d: ["frases", ["Só entra <mark>com senha</mark>", "proteger"]],
          },
        ],
      ],
      depois: [
        [
          {
            t: "É como o fogo na cozinha",
            txt: "O alarme <b>toca</b>. Você <b>apaga</b>. Depois <b>reabre</b> a casa.",
            d: [
              "caminho",
              [
                ["voz", "toca"],
                ["extintor", "apaga"],
                ["casa", "reabre"],
              ],
            ],
          },
        ],
        [
          {
            t: "O estrago ainda cresce?",
            txt: "Analisar, conter, avisar: <b>responder</b>.",
            bt: "E quando parou?",
            d: ["frases", ["Desligue <mark>o cabo</mark>", "responder"]],
          },
          {
            t: "Voltar ao normal",
            txt: "<b>Recuperar</b>: restaurar a cópia, religar o serviço.",
            d: ["frases", ["Cópia <mark>restaurada</mark>", "recuperar"]],
          },
        ],
      ],
      cis: [
        [
          {
            t: "É como arrumar a despensa",
            txt: "Antes de trancar, você <b>conta o que tem</b>.",
            d: [
              "caminho",
              [
                ["agenda", "conta"],
                ["=etiqueta", "separa"],
                ["cad", "tranca"],
              ],
            ],
          },
        ],
        [
          {
            t: "Sabe tudo que está ligado?",
            txt: "Controles <b>1 e 2</b>: máquinas e programas.",
            bt: "E os dados?",
            d: ["frases", ["De quem é <mark>este notebook</mark>?"]],
          },
          {
            t: "Controle 3",
            txt: "Saber que dado é, quem usa e <b>quando descartar</b>.",
            d: ["frases", ["Ficha antiga: <mark>triturar</mark>"]],
          },
        ],
      ],
      degraus: [
        [
          {
            t: "É como aprender a nadar",
            txt: "Todos começam no <b>raso</b>. Só vai ao fundo quem precisa.",
            d: [
              "lista",
              ["=raso", "IG1", "para todos"],
              ["=médio", "IG2", "já tem equipe"],
              ["=fundo", "IG3", "risco alto"],
            ],
          },
        ],
        [
          {
            t: "É um escritório pequeno?",
            txt: "<b>IG1</b> já evita os ataques mais comuns.",
            bt: "E um banco?",
            d: ["frases", ["Senha, cópia, <mark>atualização</mark>", "IG1"]],
          },
          {
            t: "Dado sensível e fiscalizado",
            txt: "<b>IG3</b>, que inclui os outros dois.",
            d: ["frases", ["Banco <mark>fiscalizado</mark>", "IG3"]],
          },
        ],
      ],
      varre: [
        [
          {
            t: "É como a revisão do carro",
            txt: "O que roda na <b>estrada</b> todo dia revisa mais do que o da garagem.",
            d: [
              "compara",
              ["carro", "na estrada", "mais risco", "mais vezes"],
              ["carro", "na garagem", "menos risco", "menos vezes"],
            ],
          },
        ],
        [
          {
            t: "Dá para ver da internet?",
            txt: "Então é <b>exposto</b>: mês a mês.",
            bt: "E se é só de dentro?",
            d: ["frases", ["O <mark>site</mark>", "mensal"]],
          },
          {
            t: "Também varre",
            txt: "Interno: a cada <b>três meses</b> ou menos. Não é opcional.",
            d: ["frases", ["O PC <mark>da recepção</mark>", "trimestral"]],
          },
        ],
      ],
    },
    reais: {
      csfpasso: { jeito: "seis" },
      csfprot: { jeito: "antes", dicas: ["salvaguardas"] },
      cisvarre: { jeito: "varre", dicas: ["mandatória"] },
      csfresp: { jeito: "depois", dicas: ["mitigação"] },
      cisdados: { jeito: "cis" },
      cisig: { jeito: "degraus" },
    },
    porques: {
      csfresp: "Conter, analisar e mitigar é <b>responder</b>. Recuperar é voltar a operar.",
      cisdados: "O controle 3 é <b>proteção de dados</b>: classificar, manusear, reter e descartar.",
      cisig: "Quem está <b>necessariamente</b> nesse caso é o <b>IG3</b>.",
    },
  },
];
