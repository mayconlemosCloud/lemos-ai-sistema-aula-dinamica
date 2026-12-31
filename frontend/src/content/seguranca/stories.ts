import { ATOS } from "../animation/acts";
import type { Story } from "../types";

/* Histórias animadas de Segurança da informação. Guia: docs/lesson-guide.md */

export const stories: Record<string, Story> = {};

/* ---------- acesso: as notas da escola (professora Rita = aluna1, Caio aluno, Beto da secretaria) ---------- */
stories.acesso = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "É fim de bimestre. A professora Rita precisa entregar as notas.",
        fundo: "escola",
        quem: "aluna1",
        ideia: "calendario",
      }),
      ATOS.lista({
        fala: "As notas ficam no sistema da escola, que abre pela internet.",
        titulo: "Notas da turma",
        linhas: ["Bia: 8,5", "Caio: 4,0", "Davi: 7,0"],
      }),
      ATOS.mostra({
        fala: "Muita gente usa o sistema: professores, alunos e a secretaria.",
        figs: [
          ["aluna", "Rita, professora"],
          ["caio", "Caio, aluno"],
          ["betoFeliz", "Beto, secretaria"],
        ],
      }),
      ATOS.conversa({
        fala: "Rita fica preocupada com as notas guardadas ali.",
        fundo: "escola",
        esq: "aluna1",
        dir: "betoFeliz",
        diz: [
          ["esq", "O que pode dar errado aí?"],
          ["dir", "Mais de uma coisa."],
        ],
      }),
    ],
    2: [
      ATOS.lista({
        fala: "Caio tirou 4 na prova. Rita lança a nota no sistema.",
        titulo: "Prova de Matemática",
        linhas: ["Bia: 8,5", ["Caio: 4,0", "on"], "Davi: 7,0"],
      }),
      ATOS.frase({
        fala: "De noite, alguém que não podia mexer ali troca a nota.",
        suporte: "cartaz",
        texto: "Caio, Matemática: *4,0*",
        troca: "9,0",
      }),
      ATOS.conversa({
        fala: "O sistema continua no ar. De manhã, Rita abre e leva um susto.",
        fundo: "escola",
        esq: "aluna1",
        diz: [["esq", "Eu pus 4. Virou 9!"]],
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Caio entra no sistema com o nome e a senha dele. A senha está certa.",
        titulo: "Sistema da escola",
        campos: [
          ["Aluno", "Caio"],
          ["Senha", "••••••"],
        ],
        botoes: ["Entrar"],
        toque: 0,
      }),
      ATOS.celular({
        fala: "A nota voltou a ser 4. Caio toca em “Mudar nota”.",
        titulo: "Olá, Caio",
        texto: "Matemática: 4,0",
        botoes: ["Ver boletim", "Mudar nota"],
        toque: 1,
      }),
      ATOS.celular({
        fala: "O sistema não deixa.",
        titulo: "Olá, Caio",
        texto: "Matemática: 4,0",
        aviso: "Você não pode mudar notas.",
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "Para proteger as contas, a escola muda a entrada dos professores.",
        fundo: "escola",
        esq: "betoFeliz",
        dir: "aluna1",
        diz: [
          ["esq", "Agora são duas telas."],
          ["dir", "Duas? Vamos ver."],
        ],
      }),
      ATOS.celular({
        fala: "Rita digita a senha. Depois, um PIN de quatro números que decorou.",
        titulo: "Entrar",
        campos: [
          ["Senha", "••••••••"],
          ["PIN decorado", "••••"],
        ],
        botoes: ["Entrar"],
        toque: 0,
      }),
    ],
    8: [
      ATOS.lista({
        fala: "Na secretaria, a conta do Beto abre fichas e corrige notas.",
        titulo: "Conta do Beto",
        linhas: [
          ["Ver fichas dos alunos", "ok"],
          ["Corrigir notas", "ok"],
        ],
      }),
      ATOS.conversa({
        fala: "Beto muda de função: vai cuidar da biblioteca.",
        fundo: "escola",
        esq: "aluna1",
        dir: "betoFeliz",
        diz: [
          ["esq", "Boa sorte lá!"],
          ["dir", "Agora, só livros!"],
        ],
      }),
      ATOS.lista({
        fala: "Uma semana depois, a conta dele continua igual.",
        titulo: "Beto, biblioteca",
        linhas: [
          ["Emprestar livros", "ok"],
          ["Ver fichas dos alunos", "on"],
          ["Corrigir notas", "on"],
        ],
      }),
    ],
  },
};

