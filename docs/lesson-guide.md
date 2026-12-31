# Guia de montagem das aulas

Vale para todos os professores. O aluno é adulto, formado em TI e está quase do zero na teoria. Estuda no celular e no computador para a ANPD, cargo de TI, banca Cebraspe.

## O que ele pediu

Ele leu a pergunta "Este sim vale? O site avisa: se continuar aqui, entendemos que aceitou tudo" e não entendeu: *"tá esquisito, sem contexto. Você tem que gerar uma situação: imagine que o Beto esteja em tal lugar, recebeu isso..."*. Aprovou a versão em que a história acontece primeiro, sozinha, sem cliques, e a pergunta vem depois.

História aprovada: Beto está no ônibus, amanhã é aniversário da filha → abre a loja da Ana no celular → um aviso aparece no pé da página, ele nem lê → escolhe o bolo → no dia seguinte chega propaganda de outras lojas → ele reclama, a padaria diz "você continuou no site, então aceitou" → **pergunta**: Beto deu consentimento? → depois da resposta, o jeito certo: o site pergunta e ele escolhe.

O que faz ela funcionar: **quem** (Beto), **onde** (ônibus), **o que ele quer** (bolo), **o que acontece**, **qual é o problema**, e a pergunta é sobre a pessoa, não sobre um termo solto.

## A tarefa em cada aula

1. **Leia a aula inteira** (`frontend/src/content/<matéria>/lessons.ts`): passos, jeitos, reais, porques.
2. **Escolha UMA situação** que sustente a aula toda, do começo ao fim, e que faça o assunto ser *necessário* para resolver o problema da pessoa. A situação tem de ser real para o assunto: não force a padaria. Vale consultório, escola, prefeitura, condomínio, aplicativo de entrega, hospital, campeonato, banco. Varie entre as aulas: não comece todas no ônibus nem todas com bolo.
3. **Abertura** (`antes: { 1: [...] }`): de 3 a 6 cenas (cada uma leva uns 10 segundos: primeiro só a frase, depois o desenho, depois uma pausa; o ritmo está em `RITMO`, em `frontend/src/content/animation/ritmo.ts`). Apresenta pessoa, lugar, desejo e o problema, e termina deixando a dúvida que a explicação do passo 1 responde.
4. **Antes de cada pergunta da aula** (passo com `op`): de 1 a 4 cenas que continuam a mesma história e montam o caso perguntado. Depois delas a pessoa tem de saber quem, onde e o que aconteceu, sem precisar adivinhar.
5. **Depois da resposta** (`depois`), só quando mostrar o jeito certo ensina: 1 ou 2 cenas. Não é obrigatório.
6. **Reescreva o texto dos passos** (`t`, `txt`, `op`, `sim`, `nao`, `blocos`, `bt`) para entrar na situação:
   - A pergunta cita a pessoa e o fato: "Beto deu consentimento para a propaganda?" em vez de "Este sim vale?".
   - A explicação parte do que acabou de acontecer com a pessoa e só depois dá o nome técnico.
   - `sim` e `nao` dizem por quê usando o fato da história. `nao` diz onde o raciocínio escorregou.
   - O texto da pergunta não repete a história inteira: ela acabou de passar. Mas precisa ser entendido por quem pulou a animação: uma frase com o fato basta.
7. **Revise os `d`** (desenhos) dos passos que mudaram, para combinar com a situação, e os `jeitos`, se citarem algo que não existe mais. Os `jeitos` podem continuar com outra comparação: servem para isso.
8. **Aproveite para corrigir** o que estiver confuso, errado ou solto. Conteúdo técnico tem de estar certo para a banca.

## O que não pode

- Mudar `id`, a quantidade, a ordem ou o tipo dos passos (explicação, pergunta, questão real). O progresso salvo do aluno depende disso.
- Mudar o texto ou o gabarito de questão real, trocar uma por outra, ou mexer em `revisao`, `chaves`, `depois` (da aula) e `fontes`. Pode mexer em `por`, `arte` e `porques`.
- Inventar lei, número, data, produto, estudo ou estatística. História é história; a regra técnica tem de ser verdadeira e estar nas `fontes` da aula. Na dúvida, confira na fonte. Se não conseguir confirmar, não escreva e avise.
- Entregar a resposta: a história mostra o fato, nunca o julgamento. Nada de selo ✓ ou ✗, "errado" ou o termo técnico da resposta antes da pergunta.
- Perguntar o que ainda não foi explicado, inclusive a palavra que nomeia o assunto (dizer "comutação de circuitos" sem dizer o que é comutação não vale). Termo técnico só aparece na história depois de explicado na aula; antes, use palavras comuns.
- Tornar a questão real impossível: tudo o que ela cobra continua sendo ensinado antes. Confira, uma a uma, se o seu texto novo não tirou um termo que a questão usa.
- Dica, desenho ou pergunta com frase genérica, brincadeira de IA ou enrolação. Nada de "Imagine que" em toda aula.
- Pessoa real, marca real ou imagem de fora.

