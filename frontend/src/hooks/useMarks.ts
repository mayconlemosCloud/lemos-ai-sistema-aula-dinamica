import { useState } from "react";
import {
  levelOf,
  pendingPush,
  readSyllabus,
  saveSubjectLevel,
  storageWorks,
  subjectKey,
  toggledLevel,
  type SyllabusMarks,
} from "../lib";
import type { Discipline } from "../content/types";

/** As marcas do edital. Se o navegador não guarda, elas valem só enquanto a tela está aberta. */
export function useMarks() {
  const [unsaved, setUnsaved] = useState<SyllabusMarks>();
  const [, setVersion] = useState(0);
  const redraw = () => setVersion(version => version + 1);
  const marks = unsaved ?? readSyllabus();

  function toggle(discipline: Discipline, subject: string, pressed: number) {
    const current = unsaved ?? readSyllabus(); // outra aba pode ter marcado algo: muda só este assunto
    const level = toggledLevel(levelOf(current, discipline, subject), pressed);
    const key = subjectKey(discipline, subject);
    if (saveSubjectLevel(key, level)) {
      redraw();
      // a comparação refeita no envio pode trazer marcas do servidor
      void pendingPush().then(redraw);
      return;
    }
    const kept = { ...current, [key]: level };
    if (!level) delete kept[key];
    setUnsaved(kept);
  }

  return { marks, saved: !unsaved && storageWorks(), toggle };
}
