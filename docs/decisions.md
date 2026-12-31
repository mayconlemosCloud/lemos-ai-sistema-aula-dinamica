# Decisões do projeto

O que foi escolhido e por quê. Antes de mudar a organização, leia aqui.

## Só front-end e back-end

Tudo o que roda está em `frontend/` ou `backend/`, no formato do projeto modelo oficial do FastAPI com React (`backend/app`, `frontend/src`, testes ao lado de cada um). `features/` vem do Bulletproof React. `services/`, `repositories/` e `data/` são escolha nossa.

## Quem pode usar quem

```
frontend:  routes → features → content, components, lib, client
backend:   api → services → repositories → core
```

- Uma feature não importa outra. Quem junta é a página, em `routes/`.
- `content/` não conhece React: é texto, desenho e descrição de cena.
- `plan`, `level` e `review` só fazem contas: não conhecem banco, web nem IA.
- SQL só em `repositories/` e `core/`.

O lint e um teste de arquitetura acusam quem quebrar essas regras.

## Nomes

Código e pastas em inglês. Ficam em português as palavras que vêm do edital, das aulas e do banco (`feito`, `gabarito`, `EDITAL`, `ATOS`): traduzir obrigaria a mudar os dados já guardados.

## As aulas moram no front

A tela precisa delas com desenho e animação. O back recebe só o texto, em `backend/app/data/lessons.json`, gerado por `npm run export-lessons`. Um teste acusa se ele ficou velho. Assim nenhum lado lê a pasta do outro.

## A regra mora no back

Quando revisar, o que está sabido e a ordem do dia são decididos em Python. A tela mostra e conta para o aluno.

## O navegador também guarda o progresso

Uma resposta não pode se perder se o servidor cair. Por isso o navegador guarda e depois envia. Antes de enviar pela primeira vez, a página compara com o banco. Depois, cada envio diz qual foi o último progresso que ela viu; se o banco andou desde então (outro navegador, aba esquecida), o servidor recusa e a página junta os dois. Na junção fica o mais adiantado de cada aula e, no empate, o gravado por último. A revisão de uma aula já feita é sempre a do banco, porque só ele a conclui. Efeito colateral aceito: um assunto desmarcado sem servidor pode voltar marcado.

## O professor de IA propõe, o programa confere

Nada que a IA escreve é gravado sem conferência, e uma pista que conta a resposta é descartada.

## SQLite, sem ORM

Um arquivo, uma pessoa, nada para instalar. Mudança de estrutura entra como arquivo novo em `backend/app/migrations/`, nunca editando os antigos, com cópia do banco antes.

## O que ficou de fora

Docker, login, Redux e DDD: resolvem problemas que um programa de uma pessoa não tem. Rever se houver mais de um usuário.

## Nada se apaga

Os desenhos recusados e as primeiras versões estão em `docs/archive/`. O sistema não usa nada de lá.
