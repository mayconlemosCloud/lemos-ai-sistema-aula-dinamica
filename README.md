<div align="center">

# 🎓 Lemos AI · Aula Dinâmica

**Aulas curtas e animadas que ensinam do zero, praticam junto e voltam no dia certo, com um professor de IA que dá pistas sem contar a resposta.**

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python_3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Claude](https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=anthropic&logoColor=white)

![Tela Hoje](docs/images/hoje.png)

</div>

O conteúdo de agora é o concurso da **ANPD**, cargo de Tecnologia da Informação (banca Cebraspe).

## ✨ O que ele faz

| | |
|---|---|
| 🎬 **60 aulas curtas** | Uma situação do dia a dia, animação, explicação, pergunta e questão real de prova |
| 📅 **Revisão no dia certo** | 7, 21 e 45 dias, conforme os acertos seguidos. Quem erra revê no dia seguinte |
| 🎯 **Treino no nível do aluno** | Do mais fácil ao mais difícil, só do que já foi estudado |
| 🤖 **Professor de IA** | Dá pistas sem contar a resposta e aponta por onde continuar. É opcional e usa o Claude Code do computador |
| ✅ **Edital completo** | Os 223 assuntos, com o que já foi estudado e o que já se sabe |

## 🖼️ Telas

| Abertura | Explicação | Pergunta | Questão real |
|---|---|---|---|
| ![](docs/images/aula-abertura.png) | ![](docs/images/aula-explicacao.png) | ![](docs/images/aula-pergunta.png) | ![](docs/images/aula-questao-real.png) |

| Como estou | Escolher aula |
|---|---|
| ![](docs/images/como-estou.png) | ![](docs/images/aulas.png) |

As imagens usam dados de teste.

## 🚀 Como abrir

Precisa de Windows, Python 3.12, Node.js 24 e Google Chrome.

```powershell
py -3.12 -m pip install "./backend[test]"
```

Depois, dois cliques em `Estudo.cmd`. Na primeira vez ele instala e monta as telas; das outras, só abre.

## 🏗️ Como é feito

```
frontend/src/           React + TypeScript + Vite
  routes/               uma página fina por endereço
  features/             home, lesson, training, tutor, progress, syllabus
  content/              aulas, histórias e desenhos, por matéria
  components/ lib/ client/
backend/app/            Python + FastAPI + SQLite
  api/routes/           recebe o pedido e responde
  services/             as regras (plano, nível, revisão, professor)
  repositories/         lê e grava no banco
  core/ schemas/ migrations/ data/
scripts/                busca de provas e montagem do banco de questões
docs/                   decisões, guia das aulas e versões antigas
```

Uma resposta faz este caminho: `features/lesson → client → api/routes → services → repositories → SQLite`. Cada parte só conhece a seguinte. O porquê está em [docs/decisions.md](docs/decisions.md).

## 🧪 Testes

```powershell
cd backend; py -3.12 -m pytest -q
```

```powershell
cd frontend; npm test; npm run lint; npm run typecheck; npm run e2e
```

Usam banco próprio e não chamam a IA. Mais comandos em [frontend/README.md](frontend/README.md).

## 🔒 Dados do aluno

O progresso fica só no computador, em `backend/storage/`, que não vai para o git. O servidor só atende o próprio computador. Quando o professor de IA é usado, a pergunta e as respostas ligadas a ela vão para a conta do Claude Code de quem está usando.

## 📚 Questões

Provas públicas do Cebraspe, com gabarito definitivo. Itens anulados ou que dependem de figura ficam de fora. O gabarito nunca é digitado à mão: sai do arquivo oficial.
