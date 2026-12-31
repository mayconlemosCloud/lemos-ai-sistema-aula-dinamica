import { ATOS } from "../animation/acts";
import type { Story } from "../types";

/* Histórias animadas de Português. Guia: docs/lesson-guide.md */

export const stories: Record<string, Story> = {};

/* ---------- palavras: os recados de Dona Lúcia, síndica, para Beto, o porteiro novo ---------- */
stories.palavras = {
  antes: {
    1: [
      ATOS.conversa({
        fala: "Primeiro dia de Beto como porteiro do prédio.",
        fundo: "casa",
        esq: "aluna2",
        dir: "betoFeliz",
        diz: [
          ["esq", "Sou Lúcia, a síndica."],
          ["dir", "Quero fazer tudo certo!"],
        ],
      }),
      ATOS.pensa({
        fala: "Dona Lúcia quer deixar recados que Beto entenda de primeira.",
        fundo: "casa",
        quem: "aluna2",
        ideia: "doc",
      }),
      ATOS.frase({
        fala: "Na mesa da portaria, o primeiro recado.",
        fundo: "casa",
        suporte: "bilhete",
        texto: "A regra nova saiu.",
      }),
      ATOS.pensa({
        fala: "Beto relê. O que saiu? E como é isso que saiu?",
        fundo: "casa",
        quem: "betoFeliz",
        ideia: "=nova?",
      }),
    ],
    2: [
      ATOS.lista({
        fala: "Beto abre a pasta de regras do prédio e se perde.",
        suporte: "papel",
        titulo: "Regras do prédio",
        linhas: ["Visita assina o livro", "Ligar para o ramal 2", "Chave fica na gaveta", "Avisar por telegrama"],
      }),
      ATOS.frase({
        fala: "Dona Lúcia anota no caderno o que aconteceu.",
        fundo: "casa",
        suporte: "bilhete",
        texto: "As regras antigas confundiram Beto.",
      }),
    ],
    3: [
      ATOS.frase({
        fala: "Um morador manda mensagem para a portaria.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "Um elevador parou.",
      }),
      ATOS.pensa({
        fala: "O prédio tem dois. Beto pensa: o outro ainda anda?",
        fundo: "casa",
        quem: "betoFeliz",
        ideia: "=só um?",
      }),
    ],
    4: [
      ATOS.frase({
        fala: "No dia seguinte, Dona Lúcia escreve no caderno.",
        fundo: "casa",
        suporte: "bilhete",
        texto: "Beto chegou cedo hoje.",
      }),
    ],
    5: [
      ATOS.conversa({
        fala: "Vem aí mais um porteiro. O recado vai para o plural.",
        fundo: "casa",
        esq: "aluna2",
        dir: "betoFeliz",
        diz: [
          ["esq", "Agora serão dois porteiros."],
          ["dir", "Ganhei um colega!"],
        ],
      }),
    ],
    6: [
      ATOS.mostra({
        fala: "Duas pintoras chegam para pintar a garagem.",
        figs: [
          ["aluna", "pintora"],
          ["aluna", "pintora"],
        ],
      }),
      ATOS.tempo({
        fala: "Era trabalho para o dia todo. Uma hora depois, fim.",
        marcos: [
          ["8h", "começam"],
          ["9h", "acabaram"],
        ],
      }),
      ATOS.frase({
        fala: "Beto avisa a síndica.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "As pintoras terminaram rápido.",
      }),
    ],
    8: [
      ATOS.conversa({
        fala: "Na garagem, um morador ainda não sabe o nome de Beto.",
        fundo: "rua",
        esq: "velho",
        dir: "betoFeliz",
        diz: [
          ["esq", "Você é o novo?"],
          ["dir", "Sou eu mesmo!"],
        ],
      }),
    ],
    9: [
      ATOS.frase({
        fala: "Um mês depois, Dona Lúcia escreve aos moradores.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "O novo aprendeu tudo.",
      }),
    ],
  },
};

