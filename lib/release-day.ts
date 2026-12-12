/**
 * DAYS UNTIL A RELEASE, IN THE READER'S OWN CALENDAR.
 *
 * `new Date("2026-12-18")` is UTC midnight, which in New York is 7pm on the
 * 17th: the countdown said "out today" a day early and Pace lost the last
 * evening. A full date is read here as LOCAL midnight instead, so the 18th is
 * the 18th wherever you are.
 *
 * A bare year ("2027") or a 1 January standing in for one is not a day, so it
 * gets no countdown: inventing a date would be a lie.
 *
 * Returns 0 on the day itself, a negative number after it, and null when the
 * date is not precise enough to count to.
 */
export function daysUntil(releaseDate: string, now = new Date()): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(releaseDate);
  if (!m || releaseDate.endsWith("-01-01")) return null;
  const day = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((day.getTime() - today.getTime()) / 86_400_000);
}
