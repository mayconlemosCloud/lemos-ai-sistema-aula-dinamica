/** Na abertura, antes de desenhar a tela: fica valendo o progresso mais novo, do servidor ou daqui. */
import { migrateNetworkLesson } from "./migrations";
import { compare, requireComparison, type SyncResult } from "./push";
import { flushAnswers } from "./queue";

export type { SyncResult } from "./push";

export function syncOnOpen(): Promise<SyncResult> {
  // sem falar com o servidor não se migra: o carimbo novo passaria por cima de um progresso mais adiantado
  requireComparison(() => {
    migrateNetworkLesson();
    void flushAnswers();
  });
  return compare();
}
