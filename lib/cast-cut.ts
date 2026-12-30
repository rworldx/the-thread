/**
 * WHICH CREDITS OF A LONG CAST ARE STORED. Used by `scripts/sync-tmdb.ts`.
 *
 * THE CUT IS FOR EXTRAS, not for characters. A big ensemble bills its cast past
 * the limit: Endgame has 108 credits and Gwyneth Paltrow is the 50th, so Pepper
 * Potts was missing from the film she fights in. A film credit that names a
 * character the corpus knows is kept wherever it is billed.
 *
 * A SERIES KEEPS ONLY THE ONES IT HAD. Reaching past the cut for any known name
 * pulled "Miles" and "Speed" onto the wrong people, so a series does not. But
 * its guests are all in one episode and tie, and the order of a tie is TMDB's to
 * change: the Jackal is row 100 of 100 in Spider-Man (1994), one new credit away
 * from losing the only title on his page. A credit already stored has been
 * looked at, so it stays for as long as TMDB still lists it.
 */
export interface Credit {
  name: string;
  character: string;
}

export function castCut<T extends Credit>(
  ranked: readonly T[],
  rules: {
    kind: "movie" | "tv";
    /** People kept whatever their billing. */
    always: ReadonlySet<string>;
    knows: (character: string) => boolean;
    /** What the last sync stored for this title. */
    stored: readonly { actor: string; character: string }[];
  },
): T[] {
  const { kind, always, knows, stored } = rules;
  const had = new Set(stored.map((c) => `${c.actor}\n${c.character}`));
  return ranked.filter(
    (c, i) =>
      i < (kind === "tv" ? 100 : 40) ||
      always.has(c.name) ||
      (knows(c.character) && (kind === "movie" || had.has(`${c.name}\n${c.character}`))),
  );
}

/**
 * A CHARACTER'S ONLY TITLE DOES NOT GO QUIETLY.
 *
 * TMDB is edited by hand, and an edit that removes or rewords one credit can
 * empty a character's page. The corpus tests then stop the whole sync over it,
 * so a day of prices and pictures waits on one name. When a character would be
 * left with no title at all, the stored credit stays and the sync says so. Somebody then reads it and decides: a `notIn` where TMDB was right, an
 * alias where the credit was only reworded.
 *
 * `only` answers for a credit: which of the characters in it would be left with
 * nothing (`leftWithNothing`)? One voice actor's credit can be two characters',
 * and nobody else is in the answer: their credits come and go as TMDB says.
 */
export function keepOnlyTitle<T extends { actor: string; character: string }>(
  cast: readonly T[],
  stored: readonly T[],
  only: (credit: T) => readonly string[],
): { cast: T[]; kept: { ids: string[]; credit: T; now: string | null }[] } {
  const key = (c: T) => `${c.actor}\n${c.character}`;
  const before = new Set(stored.map(key));
  const out = [...cast];
  const kept: { ids: string[]; credit: T; now: string | null }[] = [];
  for (const credit of stored) {
    const ids = only(credit).filter((id) => !out.some((c) => only(c).includes(id)));
    if (ids.length === 0) continue;
    /* The same actor under new words is the same credit, so it is replaced and
       not listed twice. A row that was already there is another role. */
    const i = out.findIndex((c) => c.actor === credit.actor && !before.has(key(c)));
    kept.push({ ids, credit, now: out[i]?.character ?? null });
    if (i < 0) out.push(credit);
    else out[i] = credit;
  }
  return { cast: out, kept };
}

/**
 * Who had titles from their credits before, and has none now. A character with
 * even one title that no credit gave them (`alsoIn`) still has it, so they are
 * not in the answer.
 */
export function leftWithNothing(
  characters: readonly { id: string; appearances: readonly string[] }[],
  before: (titleId: string) => ReadonlySet<string>,
  after: (titleId: string) => ReadonlySet<string>,
): Set<string> {
  return new Set(
    characters
      .filter(
        (c) =>
          c.appearances.length > 0 &&
          c.appearances.every((t) => before(t).has(c.id) && !after(t).has(c.id)),
      )
      .map((c) => c.id),
  );
}
