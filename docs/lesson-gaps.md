# Caça aos buracos: a aula ensina antes de perguntar?

O aluno começa do zero. Ele parou numa pergunta ("Que comutação é esta? De circuitos / De pacotes") e disse que a explicação não tinha tratado do assunto. O termo aparecia antes, mas em uma linha, e "comutação" nunca foi explicada. Aparecer não é explicar.

## Como procurar

Leia cada aula na ordem em que o aluno vê: abertura, passos, perguntas, questões reais (`real`) e as de `revisao`. O texto das questões reais está em `ITENS` (questões em `frontend/src/content/questions.generated.ts`; frases de treino em `frontend/src/content/practice.ts`). Finja que só sabe o que a própria aula já disse, mais o que as aulas anteriores ensinaram (cadeia do `depois`). Para cada pergunta, responda:

1. A palavra que dá nome ao assunto foi explicada em palavras comuns, e não só citada?
2. **Cada opção**, inclusive a errada, foi explicada, com o que a separa da outra? (o desenho `d` conta, se explicar)
3. Dá para acertar raciocinando só com o que foi ensinado, sem chutar?
4. A questão real cobra algum termo ou regra que a aula não ensinou?

Se alguma resposta for "não", é um buraco: corrija.

## Como corrigir

- No próprio passo de explicação que vem antes (`txt`, `t`, `d`, `blocos`), ou na história. `txt` de explicação pode ir até umas 260 letras quando precisar. Uma ideia por frase: o que é, em palavras comuns; o que acontece no caso da pessoa; o nome técnico; o que a separa da outra opção.
- Termo que só a questão real usa: ensine num passo anterior, no `blocos[2]` ou numa dica já existente.
- Se o texto da pergunta estiver solto, faça a pergunta dizer o que quer saber.
- Não aumente o que já está claro. Aula boa fica como está.
- Valem todas as regras de `lesson-guide.md`: não mudar id, quantidade, ordem ou tipo dos passos; não mudar questão real nem gabarito; não inventar nada; fato técnico conferido nas `fontes` da aula.

Exemplo pronto: `viagem`, em `frontend/src/content/redes/lessons.ts` (passos 0 a 3).