/* ---------- oracoes: os recados da professora Rita no dia da prova ---------- */
stories.oracoes = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Dia de prova. A professora Rita quer começar na hora.",
        fundo: "escola",
        quem: "aluna1",
        ideia: "relogio",
      }),
      ATOS.mostra({
        fala: "Mas a escola fica sem energia.",
        figs: [
          ["=sem luz", "a sala"],
          ["relogio", "a hora passa"],
        ],
      }),
      ATOS.frase({
        fala: "Rita escreve para os pais que esperam notícia.",
        fundo: "escola",
        suporte: "mensagem",
        texto: "A luz faltou e a prova atrasou.",
      }),
      ATOS.pensa({
        fala: "Uma frase só, mas quantos fatos ela conta?",
        fundo: "escola",
        quem: "aluna1",
        ideia: "=quantos?",
      }),
    ],
    2: [
      ATOS.conversa({
        fala: "A diretora liga e pede o resumo da manhã.",
        fundo: "escola",
        esq: "aluna2",
        dir: "aluna1",
        diz: [
          ["esq", "O que houve, Rita?"],
          ["dir", "Já escrevo tudo."],
        ],
      }),
      ATOS.frase({
        fala: "Rita manda o recado.",
        fundo: "escola",
        suporte: "mensagem",
        texto: "O portão abriu, mas a luz faltou e a prova atrasou.",
      }),
    ],
    3: [
      ATOS.frase({
        fala: "A energia volta, e Rita avisa de novo.",
        fundo: "escola",
        suporte: "mensagem",
        texto: "A luz voltou e a prova começou.",
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Antes de entrar, o aluno Caio conversa com Rita.",
        fundo: "escola",
        esq: "caio",
        dir: "aluna1",
        diz: [
          ["esq", "Passei a semana nos livros."],
          ["dir", "E como está?"],
        ],
      }),
      ATOS.frase({
        fala: "Caio responde por escrito, brincando de formal.",
        fundo: "escola",
        suporte: "bilhete",
        texto: "Estudei muito, portanto estou tranquilo.",
      }),
    ],
    5: [
      ATOS.frase({
        fala: "Um pai pergunta se cancelaram. Rita responde.",
        fundo: "escola",
        suporte: "mensagem",
        texto: "A diretora disse que a prova continua.",
      }),
    ],
    7: [
      ATOS.pensa({
        fala: "Acaba a prova. Caio sai da sala cansado.",
        fundo: "escola",
        quem: "caioTriste",
        ideia: "=ufa...",
      }),
      ATOS.frase({
        fala: "Ele manda mensagem para um colega.",
        fundo: "escola",
        suporte: "mensagem",
        texto: "Caio avisou que a prova foi difícil.",
      }),
    ],
    8: [
      ATOS.celular({
        fala: "Alguns faltaram. Rita manda a nova data à turma.",
        titulo: "Turma da Rita",
        texto: "Os alunos, que faltaram, farão a prova sábado.",
      }),
      ATOS.conversa({
        fala: "Sábado, Caio aparece. Ele não tinha faltado.",
        fundo: "escola",
        esq: "caio",
        dir: "aluna1",
        diz: [
          ["esq", "A mensagem me chamou!"],
          ["dir", "Só quem faltou!"],
        ],
      }),
    ],
  },
};