## Jeito de escrever

- Português do Brasil, frases curtas, uma ideia por frase. Palavra comum primeiro, termo técnico depois, em `<b>`.
- Fala da cena: no máximo 80 letras, conta o que acontece ("Beto toca no aviso para fechar."), sem narrar o desenho ("Vemos um celular").
- Uma ideia por cena. O que está escrito no desenho não repete a fala.
- `t` até umas 35 letras. `txt` até umas 200. Opções curtas e de tamanho parecido; a certa não pode ser sempre a mais comprida.
- Personagens com nome: Ana é a dona da padaria, Beto e Caio trabalham com ela ou são clientes. Pode criar outros (Dona Lúcia, professora Rita...), usando `aluna1`, `aluna2`, `jovem`, `velho`. `golpista` e `sombra` são os vilões.

## Como escrever as cenas

No arquivo `frontend/src/content/<matéria>/stories.ts`:

```js
stories.idDaAula = {
  antes:  { 1: [ATOS.pensa({...}), ATOS.celular({...})], 2: [ATOS.conversa({...})] },
  depois: { 2: [ATOS.celular({...})] }
};
```

O número é a posição do passo na lista (o primeiro, de `blocos`, é 0 e não recebe história). `antes` vale para explicação e pergunta; `depois`, só para pergunta. Questão real não recebe história.

Todo molde aceita `fala` (obrigatória) e `fundo`: `onibus rua padaria casa escritorio escola orgao servidores` (sem fundo, fica a cor da aula).

| Molde | Para quê | Campos |
|---|---|---|
| `ATOS.conversa` | uma ou duas pessoas falando | `esq`, `dir`: pessoa. `diz: [["esq", "texto"], ["dir", "texto"]]`, um balão por pessoa (2 linhas de 18 letras; com uma pessoa só, 2 de 25). `muda: { esq: "caioTriste" }` troca o rosto no fim |
| `ATOS.pensa` | o que a pessoa quer | `quem`, `ideia`: figura ou `"=texto"` |
| `ATOS.celular` | tela do celular | `titulo` e um miolo: `itens: [[figura, texto]]` (até 4, texto 2 linhas de 8 letras), ou `texto` (5 linhas de 20), ou `campos: [[nome, valor]]` (até 3). Mais `botoes: [...]` (com texto ou campos), `aviso: "..."`, `toque`: nº do item ou botão, ou `"aviso"` |
| `ATOS.lista` | tela do computador, papel ou quadro | `suporte`: `tela papel quadro`; `titulo`; `linhas`: até 5, `"texto"` ou `["texto", "ok"/"x"/"on"]` (30 letras; papel, 26) |
| `ATOS.mostra` | de 1 a 4 figuras com nome, uma por vez | `figs: [[figura, nome]]` |
| `ATOS.passa` | algo vai de um lado ao outro | `de`, `meio` (opcional), `para`: `[figura, nome]`; `coisa`: figura ou `"=texto"`; `vira`: em que a coisa se transforma no meio; `barra: true`: o meio não deixa passar; `volta`: o que volta |
| `ATOS.tempo` | passa o tempo | `marcos: [["1", "dia depois"], ["30", "dias depois"]]` |
| `ATOS.frase` | frase escrita palavra por palavra | `texto` com `*trecho*` marcado; `troca`: risca o trecho e escreve outro; `nota`; `suporte`: `cartaz quadro bilhete mensagem` |

Pessoas: `ana beto betoFeliz betoPadeiro caio caioTriste golpista sombra aluna1 aluna2 jovem velho`. `beto` tem cara de bravo: no começo da história use `betoFeliz`.

Figuras: `ana beto betoFeliz padeiro caio caioTriste golpista sombra grupo aluna jovem velho loja predio banco pc tela fone wifi roteador switch servidor camera robo chave chaveiro chaveusb cad escudo muro porta digital olho lupa crach pulseira ingresso env doc livro caderno agenda calendario relogio cart dinheiro bolo pao cafe remedio coracao balanca lixeira megafone voz pacote carro onibus extintor quadro prego impressora fones casa escola hospital aluna2 certo errado`, ou `"=texto"` para uma caixinha escrita. `+ok` e `+x` no fim põem o selo (só depois da resposta ou em explicação).

