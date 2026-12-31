-- Resposta de pergunta que o banco ainda não conhece: espera aqui e entra quando a aula chegar.
create table eventos_sem_pergunta (id text primary key, evento text not null check (json_valid(evento)), quando integer not null) strict;

-- Erros que a IA já leu para escrever a ficha. Antes valia o horário da última leitura, e alguns erros ficavam para trás.
create table erros_lidos (resposta_id text primary key references respostas, chamada_id integer not null references chamadas_ia) strict;
