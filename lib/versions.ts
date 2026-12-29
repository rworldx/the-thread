import type { Character } from "@/content/character-schema";
import {
  VERSIONS,
  VERSION_GROUPS,
  type AnyVersion,
  type NewVersion,
  type VersionGroup,
} from "@/content/character-versions";
import { VERSION_FAME } from "@/content/version-fame";
import {
  VERSION_MAGIC_SCHOOLS,
  VERSION_MUTANT_CLASS,
  VERSION_NAMES,
  VERSION_SYMBIOTE_CLASS,
} from "@/content/version-names";
import { BORN_FROM, LOOKALIKES, NEVER_HELD, SAME_PERSON, SHARED_NAMES } from "@/content/shared-names";
import { VERSION_TIES } from "@/content/version-ties";
import { VERSION_ONLY } from "@/content/version-only";
import {
  allCharacters,
  characterOf,
  portrayalsBy,
  revealedAppearancesOf,
  shownCharacters,
} from "@/lib/characters";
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
 * surprises is left out everywhere, unless it says `showDespiteSurprise`.
 */
function onlySurprise(baseId: string, v: NewVersion): boolean {
  if (v.titles.length === 0 || v.showDespiteSurprise) return false;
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
 * in. Its teams are its own. Its connections are its own too:
 * Zombie Starfox never met the people Starfox knows.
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
    affiliation: v.affiliation,
    related: v.related,
    mutantClass: versionMutantClass(base, v),
    symbioteClass: VERSION_SYMBIOTE_CLASS[`${base.id}/${v.slug}`] ?? null,
    magicSchools:
      VERSION_MAGIC_SCHOOLS[`${base.id}/${v.slug}`] ?? base.magicSchools,
    powers: v.powers,
    origin: v.origin,
    image: v.image,
    artSource: "chosen",
    appearances,
    portrayals: v.playedBy
      ? portrayalsBy(v.playedBy, appearances)
      : base.portrayals.filter((p) => titles.has(p.titleId)),
  };
}

/**
 * THE SURPRISES OF ONE FORM: its own titles that `asVersion` leaves out,
 * because this person is a surprise there. Bruce Banner after the credits of
 * Iron Man 3 is Bruce, not the Hulk, so his page has a switch of its own.
 */
export function revealedInForm(
  baseId: string,
  v: NewVersion,
): { titleId: string; actor: string }[] {
  const base = characterOf(baseId);
  return revealedAppearancesOf(baseId).filter(
    (r) => v.titles.includes(r.titleId) && !base?.appearances.includes(r.titleId),
  );
}

/**
 * VERSIONS WHO ARE IN A TITLE THEIR CHARACTER IS NOT IN, by their own actor:
 * G'iah and Gravik in Secret Invasion, where Kl'rt never appears. The title's
 * page shows them, since no character's card can stand for them there. A form
 * whose character is in the title too stays out: the cast list must not say
 * who is under the Prowler's mask.
 */
export function versionsAloneIn(
  titleId: string,
): { base: string; slug: string; actors: string[]; as: Character }[] {
  return Object.entries(SHOWN_VERSIONS).flatMap(([base, list]) => {
    const c = characterOf(base);
    if (!c || c.appearances.includes(titleId)) return [];
    return list.flatMap((v) => {
      if (!isNew(v) || !v.playedBy || !v.titles.includes(titleId)) return [];
      const as = asVersion(c, v);
      if (!as.appearances.includes(titleId)) return [];
      return [{ base, slug: v.slug, actors: v.playedBy, as }];
    });
  });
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
  /** Which part of the menu it is in. None for the character itself. */
  group?: VersionGroup;
  /** Its place among the best known, lowest first. */
  fame: number;
  /** The character the menu belongs to: the key a pick is saved under. */
  base: string;
  /** The keys of the entry this is a form of, or a variant of. See Owner. */
  formOf?: string;
  variantOf?: string;
  /** Hero, villain and so on, as this form. */
  category: Character["category"];
  /** A form that is a character of its own: its key is that record's id. */
  record?: true;
  /** That record is a different person with a card of their own (Jane Foster
      in Thor's menu), so picking them never replaces the base's card. */
  person?: true;
}

