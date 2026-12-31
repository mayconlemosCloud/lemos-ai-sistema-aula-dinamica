import { KEYS, readLessons, save } from "./store";

/** 29/12/2026: a aula "rede" foi dividida em duas. Quem estava no meio volta para o passo equivalente. */
export function migrateNetworkLesson() {
  const lessons = readLessons();
  const network = lessons.rede;
  if (!network || network.v === 2) return;
  if (network.p! > 0) {
    const oldSteps = [0, 1, 2, 4, 5];
    const answers: Record<string, boolean> = {};
    for (const [step, right] of Object.entries(network.r || {}))
      if (step in oldSteps) answers[oldSteps[Number(step)]] = right;
    network.p = oldSteps[network.p!] ?? 6;
    network.r = answers;
  }
  network.v = 2;
  save(KEYS.lessons, lessons);
}