/* ---------- conectivos: os recados da padaria no dia do bolo de Dona Lúcia ---------- */
stories.conectivos = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Hoje Dona Lúcia precisa buscar o bolo da festa.",
        fundo: "casa",
        quem: "aluna2",
        ideia: "bolo",
      }),
      ATOS.frase({
        fala: "Cai um temporal, e Ana avisa os clientes.",
        fundo: "padaria",
        suporte: "mensagem",
        texto: "Choveu, mas abrimos.",
      }),
      ATOS.conversa({
        fala: "Lúcia só bate o olho em “choveu” e quase desiste.",
        fundo: "casa",
        esq: "aluna2",
        diz: [["esq", "Vou comprar em outro lugar!"]],
      }),
      ATOS.pensa({
        fala: "São duas ideias numa frase. Qual delas pesa mais?",
        fundo: "casa",
        quem: "aluna2",
        ideia: "=abriu?",
      }),
    ],
    2: [
      ATOS.frase({
        fala: "No dia seguinte, Caio repassa o aviso e muda uma palavra.",
        fundo: "padaria",
        suporte: "mensagem",
        texto: "Choveu, *mas* abrimos.",
        troca: "portanto",
      }),
      ATOS.conversa({
        fala: "Um cliente liga sem entender o aviso.",
        fundo: "padaria",
        esq: "velho",
        dir: "caio",
        diz: [
          ["esq", "Abriram por causa da chuva?"],
          ["dir", "Não! Mesmo com ela."],
        ],
      }),
    ],
    3: [
      ATOS.pensa({
        fala: "Na hora de buscar o bolo, há fila até a calçada.",
        fundo: "rua",
        quem: "aluna2",
        ideia: "relogio",
      }),
      ATOS.frase({
        fala: "Em casa, Lúcia conta à filha como foi.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "A fila era longa, porém andou rápido.",
      }),
    ],
    4: [
      ATOS.frase({
        fala: "À tarde a rua alaga, e Ana deixa um bilhete na porta.",
        fundo: "rua",
        suporte: "bilhete",
        texto: "Fechei porque choveu.",
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "Na festa, Lúcia quer saber como Ana começou.",
        fundo: "casa",
        esq: "aluna2",
        dir: "ana",
        diz: [
          ["esq", "Como virou padeira?"],
          ["dir", "Vou te contar."],
        ],
      }),
      ATOS.frase({
        fala: "Ana resume a história numa frase.",
        fundo: "casa",
        suporte: "bilhete",
        texto: "Ana estudou para abrir a loja.",
      }),
    ],
    8: [
      ATOS.mostra({
        fala: "Outro dia, o forno da padaria quebra cedo.",
        figs: [
          ["=forno+x", "quebrou"],
          ["pao", "atrasados"],
        ],
      }),
      ATOS.frase({
        fala: "Ana escreve a quem ficou esperando.",
        fundo: "padaria",
        suporte: "mensagem",
        texto: "O forno quebrou. Isso atrasou os pães.",
      }),
    ],
  },
};

/* ---------- verbos: a enfermeira Bia e as anotações sobre seu Jorge ---------- */
stories.verbos = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Bia, enfermeira, começa o turno e vai cuidar de seu Jorge.",
        fundo: "escritorio",
        quem: "aluna1",
        ideia: "remedio",
      }),
      ATOS.frase({
        fala: "A colega do turno anterior deixou esta anotação.",
        fundo: "escritorio",
        suporte: "bilhete",
        texto: "Seu Jorge tomava o remédio.",
      }),
      ATOS.pensa({
        fala: "Bia trava. Ele já tomou tudo ou parou no meio?",
        fundo: "escritorio",
        quem: "aluna1",
        ideia: "=dar?",
      }),
    ],
    2: [
      ATOS.conversa({
        fala: "O médico chega para ver o paciente e a cama está vazia.",
        fundo: "escritorio",
        esq: "caio",
        dir: "aluna1",
        diz: [
          ["esq", "Cadê o seu Jorge?"],
          ["dir", "Já explico."],
        ],
      }),
    ],
    3: [
      ATOS.frase({
        fala: "O médico perdeu a visita. Bia registra o que houve.",
        fundo: "escritorio",
        suporte: "bilhete",
        texto: "Quando o médico chegou, seu Jorge já saíra.",
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Seu Jorge volta e pergunta pelo próximo exame.",
        fundo: "casa",
        esq: "velho",
        dir: "aluna1",
        diz: [
          ["esq", "E o exame de amanhã?"],
          ["dir", "Vou conferir."],
        ],
      }),
    ],
    5: [
      ATOS.pensa({
        fala: "Perto do meio-dia, um cheiro de comida entra no quarto.",
        fundo: "casa",
        quem: "velho",
        ideia: "=hum...",
      }),
      ATOS.frase({
        fala: "Seu Jorge pergunta a Bia.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "Que cheiro bom! Será o almoço?",
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "Hora do remédio, e seu Jorge está distraído.",
        fundo: "casa",
        esq: "aluna1",
        dir: "velho",
        diz: [
          ["esq", "Tome o remédio!"],
          ["dir", "Talvez eu tome..."],
        ],
      }),
    ],
    8: [
      ATOS.tempo({
        fala: "Seu Jorge passa a noite acordado.",
        marcos: [
          ["1h", "acordado"],
          ["5h", "ainda acordado"],
        ],
      }),
      ATOS.frase({
        fala: "Bia deixa um recado para o médico.",
        fundo: "escritorio",
        suporte: "bilhete",
        texto: "Se seu Jorge dormisse mais, melhoraria.",
      }),
    ],
  },
};

