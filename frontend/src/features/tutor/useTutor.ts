import { useState } from "react";
import { createTutorController } from "./controller";

/** Um professor por aula aberta. */
export const useTutor = () => useState(() => createTutorController())[0];
