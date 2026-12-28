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