/* ---------- pontos: Caio organiza o campeonato do bairro ---------- */
stories.pontos = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Caio organiza o campeonato de futebol do bairro.",
        fundo: "rua",
        quem: "caio",
        ideia: "=jogos",
      }),
      ATOS.frase({
        fala: "Ele manda imprimir cem cartazes com o horário.",
        fundo: "rua",
        suporte: "cartaz",
        texto: "Os jogos de sábado, começam cedo.",
      }),
      ATOS.mostra({
        fala: "A gráfica entrega tudo, e Caio paga.",
        figs: [
          ["impressora", "gráfica"],
          ["dinheiro", "cartazes pagos"],
        ],
      }),
      ATOS.conversa({
        fala: "O juiz, seu Antônio, vê um erro. Caio vai ter de refazer.",
        fundo: "rua",
        esq: "velho",
        dir: "caioTriste",
        diz: [
          ["esq", "Tire essa vírgula."],
          ["dir", "Pagar de novo?"],
        ],
      }),
    ],
    2: [
      ATOS.frase({
        fala: "No cartaz novo, ele acrescenta um aviso sobre o tempo.",
        fundo: "rua",
        suporte: "cartaz",
        texto: "O jogo, se chover, será adiado.",
      }),
    ],
    3: [
      ATOS.frase({
        fala: "O juiz manda um recado, que vai para o grupo dos times.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "O juiz disse que, se chover, não vem.",
      }),
      ATOS.pensa({
        fala: "A linha não coube. Caio pensa em apagar a primeira vírgula.",
        fundo: "casa",
        quem: "caio",
        ideia: "=apago?",
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Na véspera, o juiz liga preocupado.",
        fundo: "casa",
        esq: "velho",
        dir: "caio",
        diz: [
          ["esq", "Está tudo pronto?"],
          ["dir", "Quase. Falta algo."],
        ],
      }),
    ],
    5: [
      ATOS.frase({
        fala: "No primeiro jogo, Caio anota no diário do campeonato.",
        fundo: "rua",
        suporte: "bilhete",
        texto: "O juiz apitou, e o time saiu.",
      }),
    ],
    6: [
      ATOS.mostra({
        fala: "Na final, o apito quebra antes de começar.",
        figs: [
          ["=apito+x", "quebrado"],
          ["relogio", "jogo atrasado"],
        ],
      }),
      ATOS.frase({
        fala: "Caio avisa as famílias que esperam em casa.",
        fundo: "rua",
        suporte: "mensagem",
        texto: "O apito quebrou, e o jogo atrasou.",
      }),
    ],
  },
};

/* ---------- concorda: o relatório que a chefe de Caio devolve ---------- */
stories.concorda = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Caio é estagiário numa loja e quer acertar o relatório.",
        fundo: "escritorio",
        quem: "caio",
        ideia: "doc",
      }),
      ATOS.frase({
        fala: "Ele escreve a primeira linha e entrega.",
        fundo: "escritorio",
        suporte: "bilhete",
        texto: "A caixa de papéis chegaram.",
      }),
      ATOS.conversa({
        fala: "Dona Célia, a chefe, devolve a folha.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "caioTriste",
        diz: [
          ["esq", "Refaça, por favor."],
          ["dir", "Mas são papéis!"],
        ],
      }),
    ],
    2: [
      ATOS.frase({
        fala: "Na outra semana, Dona Célia escreve no mural.",
        fundo: "escritorio",
        suporte: "quadro",
        texto: "Raros são os atrasos.",
      }),
    ],
    3: [
      ATOS.mostra({
        fala: "Vários clientes escrevem reclamando no mesmo dia.",
        figs: [
          ["grupo", "clientes"],
          ["env", "reclamações"],
        ],
      }),
      ATOS.frase({
        fala: "Caio conta isso no relatório.",
        fundo: "escritorio",
        suporte: "bilhete",
        texto: "Desses clientes, muitas reclamações chegaram.",
      }),
    ],
    4: [
      ATOS.conversa({
        fala: "Caio agora relê tudo antes de entregar.",
        fundo: "escritorio",
        esq: "caio",
        diz: [["esq", "Quero entregar sem erro."]],
      }),
    ],
    5: [
      ATOS.mostra({
        fala: "No fim do mês, falta contar as festas atendidas.",
        figs: [
          ["bolo", "três festas"],
          ["calendario", "no mês"],
        ],
      }),
      ATOS.pensa({
        fala: "Se errar, o relatório volta outra vez.",
        fundo: "escritorio",
        quem: "caio",
        ideia: "=haver...",
      }),
    ],
    6: [
      ATOS.conversa({
        fala: "Dona Célia pede o resultado da pesquisa com clientes.",
        fundo: "escritorio",
        esq: "aluna2",
        dir: "caio",
        diz: [
          ["esq", "Quantos voltaram?"],
          ["dir", "68 em cada 100."],
        ],
      }),
    ],
  },
};