/* ---------- oauth: as fotos do campeonato (Júlia = aluna1; o app de revelar fotos; a liga = velho) ---------- */
stories.oauth = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "O time de Júlia ganhou o campeonato. Ela quer as fotos no papel.",
        fundo: "casa",
        quem: "aluna1",
        ideia: "quadro",
      }),
      ATOS.celular({
        fala: "As fotos estão guardadas num serviço na internet, com senha.",
        titulo: "Minhas fotos",
        itens: [
          ["quadro", "o time"],
          ["quadro", "a taça"],
        ],
      }),
      ATOS.celular({
        fala: "Ela acha um app que revela fotos e entrega em casa.",
        titulo: "Revelar fotos",
        texto: "Suas fotos no papel, na sua porta.",
        botoes: ["Começar"],
        toque: 0,
      }),
      ATOS.pensa({
        fala: "O app precisa ver as fotos. Júlia vai ter de entregar a senha?",
        fundo: "casa",
        quem: "aluna1",
        ideia: "chave",
      }),
    ],
    2: [
      ATOS.celular({
        fala: "No app, Júlia toca em “Minhas fotos”.",
        titulo: "Revelar fotos",
        texto: "De onde vêm as fotos?",
        botoes: ["Minhas fotos"],
        toque: 0,
      }),
      ATOS.celular({
        fala: "Abre a tela do próprio serviço de fotos. Ela permite.",
        titulo: "Serviço de fotos",
        texto: "O app de revelar quer ver suas fotos.",
        botoes: ["Permitir", "Negar"],
        toque: 0,
      }),
      ATOS.passa({
        fala: "O serviço de fotos manda alguma coisa de volta para o app.",
        de: ["quadro", "serviço de fotos"],
        para: ["fone", "app de revelar"],
        coisa: "env",
      }),
      ATOS.celular({
        fala: "Pronto: o app já mostra as fotos do time para ela escolher.",
        titulo: "Revelar fotos",
        itens: [
          ["quadro", "o time"],
          ["quadro", "a taça"],
        ],
      }),
    ],
    3: [
      ATOS.tempo({
        fala: "Júlia demora a escolher e deixa o pedido para depois.",
        marcos: [
          ["1", "dia depois"],
          ["2", "dias depois"],
        ],
      }),
      ATOS.celular({
        fala: "Quando o app volta às fotos, o crachá dele já venceu.",
        titulo: "Revelar fotos",
        texto: "Buscando as fotos do seu time...",
        aviso: "Crachá vencido.",
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Agora o app quer guardar os pedidos no nome de cada pessoa.",
        titulo: "Revelar fotos",
        texto: "Para ver seus pedidos:",
        botoes: ["Usar uma conta"],
        toque: 0,
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "Vem outro campeonato. O organizador da liga fez um site de inscrição.",
        fundo: "escritorio",
        esq: "velho",
        dir: "aluna1",
        diz: [
          ["esq", "Preciso saber quem é cada atleta."],
          ["dir", "Mais uma senha, não!"],
        ],
      }),
      ATOS.celular({
        fala: "O site só quer saber quem ela é. Não vai mexer nas fotos.",
        titulo: "Liga: inscrição",
        texto: "Quem é você?",
        botoes: ["Usar uma conta"],
        toque: 0,
      }),
    ],
  },
  depois: {
    2: [
      ATOS.mostra({
        fala: "Dentro ia um crachá. A senha nunca saiu das mãos de Júlia.",
        figs: [
          ["=token", "vai para o app"],
          ["chave", "senha fica com ela"],
        ],
      }),
    ],
  },
};

