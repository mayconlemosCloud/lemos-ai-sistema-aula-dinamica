import { Html, type HtmlProps } from "./Html";

/** Texto das aulas com marcação (<b>, <mark>, <br>...). Só conteúdo nosso. */
export function RichText({ as = "span", ...props }: HtmlProps) {
  return <Html as={as} {...props} />;
}