/* ---------- crase: as placas da barbearia do Beto ---------- */
stories.crase = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Beto vai abrir uma barbearia e encomenda as placas.",
        fundo: "rua",
        quem: "betoFeliz",
        ideia: "=barbearia",
      }),
      ATOS.conversa({
        fala: "O pintor, seu Jairo, avisa: placa refeita é paga de novo.",
        fundo: "rua",
        esq: "velho",
        dir: "betoFeliz",
        diz: [
          ["esq", "Confira o texto."],
          ["dir", "Pode deixar."],
        ],
      }),
      ATOS.frase({
        fala: "A primeira placa leva o lema do salão.",
        fundo: "rua",
        suporte: "cartaz",
        texto: "O corte de que eu gosto.",
      }),
      ATOS.pensa({
        fala: "Beto estranha. Esse “de” precisa mesmo estar ali?",
        fundo: "rua",
        quem: "betoFeliz",
        ideia: "=de?",
      }),
    ],
    2: [
      ATOS.frase({
        fala: "A segunda placa mostra o caminho dentro do salão.",
        fundo: "escritorio",
        suporte: "cartaz",
        texto: "Vá à recepção.",
      }),
    ],
    3: [
      ATOS.frase({
        fala: "Seu Jairo rascunha a faixa da inauguração.",
        fundo: "rua",
        suporte: "cartaz",
        texto: "Venha a festa de abertura.",
      }),
      ATOS.pensa({
        fala: "Se sair errada, Beto paga outra. Pode pintar assim?",
        fundo: "rua",
        quem: "betoFeliz",
        ideia: "=pinta?",
      }),
    ],
    5: [
      ATOS.frase({
        fala: "Os clientes erram a porta. Falta uma indicação.",
        fundo: "rua",
        suporte: "cartaz",
        texto: "Entrada à direita.",
      }),
    ],
    6: [
      ATOS.frase({
        fala: "A última placa vai para a vitrine.",
        fundo: "rua",
        suporte: "cartaz",
        texto: "Começamos a atender hoje.",
      }),
      ATOS.conversa({
        fala: "Com o pincel na mão, o pintor pergunta.",
        fundo: "rua",
        esq: "velho",
        dir: "betoFeliz",
        diz: [
          ["esq", "Esse “a” leva acento?"],
          ["dir", "Deixe eu ver."],
        ],
      }),
    ],
  },
};

/* ---------- pronomes: a carta de Ana para o emprego novo de Caio ---------- */
stories.pronomes = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Caio quer um emprego novo e pede a Ana uma carta.",
        fundo: "padaria",
        quem: "caio",
        ideia: "doc",
      }),
      ATOS.frase({
        fala: "Ana começa a escrever.",
        fundo: "padaria",
        suporte: "bilhete",
        texto: "Caio tornou-se meu braço direito.",
      }),
      ATOS.conversa({
        fala: "A carta vai para a empresa. Caio quer tudo certo.",
        fundo: "padaria",
        esq: "caio",
        dir: "ana",
        diz: [
          ["esq", "O “se” fica aí?"],
          ["dir", "Pode mudar?"],
        ],
      }),
    ],
    2: [
      ATOS.frase({
        fala: "Ana escreve outra linha, e o “se” muda de lado.",
        fundo: "padaria",
        suporte: "bilhete",
        texto: "Ele não se atrasou uma vez.",
      }),
    ],
    3: [
      ATOS.frase({
        fala: "Na carta, Ana elogia a pontualidade.",
        fundo: "padaria",
        suporte: "bilhete",
        texto: "Caio nunca se atrasa.",
      }),
      ATOS.conversa({
        fala: "Caio quer o “se” depois do verbo, para ficar chique.",
        fundo: "padaria",
        esq: "caio",
        dir: "ana",
        diz: [
          ["esq", "Põe no fim!"],
          ["dir", "Será que pode?"],
        ],
      }),
    ],
    4: [
      ATOS.lista({
        fala: "Caio lê o anúncio da vaga, cheio de acentos.",
        fundo: "casa",
        suporte: "papel",
        titulo: "Vaga de auxiliar",
        linhas: ["Apoio ao médico", "Cuidar do histórico", "Anotar a saída", "Trabalho em dias úteis"],
      }),
    ],
    5: [
      ATOS.celular({
        fala: "O formulário pede duas áreas de interesse.",
        titulo: "Inscrição",
        campos: [
          ["Área 1", "água"],
          ["Área 2", "saúde"],
        ],
      }),
    ],
    6: [
      ATOS.frase({
        fala: "No fim, Caio diz o setor que procura.",
        fundo: "casa",
        suporte: "mensagem",
        texto: "Quero trabalhar com bem-estar.",
      }),
    ],
  },
};

