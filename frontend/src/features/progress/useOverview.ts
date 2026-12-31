import { useCallback, useEffect, useState } from "react";
import { api, type Overview } from "../../client";
import { flushAnswers } from "../../lib";

export function useOverview() {
  const [state, setState] = useState<{ overview?: Overview; error?: string }>({});

  const reload = useCallback(async () => {
    try {
      await flushAnswers();
      const overview = await api.overview();
      setState({ overview });
    } catch (error) {
      setState(last => ({ ...last, error: (error as Error).message }));
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  /** "Não é isso": apaga a anotação da IA e mostra o que ficou. Se falhar, ela continua na tela. */
  async function disagree(noteId: number) {
    await api.disagree(noteId).catch(() => {});
    await reload();
  }

  return { ...state, disagree };
}