/* ---------- umlogin: o plantão da enfermeira Joana (aluna2); Rui, da informática (jovem) ---------- */
stories.umlogin = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Começa o plantão no hospital. A enfermeira Joana tem pressa.",
        fundo: "escritorio",
        quem: "aluna2",
        ideia: "relogio",
      }),
      ATOS.lista({
        fala: "Cada sistema pede uma senha diferente. Ela já errou duas hoje.",
        fundo: "escritorio",
        titulo: "Sistemas do hospital",
        linhas: ["Prontuário: senha 1", "Farmácia: senha 2", "Escala: senha 3"],
      }),
      ATOS.conversa({
        fala: "Rui, da informática, ouve a reclamação.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "jovem",
        diz: [
          ["esq", "Três senhas? Não dá!"],
          ["dir", "Isso vai mudar."],
        ],
      }),
    ],
    3: [
      ATOS.celular({
        fala: "No dia seguinte, Joana toca em Entrar no sistema da farmácia.",
        titulo: "Farmácia",
        texto: "Estoque de remédios.",
        botoes: ["Entrar"],
        toque: 0,
      }),
      ATOS.celular({
        fala: "Abre a tela de entrada do hospital. É ali que ela digita a senha.",
        titulo: "Entrada do hospital",
        campos: [
          ["Usuário", "joana"],
          ["Senha", "••••••"],
        ],
        botoes: ["Entrar"],
        toque: 0,
      }),
      ATOS.celular({
        fala: "E a farmácia abre, já sabendo o nome dela.",
        titulo: "Farmácia",
        texto: "Olá, Joana. Remédios do plantão:",
      }),
    ],
    6: [
      ATOS.passa({
        fala: "A cada entrada, o hospital avisa a farmácia quem chegou.",
        fundo: "escritorio",
        de: ["cad", "provedor"],
        para: ["remedio", "farmácia"],
        coisa: "doc",
      }),
      ATOS.lista({
        fala: "Rui explica que esse aviso segue o padrão SAML.",
        fundo: "escritorio",
        titulo: "Aviso para a farmácia",
        linhas: ["Quem chegou: Joana", "Como entrou: com senha", "Padrão: SAML"],
      }),
    ],
    7: [
      ATOS.conversa({
        fala: "Alguém de fora vê a senha de Joana num papel colado na mesa.",
        fundo: "escritorio",
        esq: "sombra",
        diz: [["esq", "Anotada aqui? Ótimo!"]],
      }),
      ATOS.lista({
        fala: "Com essa única senha, ele abre tudo o que ela abre.",
        fundo: "escritorio",
        titulo: "Aberto pelo intruso",
        linhas: [
          ["Prontuário dos pacientes", "on"],
          ["Farmácia", "on"],
          ["Escala da equipe", "on"],
        ],
      }),
    ],
    8: [
      ATOS.conversa({
        fala: "Fim do plantão. Rui vai usar o mesmo computador.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "jovem",
        diz: [
          ["esq", "Vou para casa!"],
          ["dir", "Posso usar este?"],
        ],
      }),
      ATOS.lista({
        fala: "Na tela, os três sistemas seguem abertos no nome de Joana.",
        fundo: "escritorio",
        titulo: "Usuária: Joana",
        linhas: [
          ["Prontuário: aberto", "on"],
          ["Farmácia: aberta", "on"],
          ["Escala: aberta", "on"],
        ],
      }),
    ],
  },
};

