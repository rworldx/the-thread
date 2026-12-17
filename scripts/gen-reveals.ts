/**
 * Writes `public/reveals.json` — each title's surprise appearances.
 *
 * Same rule as `public/context.json`: a spoiler is not in any page's HTML. A
 * blurred name is still a name to view-source, select-all, a screen reader
 * and a search snippet. The page carries only the fact that a title HAS
 * reveals; the names arrive when somebody taps to see them.
 *
 * A reveal is a credit added after the title came out (`isReveal` in
 * content/build.ts), so this changes whenever the sync does.
 *
 *   npm run gen:reveals
 */

import { writeFile } from "node:fs/promises";
import { titles } from "../content/build";
import { characterOf, revealsIn } from "../lib/characters";

export interface Reveal {
  /** Character page id, or null when the corpus has no record yet. */
  id: string | null;
  en: string;
  ar: string;
  image: string | null;
  /** For a performance: the character's own art, for the split frame. */
  baseImage: string | null;
  actor: string;
  actorPhoto: string | null;
  /** The credit as TMDB writes it, for a reveal with no record. */
  credit: string;
}

const out: Record<string, Reveal[]> = {};
for (const t of titles) {
  const list = revealsIn(t.id).map(({ character: c, credit }) => ({
    id: c?.id ?? null,
    en: c?.nameEn ?? credit.character,
    ar: c?.nameAr ?? credit.character,
    image: c?.image ?? null,
    baseImage: c?.performerOf ? (characterOf(c.performerOf.character)?.image ?? null) : null,
    actor: credit.actor,
    actorPhoto: credit.actorPhoto,
    credit: credit.character,
  }));
  if (list.length) out[t.id] = list;
}

await writeFile(new URL("../public/reveals.json", import.meta.url), JSON.stringify(out) + "\n");
console.log(
  `  wrote public/reveals.json — ${Object.keys(out).length} titles, ${Object.values(out).flat().length} reveals, fetched on tap only`,
);
