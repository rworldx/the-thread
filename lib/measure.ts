/**
 * HOW FAR ALONG, MEASURED ONE WAY EVERYWHERE.
 *
 * The bar above a path and the red fill down its thread used to disagree. The
 * bar counted ticks (one of ten is 10%); the thread jumped to the furthest
 * ticked row (tick only the last one and it read 90%). Both now come from
 * here, so they always say the same thing.
 *
 * The measure is TIME, not titles, because the row beside the bar reports
 * hours left. An eleven-hour series and a two-hour film are not the same
 * share of a path, and a percentage that treats them as equal contradicts
 * the number printed next to it.
 *
 * `items` is what you watch BEFORE the target. The target is the thing being
 * counted toward, not a step on the way, and counting it made "9 titles left"
 * sit under a switch that said "Essentials 9" with one already ticked.
 *
 * Unknown runtimes weigh nothing in minutes. If every runtime is unknown the
 * share falls back to the count, so a tick always moves the line.
 */
export type Measured = { id: string; runtimeMin: number | null };

export type Measure = {
  /** 0-100, already rounded. Never 0 once anything is ticked. */
  pct: number;
  doneCount: number;
  leftCount: number;
  leftMin: number;
  /** A title left has no known runtime, so `leftMin` is a floor. */
  leftUnknown: boolean;
  complete: boolean;
};

export function measure(
  items: readonly Measured[],
  watched: ReadonlySet<string>,
): Measure {
  const done = items.filter((x) => watched.has(x.id));
  const left = items.filter((x) => !watched.has(x.id));
  const mins = (l: readonly Measured[]) =>
    l.reduce((n, x) => n + (x.runtimeMin ?? 0), 0);
  const totalMin = mins(items);
  const doneMin = mins(done);
  const share =
    totalMin > 0
      ? doneMin / totalMin
      : items.length > 0
        ? done.length / items.length
        : 0;
  const complete = items.length > 0 && left.length === 0;
  let pct = Math.round(share * 100);
  if (done.length > 0 && pct === 0) pct = 1;
  if (!complete && pct === 100) pct = 99;
  return {
    pct: complete ? 100 : pct,
    doneCount: done.length,
    leftCount: left.length,
    leftMin: mins(left),
    leftUnknown: left.some((x) => x.runtimeMin === null),
    complete,
  };
}

/** For the CSS: the CSP allows no inline style, so widths come in 5% steps. */
export function bucket(pct: number): number {
  if (pct <= 0) return 0;
  return Math.min(100, Math.max(5, Math.round(pct / 5) * 5));
}