/* ---------- fator2: a aposentadoria de Seu Jorge (velho); Bia, a neta (aluna1) ---------- */
stories.fator2 = {
  antes: {
    1: [
      ATOS.celular({
        fala: "Caiu a aposentadoria. Seu Jorge confere no banco pelo celular.",
        titulo: "Banco",
        texto: "Aposentadoria recebida hoje.",
      }),
      ATOS.conversa({
        fala: "Só que a senha dele vazou e foi parar com um golpista.",
        esq: "golpista",
        diz: [["esq", "Tenho a senha dele!"]],
      }),
      ATOS.lista({
        fala: "De longe, o golpista digita a senha no site do banco.",
        titulo: "Entrar no banco",
        linhas: ["Usuário: Jorge", ["Senha: ••••••", "on"]],
      }),
    ],
    3: [
      ATOS.lista({
        fala: "O banco passa a pedir reforço. Jorge digita a senha em casa.",
        fundo: "casa",
        titulo: "Banco",
        linhas: ["Senha recebida", ["Falta confirmar no celular", "on"]],
      }),
      ATOS.celular({
        fala: "O celular dele apita com um aviso do banco.",
        titulo: "Banco",
        texto: "Pedido de entrada agora.",
        aviso: "É você entrando?",
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Outro dia chega uma mensagem com pressa. Jorge toca no link.",
        titulo: "Mensagem",
        texto: "Sua conta será bloqueada hoje!",
        botoes: ["Abrir o site"],
        toque: 0,
      }),
      ATOS.passa({
        fala: "O site é uma cópia. O código que ele digita vai para o golpista.",
        fundo: "casa",
        de: ["velho", "Seu Jorge"],
        meio: ["tela", "site falso"],
        para: ["golpista", "golpista"],
        coisa: "=482 913",
      }),
      ATOS.celular({
        fala: "Minutos depois, o dinheiro da aposentadoria some da conta.",
        titulo: "Banco",
        texto: "Saldo: R$ 0,00",
        aviso: "Transferência feita.",
      }),
    ],
    5: [
      ATOS.conversa({
        fala: "Bia, a neta, olha a mensagem e o site.",
        fundo: "casa",
        esq: "aluna1",
        dir: "velho",
        diz: [
          ["esq", "Vô, o site é falso."],
          ["dir", "Era igualzinho!"],
        ],
      }),
      ATOS.mostra({
        fala: "O banco oferecia as duas. Qual teria protegido Jorge?",
        figs: [
          ["=482 913", "código digitado"],
          ["chaveusb", "chave FIDO2"],
        ],
      }),
    ],
    8: [
      ATOS.mostra({
        fala: "Na agência, Jorge encosta o dedo no caixa para se cadastrar.",
        figs: [
          ["velho", "Seu Jorge"],
          ["digital", "o dedo dele"],
        ],
      }),
      ATOS.conversa({
        fala: "Depois, o caixa vai comparar o dedo dele com o que ficou guardado.",
        esq: "velho",
        dir: "aluna1",
        diz: [
          ["esq", "Guardam o quê?"],
          ["dir", "Boa pergunta."],
        ],
      }),
    ],
  },
  depois: {
    5: [
      ATOS.passa({
        fala: "Com a chave, o site falso não recebe resposta nenhuma.",
        de: ["chaveusb", "chave FIDO2"],
        meio: ["tela", "site falso"],
        para: ["golpista", "golpista"],
        coisa: "=resposta",
        barra: true,
      }),
    ],
  },
};

/* ---------- fabrica: o site de matrícula da creche (Marta = aluna1, Davi = jovem, Marcos = caio) ---------- */
stories.fabrica = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Na prefeitura, Marta pede um site de matrícula para a creche.",
        fundo: "orgao",
        esq: "aluna1",
        dir: "jovem",
        diz: [
          ["esq", "Precisamos do site."],
          ["dir", "Deixa comigo."],
        ],
      }),
      ATOS.lista({
        fala: "Davi, o programador, mostra o plano dele.",
        suporte: "papel",
        titulo: "Plano do Davi",
        linhas: ["1. Escrever o site", "2. Colocar no ar", ["3. Ver a segurança", "on"]],
      }),
      ATOS.pensa({
        fala: "Marta lembra que o site vai guardar dados de crianças.",
        fundo: "orgao",
        quem: "aluna1",
        ideia: "cad",
      }),
    ],
    3: [
      ATOS.lista({
        fala: "Davi vai começar. Por enquanto, só há um desenho no quadro.",
        fundo: "orgao",
        suporte: "quadro",
        titulo: "Site da creche",
        linhas: ["Tela de matrícula", "Onde os dados ficam", "Quem pode entrar"],
      }),
      ATOS.conversa({
        fala: "Ele quer saber a hora certa de pensar nos ataques.",
        fundo: "orgao",
        esq: "jovem",
        dir: "aluna1",
        diz: [
          ["esq", "Penso nisso quando?"],
          ["dir", "Vamos decidir."],
        ],
      }),
    ],
    7: [
      ATOS.celular({
        fala: "Com o site no ar, o pai Marcos abre a matrícula do filho.",
        titulo: "Matrícula 10",
        campos: [
          ["Criança", "Lia"],
          ["Endereço", "Rua A, 12"],
        ],
      }),
      ATOS.lista({
        fala: "Ele troca o 10 por 11 no endereço da página e aperta Enter.",
        titulo: "site/matricula/11",
        linhas: ["Criança: Pedro", "Outra família", "Endereço: Rua B, 40"],
      }),
    ],
  },
  depois: {
    7: [
      ATOS.lista({
        fala: "Com a conferência certa, o site nega o pedido de Marcos.",
        titulo: "site/matricula/11",
        linhas: [["Esta matrícula não é sua", "on"], "Acesso negado"],
      }),
    ],
  },
};

