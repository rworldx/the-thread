import type { Character } from "@/content/character-schema";
import {
  VERSIONS,
  type AnyVersion,
  type NewVersion,
} from "@/content/character-versions";
import { VERSION_FAME } from "@/content/version-fame";
import {
  VERSION_MUTANT_CLASS,
  VERSION_NAMES,
  VERSION_SYMBIOTE_CLASS,
} from "@/content/version-names";
import { VERSION_TIES } from "@/content/version-ties";
import { VERSION_ONLY } from "@/content/version-only";
import { allCharacters, characterOf } from "@/lib/characters";
import { titles as allTitles } from "@/content/build";

/** Every title id, in the order the corpus releases them. */
const titleOrder = [...allTitles]
  .sort((a, b) => (a.releaseDate < b.releaseDate ? -1 : a.releaseDate > b.releaseDate ? 1 : 0))
  .map((t) => t.id);
import { powerRankOf } from "@/lib/power";
import { SURPRISES } from "@/content/surprises";

/**
 * THE VERSION SWITCHER'S MODEL. See content/character-versions.ts for what a
 * version is and is not.
 */

const isNew = (v: AnyVersion): v is NewVersion => !("existing" in v);

/**
 * A FORM THAT IS ONLY A SURPRISE IS NOT SHOWN. The Illuminati Xavier exists on
 * screen only as the cameo Multiverse of Madness hides behind the spoiler
 * switch; a version page, a switcher pill or a search row naming him would
 * give it away. So a version whose every title is one of its person's
 * surprises is left out everywhere.
 */
function onlySurprise(baseId: string, v: NewVersion): boolean {
  if (v.titles.length === 0) return false;
  const base = characterOf(baseId);
  return v.titles.every(
    (t) =>
      !base?.appearances.includes(t) &&
      (SURPRISES[t] ?? []).some((h) => h.character === baseId),
  );
}

/** The versions shown, per base: VERSIONS without the surprise-only forms. */
export const SHOWN_VERSIONS: Record<string, AnyVersion[]> = Object.fromEntries(
  Object.entries(VERSIONS)
    .map(([id, list]) => [id, list.filter((v) => !isNew(v) || !onlySurprise(id, v))] as const)
    /* A character researched and found to have no forms (Squirrel Girl)
       has an empty list, and gets no menu. */
    .filter(([, list]) => list.length > 0),
);

/** The base a character belongs to, if it is a base or an existing version. */
export function baseIdOf(id: string): string | null {
  if (SHOWN_VERSIONS[id]?.length) return id;
  for (const [base, list] of Object.entries(SHOWN_VERSIONS))
    if (list.some((v) => !isNew(v) && v.existing === id)) return base;
  return null;
}

/** Every new version's page, for generateStaticParams. */
export function versionParams(): { id: string; version: string }[] {
  return Object.entries(SHOWN_VERSIONS).flatMap(([id, list]) =>
    list.filter(isNew).map((v) => ({ id, version: v.slug })),
  );
}

/**
 * THE RECORD-LINKED VERSIONS' PAGES. Maestro is a record of his own, and is
 * also one of the Hulk's forms, so picking him from the Hulk's menu opens
 * /characters/hulk/maestro: Maestro's page, still inside the Hulk's menu,
 * rather than leaving for /characters/maestro. Not in versionParams, so the
 * search index and the sitemap keep one row each for him (his own page).
 */
export function existingVersionParams(): { id: string; version: string }[] {
  return Object.entries(SHOWN_VERSIONS).flatMap(([id, list]) =>
    list.flatMap((v) => (isNew(v) ? [] : [{ id, version: v.slug }])),
  );
}

/** The record a record-linked version slug stands for, if it is one. */
export function existingOf(baseId: string, slug: string): string | null {
  const v = SHOWN_VERSIONS[baseId]?.find((x) => x.slug === slug);
  return v && !isNew(v) && characterOf(v.existing) ? v.existing : null;
}

export function versionOf(baseId: string, slug: string): NewVersion | null {
  const v = SHOWN_VERSIONS[baseId]?.find((x) => x.slug === slug);
  return v && isNew(v) ? v : null;
}

/**
 * THE RANK A VERSION WOULD HOLD. Placed beside a named character: "above X"
 * takes X's place, "below X" the place after it. The base list does not
 * move, so the number answers "where would this form sit", not "who drops".
 */
