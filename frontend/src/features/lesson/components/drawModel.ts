import { MODELS, type ModelCall } from "../../../content";

export const drawModel = ([name, ...content]: ModelCall) =>
  (MODELS[name] as (...args: unknown[]) => string)(...content);