/* ---------- conteiner: o aviso de encomendas do condomínio (Nina = aluna2, Seu Zé porteiro = velho) ---------- */
stories.conteiner = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Seu Zé, porteiro, pede a Nina um aviso de encomendas.",
        esq: "velho",
        dir: "aluna2",
        diz: [
          ["esq", "Chega pacote demais!"],
          ["dir", "Faço um programa."],
        ],
      }),
      ATOS.lista({
        fala: "No notebook de Nina, o programa funciona.",
        fundo: "casa",
        titulo: "Notebook da Nina",
        linhas: ["Encomendas do prédio", "Aviso enviado"],
      }),
      ATOS.passa({
        fala: "Ela copia o programa para o computador da portaria.",
        de: ["pc", "notebook"],
        para: ["pc", "portaria"],
        coisa: "doc",
      }),
      ATOS.lista({
        fala: "Lá ele não abre: falta uma peça que o notebook tinha.",
        fundo: "escritorio",
        titulo: "Computador da portaria",
        linhas: ["Abrindo o programa...", ["Erro: falta biblioteca", "on"]],
      }),
    ],
    4: [
      ATOS.lista({
        fala: "Nina sobe um teste com os telefones dos moradores.",
        fundo: "escritorio",
        titulo: "Terminal da Nina",
        linhas: [["docker run -p 8080:80", "on"], "Teste no ar"],
      }),
      ATOS.mostra({
        fala: "O computador dela está na rede do prédio, como vários outros.",
        figs: [
          ["pc", "PC da Nina"],
          ["wifi", "rede do prédio"],
          ["fone", "celulares de vizinhos"],
        ],
      }),
    ],
    5: [
      ATOS.conversa({
        fala: "O aviso faz sucesso. Outros condomínios querem também.",
        fundo: "escritorio",
        esq: "velho",
        dir: "aluna2",
        diz: [
          ["esq", "Dez prédios querem!"],
          ["dir", "Muitos contêineres."],
        ],
      }),
    ],
    7: [
      ATOS.lista({
        fala: "Um dia, o contêiner dos avisos para no nó 3.",
        fundo: "servidores",
        titulo: "Sistema de avisos",
        linhas: ["Nó 1: rodando", "Nó 2: rodando", ["Nó 3: contêiner parado", "on"]],
      }),
      ATOS.celular({
        fala: "Na portaria, Seu Zé percebe que os avisos pararam.",
        titulo: "Portaria",
        texto: "Pacote do 302 chegou.",
        aviso: "Aviso não enviado.",
      }),
    ],
  },
  depois: {
    4: [
      ATOS.passa({
        fala: "Um vizinho curioso abre o endereço e leva os telefones.",
        de: ["pc", "PC da Nina"],
        meio: ["wifi", "rede"],
        para: ["sombra", "vizinho"],
        coisa: "doc",
      }),
      ATOS.frase({
        fala: "Com o endereço local, só o computador de Nina alcança.",
        fundo: "escritorio",
        suporte: "cartaz",
        texto: "-p *8080:80*",
        troca: "127.0.0.1:8080:80",
      }),
    ],
  },
};

