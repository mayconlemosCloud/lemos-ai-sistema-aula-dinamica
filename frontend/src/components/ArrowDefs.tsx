import { PONTA, PONTAS } from "../content/drawings/board";
import { Html } from "./Html";

/** Pontas de seta que os desenhos referenciam por url(#...). */
export function ArrowDefs() {
  return (
    <Html
      as="svg"
      html={PONTA + "<defs>" + PONTAS + "</defs>"}
      style={{ position: "absolute", width: 0, height: 0 }}
      aria-hidden="true"
    />
  );
}
