import type { ReactNode } from "react";
import { Drawing, RichText } from "../../../components";
import type { Color } from "../../../content";
import { useStepFocus } from "../hooks/useStepFocus";
import { BodyLook } from "./BodyLook";

export interface SidePanelProps {
  color: Color;
  drawing: string;
  title: string;
  /** texto da aula, com marcação */
  text: string;
  part?: string;
  footer: ReactNode;
}

/** Uma explicação fora da fila: outro jeito ou rever. */
export function SidePanel({ color, drawing, title, text, part, footer }: SidePanelProps) {
  const heading = useStepFocus(true);
  return (
    <>
      <BodyLook classes={["temcena"]} color={color} />
      <div id="passo">
        <div className="palco">
          <Drawing html={drawing} />
        </div>
        <div className="folha">
          {part && <span className="selo parte">{part}</span>}
          <RichText as="h1" tabIndex={-1} ref={heading} html={title} />
          <RichText as="p" className="txt" html={text} />
        </div>
      </div>
      <div className="pe" id="pe">{footer}</div>
    </>
  );
}