/* ---------- leitura: o bilhete da padaria que virou boato ---------- */
stories.leitura = {
  antes: {
    1: [
      ATOS.mostra({
        fala: "Numa tarde, Beto vê a padaria de porta fechada.",
        figs: [
          ["=fechado", "a padaria"],
          ["relogio", "ainda cedo"],
        ],
      }),
      ATOS.frase({
        fala: "Uma vizinha deixou um bilhete contando o que viu.",
        fundo: "rua",
        suporte: "bilhete",
        texto: "Ana fechou a loja mais cedo e levou o guarda-chuva.",
      }),
      ATOS.pensa({
        fala: "Beto começa a imaginar mil motivos. Mas o que está ali?",
        fundo: "rua",
        quem: "betoFeliz",
        ideia: "=por quê?",
      }),
    ],
    2: [
      ATOS.conversa({
        fala: "Beto passa a notícia adiante, do jeito dele.",
        fundo: "rua",
        esq: "betoFeliz",
        dir: "aluna2",
        diz: [
          ["esq", "A loja estava vazia!"],
          ["dir", "Vai fechar?"],
        ],
      }),
    ],
    3: [
      ATOS.conversa({
        fala: "O boato chega a Ana, que já perdeu uma encomenda.",
        fundo: "padaria",
        esq: "ana",
        dir: "betoFeliz",
        diz: [
          ["esq", "Quem disse isso?"],
          ["dir", "Só contei..."],
        ],
      }),
    ],
    4: [
      ATOS.frase({
        fala: "Depois de ouvir a freguesia, Ana põe um cartaz.",
        fundo: "padaria",
        suporte: "cartaz",
        texto: "Muitos clientes da Ana preferem bolo.",
      }),
      ATOS.conversa({
        fala: "Beto lê e corre para a cozinha.",
        fundo: "padaria",
        esq: "betoFeliz",
        dir: "ana",
        diz: [
          ["esq", "A maioria quer bolo!"],
          ["dir", "Vou assar mais!"],
        ],
      }),
    ],
    5: [
      ATOS.pensa({
        fala: "Ana resolve escrever um texto sobre a padaria.",
        fundo: "padaria",
        quem: "ana",
        ideia: "doc",
      }),
    ],
  },
  depois: {
    4: [
      ATOS.mostra({
        fala: "Se Ana assasse pelo que Beto disse, sobraria bolo.",
        figs: [
          ["bolo", "assados demais"],
          ["dinheiro+x", "prejuízo"],
        ],
      }),
    ],
  },
};

