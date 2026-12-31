/** O passo em si: questão real (a prova) ou desenho e folha. As opções entram por `answers`. */
import type { ReactNode, Ref } from "react";
import { Drawing, RichText } from "../../../components";
import { markWords } from "../logic/queries";
import type { RunStep } from "../logic/types";
import { stepLabel } from "../logic/view";

interface ContentProps {
  step: RunStep;
  heading: Ref<HTMLElement>;
  answers?: ReactNode;
}

export function RealQuestion({ step, heading, answers }: ContentProps) {
  const item = step.item!;
  const words = step.ref?.dicas;
  const label = stepLabel(step);
  return (
    <>
      <div className="prova">
        {label && <span className="selo">{label}</span>}
        {step.plain ? (
          <h1 tabIndex={-1} className="item" ref={heading as Ref<HTMLHeadingElement>}>
            {item.i}
          </h1>
        ) : (
          <RichText as="h1" tabIndex={-1} className="item" ref={heading} html={markWords(item.i, words)} />
        )}
        {words && (
          <p className="legenda">
            <span className="dica">Pontilhado</span>: toque para ver o significado.
          </p>
        )}
        {item.t && <RichText as="p" className="trecho" html={`<b>No texto da prova</b>“${item.t}”`} />}
        {step.antes && <Drawing html={step.antes} />}
      </div>
      <div className="folha">{answers}</div>
    </>
  );
}

const BLOCK_TITLES = ["", "<b>Para que serve</b><br>", "<b>Precisa saber antes</b><br>"];

export function TextStep({ step, heading, answers, stage }: ContentProps & { stage: ReactNode }) {
  const label = stepLabel(step);
  return (
    <>
      <div className="palco">{stage}</div>
      <div className="folha">
        <RichText as="h1" tabIndex={-1} ref={heading} html={step.t ?? ""} />
        {label && <span className="selo">{label}</span>}
        {step.blocos ? (
          step.blocos.map((block, i) => <RichText key={i} as="p" className="txt" html={BLOCK_TITLES[i] + block} />)
        ) : (
          <RichText as="p" className="txt" html={markWords(step.txt ?? "", step.dicas)} />
        )}
        {answers}
      </div>
    </>
  );
}