/**
 * THE SWITCHER for a page: the base first, then the forms, the variants, the
 * variants' own forms and the other people, each group from the best known to
 * the least. Null for a character with no versions. `current` is the page being
 * shown: the base id, an existing version's id, or a new version's slug.
 */
export function switcherFor(
  locale: string,
  id: string,
  slug?: string,
  /** The menu to show, when a record is the form of more than one base. */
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
      fame: FAME_ORDER.get(baseId) ?? 0,
      base: baseId,
    },
  ];
  const keyOf = (slug?: string) => {
    const v = slug && SHOWN_VERSIONS[baseId]!.find((x) => x.slug === slug);
    return v ? (isNew(v) ? v.slug : v.existing) : undefined;
  };
  const inOrder = [...SHOWN_VERSIONS[baseId]!].sort(
    (a, b) =>
      VERSION_GROUPS.indexOf(a.group) - VERSION_GROUPS.indexOf(b.group) ||
      formFame(FAME_ORDER, baseId, a) - formFame(FAME_ORDER, baseId, b),
  );
  for (const v of inOrder) {
    if (isNew(v)) {
      items.push({
        key: v.slug,
        group: v.group,
        fame: formFame(FAME_ORDER, baseId, v),
        base: baseId,
        formOf: keyOf(v.formOf),
        variantOf: keyOf(v.variantOf),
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
        group: v.group,
        fame: formFame(FAME_ORDER, baseId, v),
        base: baseId,
        formOf: keyOf(v.formOf),
        variantOf: keyOf(v.variantOf),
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

/**
 * THE MENU AS THE PAGE BEING READ SEES IT. switcherFor groups everything from
 * its character's side, and that is wrong on the page of anybody else in it:
 * to Tom Holland's Spider-Man, Night Monkey is a form of his own and the
 * comics' Peter Parker is the one from another universe. So whoever the page is
 * about comes first and the rest is grouped from there.
 *
 * - The character, or a form of it: the menu as it is. A form is the same
 *   person. A form with a card of its own (Kosmos, whom the Beyonder became)
 *   still comes first on its own page, with the character among the forms.
 * - A variant, or its form: the character joins the variants, and the
 *   character's forms are a variant's.
 * - Somebody else: their own forms and variants, then the character and the
 *   others who held the role. The character's forms are no version of them and
 *   are left out. `own` is their own menu, when they have one (Sam Wilson).
 */
export function seenFrom(menu: SwitcherItem[], own?: SwitcherItem[] | null): SwitcherItem[] {
  const here = menu.find((i) => i.current);
  const centre =
    here?.formOf && here.group !== "form" ? menu.find((i) => i.key === here.formOf)! : here;
  if (!centre?.group || (centre.group === "form" && !centre.person)) return menu;

  const alone = LOOKALIKES.has(refOf(centre));
  const groupOf = (i: SwitcherItem): VersionGroup | null => {
    if (i.formOf === centre.key) return "form";
    if (i.variantOf === centre.key || i.key === centre.variantOf) return "variant";
    if (centre.group === "form") return i.group ?? "form";
    if (centre.group === "other")
      return !i.group || (i.group === "other" && !alone && !LOOKALIKES.has(refOf(i))) ? "other" : null;
    if (!i.group || i.group === "variant") return "variant";
    return i.group === "other" ? "other" : "variant-form";
  };
  const recordOf = (i: SwitcherItem) => i.key || i.base;
  const mine = own?.slice(1) ?? [];
  const known = new Set(mine.map(recordOf));
  const rest = menu.flatMap((i) => {
    const group = i === centre || known.has(recordOf(i)) ? null : groupOf(i);
    return group ? [{ ...i, group }] : [];
  });
  return [
    { ...centre, group: undefined },
    ...[...mine, ...rest].sort(
      (a, b) =>
        VERSION_GROUPS.indexOf(a.group!) - VERSION_GROUPS.indexOf(b.group!) || a.fame - b.fame,
    ),
  ];
}

/** How an entry is written in content/shared-names.ts: a record's id, or
    "<base>/<slug>" for a version. */
function refOf(i: SwitcherItem): string {
  if (!i.key) return i.base;
  return i.record || i.key.includes("/") ? i.key : `${i.base}/${i.key}`;
}

/** An entry from another menu, or a record that has none, as a row. */
function itemOf(locale: string, ref: string, group?: VersionGroup): SwitcherItem | null {
  const [baseId, slug] = ref.split("/") as [string, string?];
  const home = slug ? baseId : baseIdOf(baseId);
  const menu = home ? switcherFor(locale, home) : null;
  const known = menu?.find((i) => refOf(i) === ref);
  if (known) {
    /* Somebody with a card of their own is visited at their own address. */
    const href = known.person ? `/${locale}/characters/${ref}` : known.href;
    return { ...known, key: ref, href, group, current: false, person: true, formOf: undefined, variantOf: undefined };
  }
  const c = slug ? undefined : characterOf(baseId);
  if (!c) return null;
  return {
    key: ref,
    base: ref,
    group,
    href: `/${locale}/characters/${ref}`,
    nameEn: c.nameEn,
    nameAr: c.nameAr,
    image: c.image,
    rank: rankOf(c.id),
    sortRank: powerRankOf(c.id),
    category: c.category,
    current: false,
    fame: FAME_ORDER.get(c.id) ?? Infinity,
    record: true,
    person: true,
  };
}

/** Every version that is somebody of its own, with the menu it is in. */
const PERSON = new Map<string, string>();
/** SHARED_NAMES, and every character's menu read as one more such list. */
const NAME_LISTS: string[][] = [...SHARED_NAMES.map(([, holders]) => holders), ...BORN_FROM];
for (const [base, list] of Object.entries(SHOWN_VERSIONS)) {
  const refs = list.map((v) => ({ v, ref: isNew(v) ? `${base}/${v.slug}` : v.existing }));
  for (const { v, ref } of refs)
    if (v.group !== "other" && !SHOWN_VERSIONS[ref]) PERSON.set(ref, base);
  const others = refs.filter(({ v }) => v.group === "other").map(({ ref }) => ref);
  if (others.length) NAME_LISTS.push([base, ...others.filter((r) => !LOOKALIKES.has(r))]);
  for (const r of others) if (LOOKALIKES.has(r)) NAME_LISTS.push([base, r]);
}
const personOf = (ref: string) => {
  const r = PERSON.get(ref) ?? ref;
  return SAME_PERSON.find((x) => x.is === r)?.of ?? r;
};

/**
 * THE WHOLE MENU OF A PAGE: its own versions as the page sees them (seenFrom),
 * the same person where they are kept elsewhere, and everybody who shares a
 * name with them (content/shared-names.ts). Null when that is nobody.
 */
export function menuFor(
  locale: string,
  id: string,
  slug?: string,
  menuBase?: string,
): SwitcherItem[] | null {
  const main = switcherFor(locale, id, slug, menuBase);
  const ownMenu = menuBase && menuBase !== id ? switcherFor(locale, id) : null;
  const self = itemOf(locale, id);
  const seen = main
    ? seenFrom(main, ownMenu?.[0]!.current ? ownMenu : null)
    : self && [{ ...self, current: true }];
  if (!seen) return null;

  const centre = seen[0]!;
  const here = main?.find((i) => i.current);
  const pages = new Set([refOf(centre), ...(here ? [refOf(here)] : [])]);
  /* A variant is still in its character's company. */
  if (
    main?.find((i) => i.key === centre.key)?.group === "variant" &&
    !NEVER_HELD.has(refOf(centre))
  )
    pages.add(main[0]!.base);

  const rows = [...seen];
  const shown = new Set(rows.map(refOf));
  const add = (ref: string, group: VersionGroup) => {
    const item = shown.has(ref) ? null : itemOf(locale, ref, group);
    if (!item) return;
    shown.add(ref);
    rows.push(item);
  };
  for (const x of SAME_PERSON) {
    if (pages.has(x.of)) add(x.is, x.group);
    if (pages.has(x.is)) add(x.of, x.group);
  }
  const people = new Set(rows.map((i) => personOf(refOf(i))));
  /* A name held as one of their forms is theirs. */
  for (const i of seen) if (i.group === "form") pages.add(refOf(i));
  /* The name of the very form being read first, so the page of Carol Danvers
     as Binary shows the other Binary as Binary, not as Maria Rambeau. */
  const read = here ? refOf(here) : refOf(centre);
  const lists = NAME_LISTS.filter((l) => l.some((r) => pages.has(r)));
  for (const list of [
    ...lists.filter((l) => l.includes(read)),
    ...lists.filter((l) => !l.includes(read)),
  ]) {
    for (const ref of list) {
      if (people.has(personOf(ref))) continue;
      people.add(personOf(ref));
      add(ref, "other");
    }
  }
  if (rows.length === 1) return null;
  return [
    centre,
    ...rows
      .slice(1)
      .sort(
        (a, b) =>
          VERSION_GROUPS.indexOf(a.group!) - VERSION_GROUPS.indexOf(b.group!) || a.fame - b.fame,
      ),
  ];
}

/**
 * THE VARIANTS A PAGE IS CONNECTED TO, read off its menu so the two never
 * disagree: a character lists every variant of it, best known first, and a
 * variant (or a variant's own form) links back to the character. `main` is the
 * menu the page is in, as switcherFor gives it.
 */
export function variantsOf(menu: SwitcherItem[] | null, main: SwitcherItem[] | null): SwitcherItem[] {
  const group = main?.find((i) => i.current)?.group;
  if (group === "variant" || group === "variant-form") return [main![0]!];
  return group === "form" ? [] : (menu ?? []).filter((i) => i.group === "variant");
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
 * character: the place written for it in content/version-fame.ts. A record in
 * two menus is asked for by "/id" alone, whichever base it is written under.
 */
function versionFame(order: Map<string, number>, key: string): number {
  for (const [after, list] of VERSION_FAME) {
    const i = list.findIndex((k) => (key[0] === "/" ? k.endsWith(key) : k === key));
    if (i !== -1) return order.get(after)! + (i + 1) / (list.length + 1);
  }
  throw new Error(`"${key}" has no place in content/version-fame.ts`);
}

/** `shownCharacters` is in the Most known order; `allCharacters` is not. */
const FAME_ORDER = new Map(shownCharacters.map((c, i) => [c.id, i]));

/** The same for any form. A person with a card of their own keeps their own
    place. */
function formFame(order: Map<string, number>, baseId: string, v: AnyVersion): number {
  if (isNew(v)) return versionFame(order, `${baseId}/${v.slug}`);
  return VERSION_ONLY.has(v.existing)
    ? versionFame(order, `/${v.existing}`)
    : order.get(v.existing)!;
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
    return (SHOWN_VERSIONS[baseId] ?? []).flatMap((v): VersionEntry[] => {
      if (!isNew(v)) {
        if (seen.has(v.existing) || links(v.existing, baseId) || !characterOf(v.existing))
          return [];
        seen.add(v.existing);
        return [{ base: baseId, key: v.existing, fame: formFame(order, baseId, v) }];
      }
      const c = asVersion(base, v);
      return [
        {
          base: baseId,
          key: v.slug,
          fame: formFame(order, baseId, v),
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
            appearances: c.appearances.length + revealedInForm(baseId, v).length,
          },
        },
      ];
    });
  });
}

/** The number of characters a rank is out of. */
export const RANKED_COUNT = counted.length;
