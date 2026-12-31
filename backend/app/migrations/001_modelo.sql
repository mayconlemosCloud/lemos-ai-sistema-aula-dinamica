-- 1. CONTEÚDO: copiado dos arquivos das aulas (conteudo.py). O texto se escreve lá, não aqui.
create table ajustes (chave text primary key, valor text not null) strict;
create table aulas (id text primary key, materia text not null, nome text not null, ordem integer not null) strict;
create table conceitos (
  id text primary key,                       -- aula.conceito, ex.: dado.sensivel
  aula_id text not null references aulas,
  nome text not null, ordem integer not null,
  confusao text                              -- o engano mais comum neste conceito
) strict;
create table perguntas (
  id text primary key,                       -- aula:alvo, ex.: dado:p5 ou dado:cpf
  aula_id text not null references aulas,
  conceito_id text not null references conceitos,
  alvo text not null, origem text not null,  -- origem: 'Aula', 'Treino' ou a prova de onde veio
  uso text not null check (uso in ('aula', 'revisao', 'treino')),
  grau integer not null check (grau between 1 and 4),
  ativa integer not null default 1 check (ativa in (0, 1)),
  unique (aula_id, alvo)
) strict;
create table versoes (                       -- a resposta antiga continua ligada ao texto que o aluno leu
  id integer primary key, pergunta_id text not null references perguntas,
  impressao text not null, titulo text not null, texto text not null, opcoes text not null check (json_valid(opcoes)),
  certa text not null, porque text not null, criada_em integer not null
) strict;
create index versoes_pergunta on versoes (pergunta_id, id);

-- 2. FATOS: só acrescenta. Os gatilhos impedem mudar ou apagar.
create table respostas (
  id text primary key, versao_id integer not null references versoes, pergunta_id text not null references perguntas,
  dia text not null check (dia glob '????-??-??'), quando integer not null,
  certo integer not null check (certo in (0, 1)), escolhida text,          -- vazio: "não sei ainda"
  repete integer not null check (repete in (0, 1)),                        -- repetição logo depois do erro não mede nível
  dica integer not null default 0 check (dica between 0 and 5),            -- até qual pista precisou
  modo text not null check (modo in ('aula', 'revisao', 'erros', 'treino'))
) strict;
create index respostas_pergunta on respostas (pergunta_id, quando);
create index respostas_quando on respostas (quando);
create table pedidos (                       -- "Explica de outro jeito"
  id text primary key, conceito_id text not null references conceitos, dia text not null, quando integer not null
) strict;
create trigger respostas_fixas before update on respostas begin select raise(abort, 'resposta não muda'); end;
create trigger respostas_ficam before delete on respostas begin select raise(abort, 'resposta não se apaga'); end;

-- 3. ESTADO: onde o aluno está. O nível por conceito não fica guardado: nivel.py calcula a partir das respostas.
create table progresso_aula (
  aula_id text primary key,                  -- sem ligação formal: vem do navegador e pode ser de aula antiga
  parou_em integer, feito text, revisar_em text, revisoes_certas integer,
  resto text not null default '{}' check (json_valid(resto))
) strict;
create table edital_marcas (chave text primary key, nivel integer not null check (nivel in (1, 2))) strict;

-- 4. IA
create table chamadas_ia (                   -- tudo o que a IA recebeu e respondeu
  id integer primary key, finalidade text not null check (finalidade in ('orientar', 'conversar', 'anotar')),
  chave text, modelo text not null, instrucoes text not null,              -- instrucoes: versão do texto que diz como agir
  entrada text not null check (json_valid(entrada)), saida text, erro text,
  quando integer not null, durou_ms integer not null, tokens_entrada integer, tokens_saida integer,
  check ((saida is null) <> (erro is null))
) strict;
create index chamadas_chave on chamadas_ia (chave);
create table avaliacoes (chamada_id integer primary key references chamadas_ia, ajudou integer not null check (ajudou in (0, 1)), quando integer not null) strict;
create table conversas (
  id integer primary key, pergunta_id text not null references perguntas, conceito_id text not null references conceitos,
  momento text not null check (momento in ('antes', 'depois')),           -- pediu pista antes de responder, ou conversou depois do erro
  resposta_id text references respostas,                                  -- a resposta errada que abriu a conversa
  aberta_em integer not null, fechada_em integer, entendeu integer check (entendeu in (0, 1))
) strict;
create index conversas_conceito on conversas (conceito_id, aberta_em);
create table mensagens (
  id integer primary key, conversa_id integer not null references conversas, autor text not null check (autor in ('aluno', 'professor')),
  texto text not null, dica integer not null default 0 check (dica between 0 and 5), chamada_id integer references chamadas_ia, quando integer not null
) strict;
create index mensagens_conversa on mensagens (conversa_id, id);
create table anotacoes (                     -- a ficha do aluno
  id integer primary key, conceito_id text not null references conceitos, texto text not null,
  desde text not null, ate text, fim text check (fim in ('firmou', 'trocada', 'discordou')), chamada_id integer references chamadas_ia,
  check ((ate is null) = (fim is null))
) strict;
create unique index uma_anotacao_ativa on anotacoes (conceito_id) where ate is null;
create table anotacao_provas (
  anotacao_id integer not null references anotacoes, resposta_id text not null references respostas, primary key (anotacao_id, resposta_id)
) strict;

-- Para consultar à mão: cada resposta com o nome das coisas
create view v_respostas as
  select r.dia, a.materia, a.nome as aula, c.nome as conceito, p.grau, p.origem, v.texto, r.escolhida, v.certa, r.certo, r.dica, r.repete, r.modo, r.quando
  from respostas r join versoes v on v.id = r.versao_id join perguntas p on p.id = r.pergunta_id
  join conceitos c on c.id = p.conceito_id join aulas a on a.id = p.aula_id;