/* ---------- pistas: o escritório de Paulo (chefe = betoFeliz) e Lia (aluna1) ---------- */
stories.pistas = {
  antes: {
    1: [
      ATOS.celular({
        fala: "Paulo, chefe de um escritório, posta num perfil aberto.",
        titulo: "Perfil de Paulo",
        texto: "Chefe na Alfa Ltda. Adoro praia!",
      }),
      ATOS.conversa({
        fala: "Um golpista começa a juntar pedaços sobre ele.",
        esq: "golpista",
        diz: [["esq", "Nome, cargo, gostos..."]],
      }),
      ATOS.pensa({
        fala: "Lia, da equipe, quer saber o que um estranho consegue achar.",
        fundo: "escritorio",
        quem: "aluna1",
        ideia: "lupa",
      }),
    ],
    2: [
      ATOS.celular({
        fala: "Na busca, Lia acha uma foto do chefe na praia, sem data.",
        titulo: "Busca",
        itens: [["quadro", "Paulo na praia"]],
      }),
      ATOS.conversa({
        fala: "Ela estranha: hoje ele devia estar em reunião.",
        fundo: "escritorio",
        esq: "aluna1",
        diz: [["esq", "Ele está lá agora?"]],
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Paulo posta quando vai viajar, para todo mundo ver.",
        titulo: "Perfil de Paulo",
        texto: "Viajo sexta. Volto só dia 20!",
      }),
      ATOS.pensa({ fala: "O golpista lê o perfil e anota a data.", quem: "golpista", ideia: "calendario" }),
    ],
    5: [
      ATOS.conversa({
        fala: "Outro dia, alguém de dentro quer mandar um segredo para fora.",
        fundo: "escritorio",
        esq: "sombra",
        diz: [["esq", "Ninguém pode notar."]],
      }),
    ],
    7: [
      ATOS.pensa({
        fala: "Ele mistura uma lista de senhas nos pontos de uma foto de praia.",
        fundo: "escritorio",
        quem: "sombra",
        ideia: "=senhas",
      }),
      ATOS.passa({
        fala: "A foto sai por e-mail. Quem confere vê só areia e mar.",
        fundo: "escritorio",
        de: ["pc", "escritório"],
        meio: ["olho", "quem confere"],
        para: ["golpista", "de fora"],
        coisa: "quadro",
      }),
    ],
  },
  depois: {
    4: [
      ATOS.celular({
        fala: "Na sexta, chega a Lia um pedido falso em nome do chefe.",
        titulo: "Mensagem",
        texto: "É o Paulo, do avião. Pague este boleto já.",
      }),
      ATOS.conversa({
        fala: "A defesa: confirmar por outro caminho antes de pagar.",
        fundo: "escritorio",
        esq: "aluna1",
        dir: "betoFeliz",
        diz: [
          ["esq", "Pediu um boleto?"],
          ["dir", "Não fui eu!"],
        ],
      }),
    ],
  },
};

/* ---------- prova: o servidor invadido (perita Sônia = aluna2, técnico Léo = jovem) ---------- */
stories.prova = {
  antes: {
    1: [
      ATOS.lista({
        fala: "Segunda cedo, o técnico Léo vê algo estranho no servidor.",
        fundo: "orgao",
        titulo: "Servidor do órgão",
        linhas: ["Acesso às 3h da manhã", "Arquivos alterados", ["Usuário desconhecido", "on"]],
      }),
      ATOS.conversa({
        fala: "Ele pensa em apagar tudo e reinstalar.",
        fundo: "orgao",
        esq: "jovem",
        dir: "aluna2",
        diz: [
          ["esq", "Formato tudo?"],
          ["dir", "Espere aí."],
        ],
      }),
      ATOS.pensa({
        fala: "Sônia, a perita, precisa descobrir quem entrou e provar.",
        fundo: "orgao",
        quem: "aluna2",
        ideia: "lupa",
      }),
    ],
    3: [
      ATOS.conversa({
        fala: "O computador invadido ainda está ligado.",
        fundo: "orgao",
        esq: "jovem",
        dir: "aluna2",
        diz: [
          ["esq", "Continua ligado."],
          ["dir", "Vou guardar tudo."],
        ],
      }),
      ATOS.mostra({
        fala: "Há dados na memória e dados no disco. Ela quer os dois.",
        figs: [
          ["=memória", "o que roda agora"],
          ["banco", "disco com arquivos"],
        ],
      }),
    ],
    8: [
      ATOS.mostra({
        fala: "Na sexta, Léo recolhe um pen drive ligado ao servidor.",
        figs: [
          ["jovem", "Léo"],
          ["chaveusb", "pen drive"],
        ],
      }),
      ATOS.tempo({
        fala: "Passa o fim de semana.",
        marcos: [
          ["sex", "recolhido"],
          ["seg", "entregue"],
        ],
      }),
      ATOS.conversa({
        fala: "Na segunda, ninguém sabe dizer onde ele esteve.",
        fundo: "orgao",
        esq: "aluna2",
        dir: "jovem",
        diz: [
          ["esq", "Quem ficou com ele?"],
          ["dir", "Não anotei."],
        ],
      }),
    ],
  },
};

