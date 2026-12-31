# Front-end (React + TypeScript + Vite)

```
npm run dev              # tela em desenvolvimento; /api, /vivo e /receber vão para 127.0.0.1:8791
npm run build            # monta dist/, que o servidor entrega
npm test | run lint | run typecheck
npm run e2e              # Playwright no Chrome instalado; E2E_PORT troca a porta
npm run export-lessons   # grava backend/app/data/lessons.json (rode ao mudar uma aula)
npm run check-content    # confere as aulas: npm run check-content -- dados --historias
npm run generate-client  # tipos da API a partir de backend/openapi.json
```

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `src/routes` | uma página fina por endereço, e os dois layouts |
| `src/features/<tela>` | componentes, lógica e estilos da tela (uma feature não importa outra) |
| `src/content` | aulas, histórias, desenhos, animações, glossário, edital. Sem React |
| `src/components` | peças que as telas dividem |
| `src/hooks` | hooks que mais de uma tela usa |
| `src/lib` | progresso no navegador, fila de respostas, sincronização |
| `src/client` | uma função por endereço da API |
| `src/testing` | apoio dos testes: servidor de mentira e abrir uma tela |
| `scripts` | exportador, conferidor e gerador de tipos |
| `tests` | testes no navegador |

## O que cada pasta oferece

**content** (`from "../../content"`)
- `LESSONS` (já na ordem da fila), `lessonById(id)`, `trialById(id)` → `{lesson, scene, story}`, `subjectOf(lesson)`
- `ITEMS` (questões e frases de treino), `SCENES[id]`, `STORIES[id]`, `MODELS[nome](...)`
- `MATERIAS`, `EDITAL`, `PALAVRAS`, `TREINO`, `ICONS`, tipos `Lesson`, `Step`, `Scene`, `Story`, `Frame`
- `lesson.passos()` devolve objetos novos; `ITEMS`, `SCENES` e `lesson.reais` são compartilhados: o treino
  deve juntar as questões do servidor em cópias suas, sem escrever neles.
- O tocador das histórias é da tela da aula: cada `Frame` tem `fala`, `desenho` e `move(tl, q)`;
  o ritmo está em `content/animation/ritmo.ts`.

**lib** (`from "../../lib"`)
- `readLessons()`, `readSyllabus()`, `saveLesson(id, progresso)`, `saveSubjectLevel("disciplina|assunto", 0|1|2)`
  (releem antes de gravar, para não apagar o que outra aba marcou; `false` = o navegador não guardou)
- `storageWorks()` e `STORAGE_WARNING`
- `recordAnswer({aula, tipo, alvo, certo, repete, modo, dica, conceito, escolhida})` → id ou `undefined`
- `loadPlan()` (nunca falha: traz `aviso`), `finishLesson({aula, modo, erros})` (lança erro com a frase a mostrar),
  `finishTraining()`, `localDay(deslocamento)`
- A sincronização de abertura (`syncOnOpen`) já roda em `main.tsx`.

**client** (`from "../../client"`): `api.orientation()`, `api.talk()`, `api.rate()`, `api.training(conceito)`,
`api.overview()`, `api.disagree(id)`. Os erros já vêm com a frase para a tela. Para plano, progresso, respostas
e fim de aula use a `lib`, que cuida do navegador junto.

**components** (`from "../../components"`)
- `<Drawing html={...} />`: desenho SVG ou quadro `.fr` (anima as peças e desenha as setas). Sem `className`
  o elemento em volta não entra no layout.
- `<RichText html={...} as="p" />`: texto de aula com marcação.
- `<SubjectIcon subject={nome} />`, `<ProgressBar total studied known />`.
- `drawArrows(root)` e `staggerPieces(root)` para quem montar o desenho por conta própria.
- **Texto do servidor, da IA ou do usuário nunca passa por `Drawing`/`RichText`**: use `{texto}`.

**endereços** (`from "../../lib"`): `paths.lesson(id, {review, mistakes, trial})`, `paths.training(conceito)`, `readLessonMode(search)`.

## Estilos

Os CSS de cada tela valem só sob `body[data-screen="app"|"lesson"]` (`:where`, sem mudar a especificidade);
quem liga isso é o layout. Regra nova segue o mesmo prefixo. Os layouts já importam os CSS das features.
As classes são as mesmas das páginas antigas; a aula põe `novo`, `temcena`, `pergunta`, `vendo`... no `body`.

## Testes

`src/content/__snapshots__` guarda a impressão digital de cada aula. Mudou uma aula de propósito?
Confira, rode `npx vitest run src/content -u` e depois `npm run export-lessons`.
`src/testServer.ts` troca o `fetch` por um servidor de mentira. Nenhum teste chama servidor nem IA de verdade.
