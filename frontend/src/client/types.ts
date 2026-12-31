/** Formatos da API, tirados do contrato do servidor (schema.generated.ts). */
import type { components } from "./schema.generated";

type Schemas = components["schemas"];

export type Progress = Schemas["Progress"];
export type ProgressUpdate = Schemas["ProgressUpdate"];
export type Plan = Schemas["Plan"];
export type PlanOption = Schemas["Option"];
export type Orientation = Schemas["Orientation"];
export type TutorMessage = Schemas["Message"];
export type TutorReply = Schemas["Reply"];
export type Rating = Schemas["Rating"];
export type Training = Schemas["Training"];
export type TrainingQuestion = Schemas["TrainingQuestion"];
export type Overview = Schemas["Overview"];
export type Concept = Schemas["Concept"];
export type AnswerEvent = Schemas["Event"];
export type Finished = Schemas["Finished"];
export type Ok = Schemas["Ok"];
/** O que é opcional no servidor continua opcional aqui. */
export type Finish = Partial<Schemas["Finish"]>;