/* ---------- iso: o laboratório de Teresa (aluna1) e o diretor do hospital (velho) ---------- */
stories.iso = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Teresa tem um laboratório. Um hospital quer virar cliente.",
        fundo: "escritorio",
        esq: "velho",
        dir: "aluna1",
        diz: [
          ["esq", "Só com selo de segurança."],
          ["dir", "Qual selo?"],
        ],
      }),
      ATOS.pensa({ fala: "Ela quer muito esse contrato.", fundo: "escritorio", quem: "aluna1", ideia: "hospital" }),
      ATOS.mostra({
        fala: "Ao procurar, acha duas normas com números quase iguais.",
        figs: [
          ["=27001", "uma norma"],
          ["=27002", "outra norma"],
        ],
      }),
    ],
    2: [
      ATOS.conversa({
        fala: "Teresa pergunta o que o hospital exige, afinal.",
        fundo: "escritorio",
        esq: "aluna1",
        dir: "velho",
        diz: [
          ["esq", "O que preciso ter?"],
          ["dir", "Um certificado."],
        ],
      }),
      ATOS.passa({
        fala: "Um auditor vai conferir. Se passar, o certificado vai ao hospital.",
        de: ["aluna", "laboratório"],
        meio: ["lupa", "auditor"],
        para: ["hospital", "hospital"],
        coisa: "doc",
      }),
    ],
    5: [
      ATOS.lista({
        fala: "Na lista da norma há um controle para quem programa sistemas.",
        fundo: "escritorio",
        suporte: "papel",
        titulo: "Controles",
        linhas: ["Controle de acesso", "Cópia de segurança", ["Programação segura", "on"]],
      }),
      ATOS.conversa({
        fala: "No laboratório, ninguém cria programa nenhum.",
        fundo: "escritorio",
        esq: "aluna1",
        diz: [["esq", "Aqui ninguém programa."]],
      }),
    ],
  },
};

/* ---------- controles: o escritório de contabilidade de Seu Otávio (velho); Bruno, o técnico (caio) ---------- */
stories.controles = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Seu Otávio guarda dados de muitos clientes no escritório.",
        fundo: "escritorio",
        esq: "velho",
        dir: "caio",
        diz: [
          ["esq", "Quero tudo seguro."],
          ["dir", "Vou listar."],
        ],
      }),
      ATOS.lista({
        fala: "Bruno, o técnico, faz uma lista que não acaba.",
        fundo: "escritorio",
        suporte: "papel",
        titulo: "A fazer",
        linhas: [
          "Trocar as senhas",
          "Fazer cópias",
          "Instalar antivírus",
          "Treinar a equipe",
          "Contar os computadores",
        ],
      }),
      ATOS.pensa({
        fala: "Seu Otávio não sabe por onde começar.",
        fundo: "escritorio",
        quem: "velho",
        ideia: "=1º ?",
      }),
    ],
    3: [
      ATOS.lista({
        fala: "Uma manhã, os arquivos da recepção aparecem travados.",
        fundo: "escritorio",
        titulo: "Computador da recepção",
        linhas: [
          ["Arquivos não abrem", "on"],
          ["Pague para destravar", "on"],
        ],
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Bruno corre para o computador atacado.",
        fundo: "escritorio",
        esq: "caio",
        dir: "velho",
        diz: [
          ["esq", "Tiro da rede já!"],
          ["dir", "E os outros?"],
        ],
      }),
      ATOS.lista({
        fala: "Ele puxa o cabo. O vírus não passa para os outros.",
        fundo: "escritorio",
        titulo: "Rede do escritório",
        linhas: [["Recepção: fora da rede", "on"], "Outros computadores: limpos"],
      }),
    ],
    8: [
      ATOS.pensa({
        fala: "Meses depois, Bruno vai marcar no calendário uma busca de falhas.",
        fundo: "escritorio",
        quem: "caio",
        ideia: "calendario",
      }),
      ATOS.celular({
        fala: "É para o portal que o escritório abriu aos clientes, na internet.",
        titulo: "Portal do cliente",
        texto: "Envie aqui seus documentos.",
      }),
    ],
  },
};
