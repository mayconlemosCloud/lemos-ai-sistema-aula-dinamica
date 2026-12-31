/** Todos os desenhos parados de uma aula: capa, passos e outras explicações. */
import { MODELS, SCENES, type Lesson, type ModelCall } from "../../src/content";

const model = ([name, ...content]: ModelCall) => (MODELS[name] as (...args: unknown[]) => string)(...content);

export function lessonDrawings(lesson: Lesson): [where: string, html: string][] {
  const scene = SCENES[lesson.id];
  const all: [string, string | undefined][] = [[`${lesson.id} capa`, scene.capa]];
  lesson.passos().forEach((step, i) =>
    all.push([`${lesson.id} passo ${i}`, step.arte || (step.d ? model(step.d) : scene.passos[i])]),
  );
  for (const [name, levels] of Object.entries(lesson.jeitos ?? {}))
    levels.forEach((screens, level) =>
      screens.forEach((screen, i) =>
        all.push([
          `${lesson.id} ${name} ${level}.${i}`,
          screen.d ? model(screen.d) : scene.jeitos?.[name]?.[level]?.[i],
        ]),
      ),
    );
  return all.filter((d): d is [string, string] => !!d[1]?.includes("<svg"));
}

/** A opção certa de uma pergunta, pelo que está escrito na tela. */
export function rightOption(lesson: Lesson, title: string, items: string[], plain: (html: string) => string) {
  const sameOptions = (op: string[]) => items.every(o => op.some(x => plain(x) === o));
  const step = lesson.passos().find(s => s.op && plain(s.t!) === title && sameOptions(s.op));
  if (!step) throw new Error("pergunta não achada: " + title);
  return step.ok!;
}
