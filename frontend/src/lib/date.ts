/** A data do relógio de quem estuda (AAAA-MM-DD), hoje ou daqui a `offset` dias. */
export function localDay(offset = 0, now = new Date()) {
  const day = new Date(now);
  day.setDate(day.getDate() + offset);
  return [
    day.getFullYear(),
    String(day.getMonth() + 1).padStart(2, "0"),
    String(day.getDate()).padStart(2, "0"),
  ].join("-");
}
