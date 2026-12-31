import type { Scene } from "../../types";
import { scenes as dados } from "./dados";
import { scenes as defesa } from "./defesa";
import { scenes as portugues } from "./portugues";
import { scenes as redes } from "./redes";
import { scenes as seguranca } from "./seguranca";

/** Desenhos próprios por aula, antes da troca de capa feita em content/index. */
export const BASE_SCENES: Record<string, Scene> = { ...portugues, ...dados, ...seguranca, ...redes, ...defesa };
