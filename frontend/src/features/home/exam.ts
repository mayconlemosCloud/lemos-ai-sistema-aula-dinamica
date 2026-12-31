/** A prova é em 18 de abril de 2027. */
const EXAM = new Date(2027, 3, 18);

export function daysToExam(now = new Date()) {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return Math.round((EXAM.getTime() - today.getTime()) / 864e5);
}

const weekday = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("pt-BR", options).replace("-feira", "");

export const longDate = (now = new Date()) => weekday(now, { weekday: "long", day: "numeric", month: "long" });

/** "hoje", "amanhã" ou o dia da semana. */
export function dayName(offset: number, now = new Date()) {
  if (offset === 0) return "hoje";
  if (offset === 1) return "amanhã";
  return weekday(new Date(now.getTime() + offset * 864e5), { weekday: "long" });
}
