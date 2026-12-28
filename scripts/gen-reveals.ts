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
 * It also copies each character's name and picture, so it goes stale when one
 * of those changes. `npm run build` runs it first for that reason.
 *
 *   npm run gen:reveals
 */

import { readFile, writeFile } from "node:fs/promises";
import { titles, byId, posterOf, isOut } from "../content/build";
import { allCharacters, characterOf, revealedAppearancesOf, revealsIn } from "../lib/characters";
import { revealedInForm, versionOf, versionParams } from "../lib/versions";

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

/** One title a character turned up in unannounced, for their own page. */
export interface RevealedAppearance {
  titleId: string;
  en: string;
  ar: string;
  year: string;
  /** Absolute poster URL, so the client needs nothing from the corpus. */
  poster: string | null;
  actor: string;
}

export interface RevealsFile {
  titles: Record<string, Reveal[]>;
  characters: Record<string, RevealedAppearance[]>;
  /** A character's spoiler names (see `spoilerNames`), for titles that are out. */
  names: Record<string, string[]>;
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

const appearancesFor = (found: { titleId: string; actor: string }[]): RevealedAppearance[] =>
  found.flatMap(({ titleId, actor }) => {
    const t = byId.get(titleId);
    if (!t) return [];
    const p = posterOf(titleId);
    return [
      {
        titleId,
        en: t.titleEn,
        ar: t.titleAr,
        year: t.releaseDate.slice(0, 4),
        poster: p ? (p.startsWith("http") ? p : `https://image.tmdb.org/t/p/w342${p}`) : null,
        actor,
      },
    ];
  });

const characters: Record<string, RevealedAppearance[]> = {};
for (const c of allCharacters) {
  const list = appearancesFor(revealedAppearancesOf(c.id));
  if (list.length) characters[c.id] = list;
}
/* A version's own, under "base/version". */
for (const { id, version } of versionParams()) {
  const v = versionOf(id, version);
  const list = v ? appearancesFor(revealedInForm(id, v)) : [];
  if (list.length) characters[`${id}/${version}`] = list;
}

const names: Record<string, string[]> = {};
for (const c of allCharacters) {
  for (const n of c.spoilerNames) {
    if (!byId.has(n.title)) throw new Error(`${c.id}: spoiler name for unknown title ${n.title}`);
    if (isOut(n.title)) (names[c.id] ??= []).push(n.name);
  }
}

const file: RevealsFile = { titles: out, characters, names };
const target = new URL("../public/reveals.json", import.meta.url);
const next = JSON.stringify(file) + "\n";
/* Every build runs this, so an unchanged file is left alone. */
if ((await readFile(target, "utf8").catch(() => "")) !== next) await writeFile(target, next);
console.log(
  `  wrote public/reveals.json — ${Object.keys(out).length} titles, ${Object.values(out).flat().length} reveals, ${Object.keys(characters).length} characters, fetched on tap only`,
);