export function versionRank(v: NewVersion): number {
  return placeOf(versionSortRank(v));
}

/** The raw positions of the characters the ranking counts, strongest first. */
const counted = allCharacters
  .filter((c) => !VERSION_ONLY.has(c.id))
  .map((c) => powerRankOf(c.id))
  .sort((a, b) => a - b);

/** A sort position as the number readers see: one more than the characters
    above it, leaving out the records that are only somebody's version. */
function placeOf(sortRank: number): number {
  let n = 0;
  while (n < counted.length && counted[n]! < sortRank) n++;
  return n + 1;
}

/** A character's place in the ranking, as shown. */
export function rankOf(id: string): number {
  return placeOf(powerRankOf(id));
}

/** The gap a form falls in: the number of records ranked above it. */
export function versionGap(v: NewVersion): number {
  const p = v.placement;
  return "above" in p ? powerRankOf(p.above) - 1 : powerRankOf(p.below);
}

/** How far into its gap each form sits, 0 to 1. Forms that share a gap are
    spread in the order content/version-ties.ts gives them. */
const withinGap = new Map<AnyVersion, number>(
  VERSION_TIES.flatMap((tie) =>
    tie.flatMap((key, i) => {
      const [base, slug] = key.split("/");
      const v = VERSIONS[base!]?.find((x) => x.slug === slug);
      return v ? [[v, (i + 1) / (tie.length + 1)] as const] : [];
    }),
  ),
);

/**
 * WHERE A FORM SORTS among the whole corpus: between the two characters its
 * gap lies between, and never level with either of them or with another form.
 * Only for sorting; the shown rank is versionRank.
 */
export function versionSortRank(v: NewVersion): number {
  return versionGap(v) + (withinGap.get(v) ?? 0.5);
}

const mcuTitles = new Set(
  allTitles.filter((t) => t.universe === "mcu").map((t) => t.id),
);

/**
 * THE BASE'S TEAMS, with the Avengers label that fits the form. A comics form
 * (no titles) is a comics Avenger, whatever team the films gave its base. A
 * form on screen keeps the MCU label only if it is in an MCU title, and never
 * the comics one: the Spider-Man of a 1994 cartoon is on neither roster, nor
 * is Victor Timely of Loki.
 */
function teamsOf(base: Character, v: NewVersion): string[] {
  const inMcu = v.titles.some((t) => mcuTitles.has(t));
  return base.affiliation.flatMap((a) => {
    if (a !== "Avengers" && a !== "Avengers (MCU)") return [a];
    /* A villain's spell on the team (Kang, Doom, Ultron) was his own, not
       that of every other form of him. */
    if (v.titles.length === 0)
      return base.category.endsWith("villain") ? [] : ["Avengers"];
    return inMcu && a === "Avengers (MCU)" ? [a] : [];
  });
}

/** What a version is also called: see content/version-names.ts. A name its
    title already says is left out. */
export function versionNames(baseId: string, v: NewVersion): string[] {
  const n = VERSION_NAMES[baseId];
  if (!n) return [];
  const all = n.only?.[v.slug] ?? [...(n.also?.[v.slug] ?? []), ...n.person];
  const title = v.nameEn.toLowerCase();
  return [...new Set(all)].filter((x) => !title.includes(x.toLowerCase()));
}

/** Its mutant class: the character's, while this form is still a mutant. */
function versionMutantClass(base: Character, v: NewVersion) {
  const own = VERSION_MUTANT_CLASS[`${base.id}/${v.slug}`];
  if (own !== undefined) return own;
  return v.species === "Mutant" ? base.mutantClass : null;
}

/**
 * THE PAGE AS THAT FORM: the base record with the version's own art, name,
 * abilities, origin and species, and only the titles this form is on screen
 * in. Team and connections stay the base's, as it is the same person, unless
 * the version names its own: a mantle's other bearers are other people.
 */
