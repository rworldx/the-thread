/**
 * "I HAVE N HOURS. WHAT SHOULD I WATCH?"
 *
 * The essentials are a hand-picked set in no order of importance, so this
 * ranks them, then fills the hours from the top:
 *
 *   1. What the target hard-REQUIRES (Endgame, First Steps for Doomsday).
 *   2. What it is ENRICHED by (Loki season 2, Deadpool & Wolverine).
 *   3. The rest by how close they sit to the target in the `requires`
 *      graph, then by recency: a 2025 film sets up a 2026 one more
 *      directly than a 2000 one does.
 *
 * The fill is greedy but skips rather than stops: a 7-hour series that does
 * not fit leaves room for a 2-hour film further down. The result comes back
 * in path order, because that is the order you watch it in.
 */

export type BudgetTitle = {
  id: string;
  runtimeMin: number | null;
  releaseDate: string;
  requires: readonly string[];
};

/** Unknown runtimes are budgeted as a film-length evening, not as free. */
const UNKNOWN_MIN = 120;

/** Distance from the target along `requires` edges (1 = a direct prerequisite). */
function depths(targetId: string, byId: ReadonlyMap<string, BudgetTitle>): Map<string, number> {
  const out = new Map<string, number>();
  const queue: [string, number][] = [[targetId, 0]];
  while (queue.length > 0) {
    const [id, d] = queue.shift()!;
    for (const r of byId.get(id)?.requires ?? []) {
      if (!out.has(r)) {
        out.set(r, d + 1);
        queue.push([r, d + 1]);
      }
    }
  }
  return out;
}

/** The candidates' ids, most important first. */
export function rankForBudget(
  target: { id: string; requires: readonly string[]; enriches: readonly string[] },
  candidates: readonly BudgetTitle[],
  byId: ReadonlyMap<string, BudgetTitle>,
): string[] {
  const depth = depths(target.id, byId);
  const tier = (x: BudgetTitle) =>
    target.requires.includes(x.id) ? 0 : target.enriches.includes(x.id) ? 1 : 2;
  return [...candidates]
    .sort(
      (a, b) =>
        tier(a) - tier(b) ||
        (depth.get(a.id) ?? Infinity) - (depth.get(b.id) ?? Infinity) ||
        b.releaseDate.localeCompare(a.releaseDate) ||
        a.id.localeCompare(b.id),
    )
    .map((x) => x.id);
}

/**
 * Fill `minutes` from the ranked list. `items` is in path order and the
 * result keeps that order. Titles already watched should be filtered out
 * by the caller: they cost nothing and need no slot.
 */
export function fitBudget<T extends { id: string; runtimeMin: number | null }>(
  items: readonly T[],
  ranked: readonly string[],
  minutes: number,
): { picked: T[]; used: number } {
  const byId = new Map(items.map((x) => [x.id, x]));
  const chosen = new Set<string>();
  let used = 0;
  for (const id of ranked) {
    const x = byId.get(id);
    if (!x) continue;
    const len = x.runtimeMin ?? UNKNOWN_MIN;
    if (used + len <= minutes) {
      chosen.add(id);
      used += len;
    }
  }
  return { picked: items.filter((x) => chosen.has(x.id)), used };
}
