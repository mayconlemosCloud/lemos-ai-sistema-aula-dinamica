/** `aula1 aula2 [--largura=1440]` */
export function readArguments(args: string[]) {
  const width = Number(args.find(a => a.startsWith("--largura="))?.split("=")[1] || 360);
  if (!Number.isInteger(width) || width < 200 || width > 4000) throw new Error("largura inválida: " + width);
  const ids = args.filter(a => !a.startsWith("--"));
  if (!ids.length) throw new Error("diga quais aulas");
  return { ids, width, height: width < 500 ? 740 : 860 };
}

/** Na largura do celular o nome não leva a largura. */
export const photoName = (lesson: string, kind: "historia" | "aula", width: number) =>
  `${lesson}-${kind}${width === 360 ? "" : "-" + width}.png`;