export function asVersion(base: Character, v: NewVersion): Character {
  /* The form's own titles, in release order. A title the base is not
     credited in still counts (Victor Timely's credit belongs to He Who
     Remains), unless it is one of this person's surprises: a version page
     must not give away a cameo the base page hides. */
  const hidden = (t: string) =>
    !base.appearances.includes(t) &&
    (SURPRISES[t] ?? []).some((h) => h.character === base.id);
  const order = new Map(titleOrder.map((t, i) => [t, i]));
  const appearances = v.titles
    .filter((t) => order.has(t) && !hidden(t))
    .sort((x, y) => order.get(x)! - order.get(y)!);
  const titles = new Set(appearances);
  return {
    ...base,
    nameEn: v.nameEn,
    nameAr: v.nameAr,
    aliases: versionNames(base.id, v),
    spoilerNames: [],
    category: v.category ?? base.category,
    species: v.species,
    affiliation: v.affiliation ?? teamsOf(base, v),
    related: v.related ?? base.related,
    mutantClass: versionMutantClass(base, v),
    symbioteClass: VERSION_SYMBIOTE_CLASS[`${base.id}/${v.slug}`] ?? null,
    powers: v.powers,
    origin: v.origin,
    image: v.image,
    artSource: "chosen",
    appearances,
    portrayals: base.portrayals.filter((p) => titles.has(p.titleId)),
  };
}

export interface SwitcherItem {
  /** Where it sorts in the Strongest order; see versionSortRank. */
  sortRank: number;
  /** What a reader's pick is saved as: "" for the base, a new version's
      slug, or an existing version's own id. See lib/version-choice.ts. */
  key: string;
  href: string;
  nameEn: string;
  nameAr: string;
  image: string | null;
  /** Its place in the power ranking: the form's own slot for a version. */
  rank: number;
  current: boolean;
  /** Hero, villain and so on, as this form. */
  category: Character["category"];
  /** A form that is a character of its own: its key is that record's id. */
  record?: true;
  /** That record is a different person with a card of their own (Jane Foster
      in Thor's menu), so picking them never replaces the base's card. */
  person?: true;
}

/**
 * THE SWITCHER for a page: the base first, then each version in its listed
 * order. Null for a character with no versions. `current` is the page being
 * shown: the base id, an existing version's id, or a new version's slug.
 */
export function switcherFor(
  locale: string,
  id: string,
  slug?: string,
  /** The menu to show, when a record is the form of more than one base
      (Cosmic Ghost Rider is the Punisher's and Ghost Rider's). */
  menuBase?: string,
): SwitcherItem[] | null {
  const baseId = menuBase ?? baseIdOf(id);
  if (!baseId) return null;
  const base = characterOf(baseId);
  if (!base) return null;
  const items: SwitcherItem[] = [
    {
      key: "",
      href: `/${locale}/characters/${baseId}`,
      nameEn: base.nameEn,
      nameAr: base.nameAr,
      image: base.image,
      rank: rankOf(base.id),
      sortRank: powerRankOf(base.id),
      category: base.category,
      current: id === baseId && !slug,
    },
  ];
  for (const v of SHOWN_VERSIONS[baseId]!) {
    if (isNew(v)) {
      items.push({
        key: v.slug,
        href: `/${locale}/characters/${baseId}/${v.slug}`,
        nameEn: v.nameEn,
        nameAr: v.nameAr,
        image: v.image,
        rank: versionRank(v),
        sortRank: versionSortRank(v),
        category: v.category ?? base.category,
        current: id === baseId && slug === v.slug,
      });
    } else {
      const c = characterOf(v.existing);
      if (!c) continue;
      items.push({
        key: c.id,
        href: `/${locale}/characters/${baseId}/${v.slug}`,
        nameEn: c.nameEn,
        nameAr: c.nameAr,
        image: c.image,
        rank: rankOf(c.id),
        sortRank: powerRankOf(c.id),
        category: c.category,
        current: id === c.id,
        record: true,
        ...(VERSION_ONLY.has(c.id) ? {} : { person: true as const }),
      });
    }
  }
  return items;
}

/** One form as a card shows it: on the characters grid and the tier board. */
export interface VersionFace {
  name: string;
  nameEn: string;
  image: string | null;
  href: string;
  /** Its power rank as shown, and the place it takes in the Strongest sort. */
  rank: number;
  sortRank: number;
  /** Hero, villain and so on, as this form: the filters go by it. */
  category: Character["category"];
  /** Set when the form is a character of its own (Maestro, Infinity Ultron):
      the id of that record, whose own card then stands down so the form is
      not listed twice. */
  record?: string;
  /** See SwitcherItem.person. */
  person?: true;
}

