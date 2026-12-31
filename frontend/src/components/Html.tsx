import type { CSSProperties, ElementType, HTMLAttributes, Ref } from "react";

export interface HtmlProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "dangerouslySetInnerHTML"> {
  /** HTML ou SVG escrito por nós (src/content). Nunca texto de servidor, IA ou usuário. */
  html: string;
  as?: ElementType;
  ref?: Ref<HTMLElement>;
  style?: CSSProperties;
}

/** O único lugar do app que injeta HTML. */
export function Html({ html, as: Tag = "div", ...props }: HtmlProps) {
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}