Se nenhum molde servir, a cena pode ser desenhada à mão: `{ fala, desenho, move(tl, q) }`, como nas cenas da aula `bases` em `frontend/src/content/dados/stories.ts`. Use pouco. **Varie os moldes**: três `conversa` seguidas viram diálogo chato.

**Capa da aula:** se a capa pronta não combina com a sua história, escreva no topo da aula `capa: [["figura"], "pessoaEsquerda", "pessoaDireita"]` (de 1 a 3 figuras no meio; a pessoa da direita é opcional). Vale também para `"=texto"`. A capa abre a aula: não mostre a resposta.

**Desenho antigo de passo:** passo sem `d` usa um desenho fixo de `frontend/src/content/drawings/scenes/`. Se ele não combina ou entrega a resposta, ponha um `d` no passo.

**Frase não fica no vazio:** em `ATOS.frase`, `ATOS.lista` e `ATOS.passa` use `fundo` sempre que a cena tiver lugar.

## Conferir antes de entregar

Na pasta `estudo-anpd`:

1. `npm run check-content -- <matéria> --historias` — limites e ligações. Tem de dar ✓.
2. `npm run lesson-photos -- aula1 aula2` (na pasta `frontend`) — até 2 aulas por comando; pode rodar 2 comandos ao mesmo tempo, não mais. Tem de dar ✓.
3. **Abra as imagens** `frontend/photos/<aula>-historia.png` e `frontend/photos/<aula>-aula.png` e olhe de verdade: texto coberto, figura cortada, cena sem sentido, pergunta que não se entende.
4. Releia a aula como o aluno, na ordem em que aparece: história, passo, história, pergunta, resposta. Em cada pergunta: *eu sei quem, onde e o que aconteceu? A resposta já foi ensinada? O desenho entrega a resposta?*

## Limites do trabalho

- Mexa **só** em `frontend/src/content/<sua matéria>/lessons.ts` e `frontend/src/content/<sua matéria>/stories.ts`. Outros professores trabalham ao mesmo tempo nos arquivos deles. Precisa de algo em arquivo comum (figura nova, palavra em `PALAVRAS`, molde)? Escreva no relatório.
- Não faça commit, não use `git checkout`, `stash` ou `reset`, não abra nem feche o Chrome do usuário, não encerre processos que não são seus.
- Trabalhe de 2 em 2 aulas: escreva, confira, olhe, corrija, siga. Vá até a última aula da matéria.
- Relatório final curto: aulas prontas com a situação de cada uma em uma linha, o que ficou em dúvida, erros de conteúdo encontrados e corrigidos (com a fonte), pedidos para arquivos comuns.

## Regras das aulas

- Questão só entra se tudo o que é preciso para responder já foi ensinado. Questão misturada fica para a revisão.
- Cada explicação ganha `jeito`: primeiro outra comparação, depois passo a passo (`jeitos`, no arquivo da matéria). Vale para todas as aulas.
- O desenho do outro jeito sai de um modelo pronto (`MODELOS` em `frontend/src/content/drawings/models.ts`): `compara`, `lista`, `caminho`, `muda` e `frases`. A aula só escreve `d: ["compara", [figura, nome, linha, nota], [...]]`. As figuras prontas estão em `FIG`; `"=texto"` faz uma caixinha escrita. Desenho próprio, só se nenhum modelo servir.
- Antes de salvar: `npm run check-content`. Ele aponta desenho, explicação, significado ou gabarito que falta. Não diz se a explicação é boa.
- Palavra difícil em questão real entra em `dicas`, com o significado em `PALAVRAS`. A dica não pode entregar a resposta.
- Na pergunta, o desenho e o texto não repetem a mesma frase nem dão pista da resposta.
- Assunto sem questão real que sirva usa frase de treino (`TREINO`, em `frontend/src/content/practice.ts`), escrita a partir da fonte. Na tela ela aparece como "Treino", nunca como questão de prova.
- Norma muda: conferir a vigência antes de usar questão antiga. A PNSI atual é o Decreto 12.572/2025 e a E-Ciber, o 12.573/2025; questões sobre o 9.637/2018 e o 10.222/2020 ficaram de fora.