/**
 * EVERY BASE'S FORMS, keyed the way a pick is saved (SwitcherItem.key), so a
 * card can trade its base face for the form the reader last picked.
 */
export function versionFaces(locale: string): Record<string, Record<string, VersionFace>> {
  const ar = locale === "ar";
  const out: Record<string, Record<string, VersionFace>> = {};
  for (const baseId of Object.keys(SHOWN_VERSIONS)) {
    const items = switcherFor(locale, baseId);
    if (!items) continue;
    out[baseId] = Object.fromEntries(
      items
        .filter((i) => i.key !== "")
        .map((i) => [
          i.key,
          {
            name: ar ? i.nameAr : i.nameEn,
            nameEn: i.nameEn,
            image: i.image,
            href: i.href,
            rank: i.rank,
            sortRank: i.sortRank,
            category: i.category,
            ...(i.record ? { record: i.key } : {}),
            ...(i.person ? { person: true as const } : {}),
          },
        ]),
    );
  }
  return out;
}

/** What the characters page needs of a form beyond its face. A form that is a
    character of its own carries only its key: the grid has that record. */
export interface VersionEntry {
  base: string;
  key: string;
  /** Its place in the Most known order, on the characters' own scale: 6.5 is
      between the 7th and the 8th best known. */
  fame: number;
  form?: {
    affiliation: string[];
    species: string | null;
    aliases: string[];
    mutantClass: Character["mutantClass"];
    symbioteClass: Character["symbioteClass"];
    magicSchools: string[];
    universe: string[];
    actors: string[];
    spiderVerse: boolean;
    appearances: number;
  };
}

/**
 * WHERE A VERSION FALLS IN MOST KNOWN, on its own fame and not beside its
 * character. A famous one has its place written in content/version-fame.ts.
 * The rest start after the household names, further down the less known their
 * character is and the lower they sit in the menu; having been on screen
 * counts for them.
 */
function versionFame(
  order: Map<string, number>,
  key: string,
  place: number,
  onScreen: boolean,
): number {
  for (const [after, list] of VERSION_FAME) {
    const i = list.indexOf(key);
    if (i !== -1) return order.get(after)! + (i + 1) / (list.length + 1);
  }
  const base = order.get(key.split("/")[0]!)!;
  return 70 + base * 1.5 + place * 12 + (onScreen ? 0 : 25);
}

/**
 * EVERY FORM ONCE, for the characters page with versions shown: by base in the
 * order given, then in menu order. A record
 * linked from two menus (Gwenpool) is listed at the first. Two records that
 * list each other (Ant-Man and Hank Pym, Falcon and Sam Wilson's Captain
 * America) are peers sharing a name, not forms, so that link is left out.
 */
export function versionEntries(baseOrder: string[]): VersionEntry[] {
  const seen = new Set<string>();
  const links = (a: string, b: string) =>
    (SHOWN_VERSIONS[a] ?? []).some((v) => !isNew(v) && v.existing === b);
  const order = new Map(baseOrder.map((id, i) => [id, i]));
  return baseOrder.flatMap((baseId) => {
    const base = characterOf(baseId);
    if (!base) return [];
    return (SHOWN_VERSIONS[baseId] ?? []).flatMap((v, place): VersionEntry[] => {
      if (!isNew(v)) {
        if (seen.has(v.existing) || links(v.existing, baseId) || !characterOf(v.existing))
          return [];
        seen.add(v.existing);
        const fame = versionFame(
          order,
          `${baseId}/${v.existing}`,
          place,
          characterOf(v.existing)!.appearances.length > 0,
        );
        return [{ base: baseId, key: v.existing, fame }];
      }
      const c = asVersion(base, v);
      return [
        {
          base: baseId,
          key: v.slug,
          fame: versionFame(order, `${baseId}/${v.slug}`, place, v.titles.length > 0),
          form: {
            affiliation: c.affiliation,
            species: c.species,
            aliases: c.aliases,
            mutantClass: c.mutantClass,
            symbioteClass: c.symbioteClass,
            magicSchools: c.magicSchools,
            universe: c.universe,
            actors: [...new Set(c.portrayals.map((p) => p.actor))],
            spiderVerse: c.universe.includes("sony"),
            appearances: c.appearances.length,
          },
        },
      ];
    });
  });
}

/** The number of characters a rank is out of. */
export const RANKED_COUNT = counted.length;
