import type { Scene, Screen } from "../../../content";
import { drawModel } from "./drawModel";
import { SecondaryButton } from "./SecondaryButton";
import { SidePanel } from "./SidePanel";

export interface OtherWayViewProps {
  /** níveis[nível][tela]: o 0 é outra comparação, o 1 é o passo a passo */
  levels: Screen[][];
  drawings?: string[][];
  scene: Scene;
  level: number;
  screen: number;
  onGo: (level: number, screen: number) => void;
  onUnderstood: () => void;
}

export function OtherWayView({ levels, drawings, scene, level, screen, onGo, onUnderstood }: OtherWayViewProps) {
  const screens = levels[level];
  const current = screens[screen];
  const last = screen === screens.length - 1;
  return (
    <SidePanel
      color={scene.cor}
      drawing={current.d ? drawModel(current.d) : drawings![level][screen]}
      title={current.t}
      text={current.txt}
      part={screens.length > 1 ? `Parte ${screen + 1} de ${screens.length}` : undefined}
      footer={
        <>
          {last && levels[level + 1] && (
            <SecondaryButton label="Ainda não entendi" onClick={() => onGo(level + 1, 0)} />
          )}
          <button onClick={last ? onUnderstood : () => onGo(level, screen + 1)}>
            {last ? "Agora entendi" : current.bt || "Continuar"}
          </button>
        </>
      }
    />
  );
}