/* ---------- reescrita: os avisos da biblioteca que Caio reescreve ---------- */
stories.reescrita = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Dona Célia cuida da biblioteca e quer um cartaz novo.",
        fundo: "escola",
        quem: "aluna2",
        ideia: "livro",
      }),
      ATOS.conversa({
        fala: "Ela pede a Caio, o ajudante, que reescreva o aviso.",
        fundo: "escola",
        esq: "aluna2",
        dir: "caio",
        diz: [
          ["esq", "Deixe mais bonito."],
          ["dir", "Pode deixar!"],
        ],
      }),
      ATOS.frase({
        fala: "O cartaz antigo diz assim.",
        fundo: "escola",
        suporte: "cartaz",
        texto: "A biblioteca só empresta livros.",
      }),
      ATOS.pensa({
        fala: "Se Caio mexer na frase, o que precisa continuar igual?",
        fundo: "escola",
        quem: "caio",
        ideia: "=mexo?",
      }),
    ],
    2: [
      ATOS.frase({
        fala: "Caio muda uma palavra de lugar e cola o cartaz.",
        fundo: "escola",
        suporte: "cartaz",
        texto: "Só a biblioteca empresta livros.",
      }),
    ],
    3: [
      ATOS.frase({
        fala: "Um aluno conta como reagiu a um recado de Célia.",
        fundo: "escola",
        suporte: "bilhete",
        texto: "Lendo o bilhete, sorri.",
      }),
    ],
    4: [
      ATOS.frase({
        fala: "Caio faz um mural de elogios à equipe.",
        fundo: "escola",
        suporte: "quadro",
        texto: "Célia tem coração de ouro.",
      }),
    ],
    5: [
      ATOS.mostra({
        fala: "Graças a Célia, um autor aceitou visitar a escola.",
        figs: [
          ["aluna2", "Célia"],
          ["livro", "o autor"],
        ],
      }),
      ATOS.frase({
        fala: "Caio agradece no jornal da escola.",
        fundo: "escola",
        suporte: "bilhete",
        texto: "Célia foi a ponte entre Caio e o autor.",
      }),
    ],
    6: [
      ATOS.frase({
        fala: "Para a visita, Caio pede cadeiras à direção.",
        fundo: "escola",
        suporte: "bilhete",
        texto: "E aí, manda umas cadeiras!",
      }),
      ATOS.conversa({
        fala: "A direção devolve o pedido: tem de ser um documento.",
        fundo: "escola",
        esq: "velho",
        dir: "caioTriste",
        diz: [
          ["esq", "Assim não dá."],
          ["dir", "Vou refazer."],
        ],
      }),
    ],
  },
  depois: {
    2: [
      ATOS.conversa({
        fala: "O clube de leitura, que também empresta, vem reclamar.",
        fundo: "rua",
        esq: "velho",
        dir: "caio",
        diz: [
          ["esq", "E eu não empresto?"],
          ["dir", "Ops!"],
        ],
      }),
    ],
  },
};

/* ---------- oficio: o pedido de Bia que voltou ---------- */
stories.oficio = {
  antes: {
    1: [
      ATOS.pensa({
        fala: "Bia entrou num órgão público e precisa pedir computadores.",
        fundo: "orgao",
        quem: "aluna1",
        ideia: "pc",
      }),
      ATOS.frase({
        fala: "Ela capricha para impressionar.",
        fundo: "orgao",
        suporte: "bilhete",
        texto: "Venho, mui humildemente, rogar uns computadores.",
      }),
      ATOS.conversa({
        fala: "A chefe devolve. Sem refazer, não há computador.",
        fundo: "orgao",
        esq: "aluna2",
        dir: "aluna1",
        diz: [
          ["esq", "Refaça, Bia."],
          ["dir", "Ficou tão chique!"],
        ],
      }),
    ],
    2: [
      ATOS.pensa({
        fala: "Na nova versão, Bia fica entre duas aberturas.",
        fundo: "orgao",
        quem: "aluna1",
        ideia: "=qual?",
      }),
    ],
    3: [
      ATOS.conversa({
        fala: "Um servidor antigo dá um palpite sobre o nome.",
        fundo: "orgao",
        esq: "velho",
        dir: "aluna1",
        diz: [
          ["esq", "É memorando."],
          ["dir", "É esse o nome?"],
        ],
      }),
    ],
    4: [
      ATOS.celular({
        fala: "Depois, Bia precisa avisar o setor de compras.",
        titulo: "Novo e-mail",
        campos: [
          ["Para", "Compras"],
          ["Assunto", "Computadores"],
        ],
        botoes: ["Enviar"],
      }),
    ],
    5: [
      ATOS.pensa({
        fala: "Falta o começo e o fim. Como chamar quem vai ler?",
        fundo: "orgao",
        quem: "aluna1",
        ideia: "=Oi?",
      }),
    ],
    6: [
      ATOS.tempo({ fala: "Um ano depois, Bia passa a chefiar um setor.", marcos: [["1", "ano depois"]] }),
      ATOS.passa({
        fala: "Ela escreve a um colega que chefia outro setor.",
        de: ["aluna", "Bia, chefe"],
        para: ["betoFeliz", "outro chefe"],
        coisa: "doc",
      }),
    ],
  },
};
