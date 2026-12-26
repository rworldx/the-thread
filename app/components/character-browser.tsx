"use client";

import { onRadioKeys, tabStop } from "./radio-keys";
import { UnfoldRow } from "./unfold-row";
import { useEffect, useMemo, useState } from "react";
import { useUrlState } from "@/lib/use-url-state";
import Link from "next/link";
import { RETURN_KEY } from "@/app/components/rank-link";
import { useTranslations } from "next-intl";
import { normalise, squash } from "@/lib/search";
import { Avatar, SplitAvatar } from "@/app/components/avatar";
import type { MutantClass } from "@/content/character-schema";
import { dismissOnEnter } from "./keyboard";
import { GROUPS, CHIPS, teamShowsVersion } from "@/lib/character-filters";
import { singleRecords, useVersionChoices } from "@/lib/version-choice";
import type { VersionEntry, VersionFace } from "@/lib/versions";

/**
 * The grid, its chips and its search, in one client leaf.
 *
 * 84 records is small enough to filter in the browser, which means a chip is
 * instant with no navigation and no request. It also means the filter can be
 * choreographed rather than abrupt: the grid keeps its scroll position and the
 * cells that survive stay put, because they are keyed by id.
 *
 * The search reuses `normalise` from the title search, so Arabic behaves the
 * same way in both places: diacritics stripped, hamza and ta-marbuta folded. A
 * reader typing "وولفرين" and one typing "Logan" both land on Wolverine,
 * because aliases are part of the haystack.
 */

export interface CharacterCard {
  id: string;
  name: string;
  nameEn: string;
  aliases: string[];
  image: string | null;
  category: string;
  affiliation: string[];
  species: string | null;
  mutantClass: MutantClass | null;
  symbioteClass: string | null;
  magicSchools: string[];
  universe: string[];
  /** Distinct performers, so "Tobey" and "Jackman" are searchable terms. */
  actors: string[];
  /** Appears in a Sony Spider-Verse title or an MCU Spider-Man film. */
  spiderVerse: boolean;
  /** Set only on a PERFORMANCE record: the character it performs, and the
      actor's photo, so the two teams below can show a split avatar. */
  performerOf: string | null;
  /** The performed character's artwork. This record's own `image` is the
      actor, so the split takes its two halves from different places. */
  baseImage: string | null;
  appearances: number;
  /** 1 is strongest, unique across the corpus. Only for sorting. */
  power: number;
  /** The place readers see, which counts characters and not versions. */
  rank: number;
  /** The same person as another character, in another form: a card only when
      looked for. See content/version-only.ts. */
  versionOnly?: boolean;
  /** 0 is strongest. The tier is the claim; the rank only breaks ties. */
  powerTier: number;
  /** Set only on a version's card: its page, and whose form it is. */
  href?: string;
  of?: { id: string; name: string; record?: string };
}

/* The chips themselves live in lib/character-filters.ts. */

/**
 * SEARCHABLE, BUT NOT AN ALIAS — and the difference matters here.
 *
 * "MJ" belongs to two people. It is Michelle Jones's actual alias in the
 * MCU, where the credit reads "MJ", and it is what everybody has called
 * Mary Jane Watson since 1966. A reader typing it means "show me both".
 *
 * But `aliases` is not a search field. It is the join key the appearance
 * matcher runs on, so putting "MJ" on Mary Jane would credit her in every
 * MCU film that credits Michelle — the Falcon bug the C18 guard exists to
 * catch. So the term lives HERE, in the search only: it finds her, and
 * it cannot put her in a film she is not in.
 *
 * Keep this map tiny. It is for names people use that the corpus cannot
 * safely hold, not a keyword bag.
 */
const ALSO_FIND: Record<string, string> = { "mary-jane-watson": "mj" };

/** Module-level, so the hook's mount effect runs once per mount. */
const CHAR_DEFAULTS: { show: string; chip: string; q: string; sort: string } = {
  show: "characters",
  chip: "all",
  q: "",
  sort: "fame",
};

/** With the versions listed no card wears a pick: each form is its own card. */
const NO_PICKS: Record<string, string> = {};

export function CharacterBrowser({
  index: characters,
  locale,
  versions,
  forms,
}: {
  index: CharacterCard[];
  locale: string;
  /** Each base's forms, so a card can wear the one the reader picked. */
  versions: Record<string, Record<string, VersionFace>>;
  /** Every form once, for when versions are shown. */
  forms: VersionEntry[];
}) {
  const t = useTranslations("characters");
  const saved = useVersionChoices();
  const picks = useMemo(
    () => singleRecords(saved, (b, k) => versions[b]?.[k]),
    [saved, versions],
  );
  /* In the URL, so back restores it. See `lib/use-url-state.ts`. */
  const [{ show, chip, q: query, sort }, set] = useUrlState(CHAR_DEFAULTS);
  /* Any other value counts as on, so a link saved from the old Versions
     list still opens with the versions in it. */
  const listForms = show !== CHAR_DEFAULTS.show;
  const looking = query.trim() !== "";
  /* The parent whose children were put away by pressing it again. Not in the
     URL: it changes what is shown of the filter, not the filter. */
  const [folded, setFolded] = useState<string | null>(null);
  const setChip = (v: string) => {
    setFolded(null);
    set({ chip: v });
  };
  const setQuery = (v: string) => set({ q: v });
  const setSort = (v: string) => set({ sort: v });

  /**
   * THE VERSIONS AS CARDS OF THEIR OWN, the same shape as a character's, so
   * every chip, sort and search below works on them unchanged. A form also
   * answers to its character's names: "Thor" finds all of Thor's.
   */
  const cards = useMemo(() => {
    const byId = new Map(characters.map((c) => [c.id, c]));
    return forms.flatMap(({ base, key, form }): CharacterCard[] => {
      const of = byId.get(base);
      const face = versions[base]?.[key];
      if (!of || !face) return [];
      const shared = {
        id: `${base}/${key}`,
        href: face.href,
        of: { id: base, name: of.name },
      };
      const aliases = [of.name, of.nameEn, ...of.aliases];
      if (!form) {
        const own = byId.get(key);
        if (!own) return [];
        return [
          {
            ...own,
            ...shared,
            of: { ...shared.of, record: key },
            aliases: [...own.aliases, ...aliases],
          },
        ];
      }
      return [
        {
          ...form,
          ...shared,
          name: face.name,
          nameEn: face.nameEn,
          aliases: [...new Set([...form.aliases, ...aliases])],
          image: face.image,
          category: face.category,
          performerOf: null,
          baseImage: null,
          power: face.sortRank,
          rank: face.rank,
          powerTier: of.powerTier,
        },
      ];
    });
  }, [characters, forms, versions]);

  /**
   * THE PICKS THE CARDS WEAR. A pick shows only where it belongs: with Doom
   * turned into God Emperor Doom, the Avengers list shows Doctor Doom, who
   * served, and not the God Emperor, who did not. The role chips go by the
   * pick itself, so Hydra Supreme is a villain and never under Heroes.
   */
  const choices = useMemo(() => {
    if (listForms) return NO_PICKS;
    const role = GROUPS[0]!.chips.some((c) => c.id === chip);
    const rule = CHIPS.find((c) => c.id === chip)?.match;
    if (role || !rule) return picks;
    const card = new Map(cards.map((c) => [c.id, c]));
    const byId = new Map(characters.map((c) => [c.id, c]));
    return Object.fromEntries(
      Object.entries(picks).filter(([base, key]) => {
        const of = byId.get(base);
        const form = card.get(`${base}/${key}`) ?? byId.get(key);
        return !of || !form || rule(form) || !rule(of);
      }),
    );
  }, [listForms, picks, chip, cards, characters]);

  const index = useMemo(() => {
    const byId = new Map(characters.map((c) => [c.id, c]));
    /* Browsing shows people once. A search, or a team that had a version on
       it, still finds the version here. */
    const rule = CHIPS.find((c) => c.id === chip)?.match;
    const extra = listForms
      ? cards
      : cards.filter((c) => {
          const base = c.of!.id;
          return (
            rule?.(c) &&
            teamShowsVersion(chip, rule(byId.get(base)!)) &&
            /* Already there, worn by its character. */
            `${base}/${choices[base]}` !== c.id
          );
        });
    if (!listForms && looking && !extra.length) return characters;
    /* Every card on its own: a version stands where its own fame puts it, not
       beside its character. Kate Bishop is in Hawkeye's menu but is a person
       here already, so she is not repeated. */
    const own = characters.filter((c) => !c.versionOnly);
    const people = new Set(own.map((c) => c.id));
    const fame = new Map(characters.map((c, i) => [c.id, i]));
    for (const { base, key, fame: at } of forms) fame.set(`${base}/${key}`, at);
    return [
      ...own,
      ...extra.filter((c) => !c.of?.record || !people.has(c.of.record)),
      /* For a search that nobody else answers; see `shown`. */
      ...(looking && !listForms
        ? characters.filter(
            (c) => c.versionOnly && !extra.some((x) => x.of?.record === c.id),
          )
        : []),
    ].sort((a, b) => fame.get(a.id)! - fame.get(b.id)!);
  }, [listForms, looking, characters, forms, cards, chip, choices]);

  /**
   * NAMES, AND ALSO WHAT SOMEBODY IS.
   *
   * The haystack was names and aliases only, so "agent" found Phil Coulson —
   * whose alias is literally "Agent Coulson" — and missed Black Widow, Hawkeye
   * and Maria Hill, who are the actual S.H.I.E.L.D. agents. A search that
   * answers a question about a NAME when the reader asked about a ROLE is
   * answering the wrong question.
   *
   * Affiliation, species and role join the index, so "shield", "asgardian",
   * "mutant", "villain" and "avengers" all work now.
   *
   * SYNONYMS, because the corpus stores the organisation and readers type the
   * job. Nobody searches "S.H.I.E.L.D." — they search "agent". The map is
   * deliberately tiny: it exists for the handful of cases where the word people
   * use is not the word the data holds, not as a place to bolt on keywords.
   */
  /**
   * WHAT A CHARACTER'S VERSIONS ARE CALLED, for when they have no cards of
   * their own: "Cosmic Ghost Rider" finds the Punisher, and "Breaker of
   * Worlds" the Hulk. Not somebody else in the same menu: Kate Bishop has a
   * card, so she does not bring Clint Barton with her.
   */
  const versionNames = useMemo(() => {
    const out = new Map<string, string[]>();
    if (listForms) return out;
    const people = new Set(
      characters.filter((c) => !c.versionOnly).map((c) => c.id),
    );
    for (const c of cards) {
      if (c.of!.record && people.has(c.of!.record)) continue;
      const list = out.get(c.of!.id) ?? [];
      list.push(c.name, c.nameEn, ...c.aliases);
      out.set(c.of!.id, list);
    }
    return out;
  }, [listForms, characters, cards]);

  const haystack = useMemo(() => {
    /* A card turned into one of its forms is that form's hero or villain. */
    const categoryOf = (c: CharacterCard) =>
      versions[c.id]?.[choices[c.id] ?? ""]?.category ?? c.category;
    const SYNONYMS: Record<string, string> = {
      "S.H.I.E.L.D.": "agent agents shield",
      "Masters of the Mystic Arts": "sorcerer wizard magic",
      Magic: "sorcerer wizard witch",
      Asgard: "asgardian god",
      Gods: "god goddess",
      Hulks: "gamma",
      Thunderbolts: "new avengers",
      /* Singular and "clan", because that is how people type it. */
      Ravagers: "ravager clan clans",
      Inhumans: "inhuman",
      Eternals: "eternal",
      Symbiotes: "symbiote",
      Celestials: "celestial",
      "Cosmic entities": "cosmic abstract entity",
    };
    return new Map(
      index.map((c) => [
        c.id,
        normalise(
          [
            c.name,
            c.nameEn,
            ...c.aliases,
            ...c.affiliation,
            ...c.affiliation.map((a) => SYNONYMS[a] ?? ""),
            c.species ?? "",
            categoryOf(c),
            ...c.actors,
            ALSO_FIND[c.of?.id ?? c.id] ?? "",
            /* Squashed too, so "spiderman" and "msmarvel" both land. */
            squash(c.name),
            squash(c.nameEn),
            ...(versionNames.get(c.id) ?? []).flatMap((n) => [n, squash(n)]),
          ].join(" "),
        ),
      ]),
    );
  }, [index, versions, choices, versionNames]);

  /** What each character is called, to lead a search with: the name on the
      card, then the other names. */
  const names = useMemo(() => {
    const forms = (list: string[]) =>
      list.flatMap((n) => [normalise(n), squash(n)]);
    return new Map(
      index.map((c) => [
        c.id,
        {
          card: forms([c.name, c.nameEn]),
          other: forms([...c.aliases, ALSO_FIND[c.of?.id ?? c.id] ?? ""]),
          version: forms(versionNames.get(c.id) ?? []),
        },
      ]),
    );
  }, [index, versionNames]);

  /**
   * EVERY CARD'S PLACE IN THE WHOLE STRONGEST LIST, with the reader's picks
   * in it. A name search shows this number, so it is the same one the full
   * list gives: two forms that share a slot read 3 and 4, not 3 and 3.
   */
  const places = useMemo(() => {
    const chosen = (c: CharacterCard) => versions[c.id]?.[choices[c.id] ?? ""];
    const taken = new Set(index.flatMap((c) => chosen(c)?.record ?? []));
    const at = (c: CharacterCard) => chosen(c)?.sortRank ?? c.power;
    return new Map(
      index
        .filter((c) => !taken.has(c.id) && (listForms || !c.versionOnly))
        .sort((a, b) => at(a) - at(b))
        .map((c, i) => [c.id, i + 1]),
    );
  }, [index, versions, choices, listForms]);

  const shown = useMemo(() => {
    /* `CHIPS` is built by flatMap, so its element type is no longer a tuple
       and `CHIPS[0]` is `T | undefined`. The fallback is "no filter", which is
       what "all" means, rather than a non-null assertion. */
    const rule = CHIPS.find((x) => x.id === chip)?.match ?? (() => true);
    const q = normalise(query);
    /* A card is judged as the form it wears: Hydra Supreme is under
       Villains, not Heroes. */
    const formCard = new Map(cards.map((c) => [c.id, c]));
    const asShown = (c: CharacterCard): CharacterCard => {
      const face = versions[c.id]?.[choices[c.id] ?? ""];
      return face
        ? (formCard.get(`${c.id}/${choices[c.id]}`) ?? {
            ...c,
            category: face.category,
          })
        : c;
    };
    const found = index.filter(
      (c) =>
        rule(asShown(c)) &&
        (q === "" ||
          (haystack.get(c.id) ?? "").includes(q) ||
          (haystack.get(c.id) ?? "").includes(squash(query))),
    );
    /* WITH VERSIONS OFF A SEARCH KEEPS THEM OFF and shows whose version it
       is: "maestro" is the Hulk, "cosmic ghost rider" the Punisher. Unless
       the versions are all there is to find, under a filter their character
       does not pass: then the version shows, not an empty page. */
    const isVersion = (c: CharacterCard) =>
      !listForms && Boolean(c.versionOnly) && !c.of;
    const kept = found.some((c) => !isVersion(c))
      ? found.filter((c) => !isVersion(c))
      : found;
    /**
     * THE TWO TEAMS THAT HOLD BOTH A SPIDER-MAN AND A PERFORMANCE OF HIM.
     *
     * Avengers and Team Iron Man each list `spider-man` and the Tom Holland
     * record, so both render and the row shows two near-identical Spider-Men.
     * The project pages already solved this: the performance REPLACES the
     * character it performs and the avatar is split, half art and half actor.
     *
     * Only these three, deliberately. Everywhere else the two records stay
     * separate, because a reader browsing all characters is looking for the
     * character and a reader browsing a Spider chip wants every Peter listed.
     */
    const merged =
      chip === "avengers" || chip === "avengers-mcu" || chip === "team-iron-man"
        ? (() => {
            const replaced = new Set(
              kept.flatMap((c) => (c.performerOf ? [c.performerOf] : [])),
            );
            return kept.filter((c) => !replaced.has(c.id));
          })()
        : kept;
    /* A FORM THAT IS ITS OWN RECORD appears once: when the reader turns
       Ultron into Infinity Ultron, Ultron's card already is Infinity Ultron
       and links to its page, so Infinity Ultron's own card stands down. */
    const taken = new Set(
      Object.entries(choices).flatMap(([base, key]) => {
        const r = versions[base]?.[key]?.record;
        return r ? [r] : [];
      }),
    );
    const single = taken.size ? merged.filter((c) => !taken.has(c.id)) : merged;
    if (sort === "fame") {
      if (q === "") return single;
      /* A NAME BEFORE A CREDIT. "jeff" also matches everybody Jeff Goldblum
         or Jeff Bridges plays, all of them better known than Jeff the Land
         Shark, who came last of twelve. So the card's own name leads, then
         aliases (Box is Madison Jeffries), then the names of its versions,
         then actors, teams and species,
         each group still in fame order. Only in this sort: Strongest and A-Z
         are orders the reader picked. */
      const hit = (list: string[]) =>
        list.some((n) => n.includes(q) || n.includes(squash(query)));
      const place = (c: CharacterCard) => {
        const n = names.get(c.id)!;
        return hit(n.card) ? 0 : hit(n.other) ? 1 : hit(n.version) ? 2 : 3;
      };
      return [...single].sort((a, b) => place(a) - place(b));
    }
    /* STRONGEST FIRST, and the rank is precomputed rather than compared here:
       it is a total order over the whole corpus, so a filtered view stays in
       the same relative order as the unfiltered one. */
    /* A character the reader has turned into one of its forms sorts as that
       form: Immortal Hulk takes Immortal Hulk's place, not the Hulk's. */
    if (sort === "power") {
      const powerOf = (c: CharacterCard) =>
        versions[c.id]?.[choices[c.id] ?? ""]?.sortRank ?? c.power;
      return [...single].sort((a, b) => powerOf(a) - powerOf(b));
    }
    /**
     * ONE COMPARISON, NEGATED, rather than two sorts kept in step. And
     * `localeCompare` with the page's own locale, so Arabic sorts by Arabic
     * rules — a codepoint sort puts أ after ي and gets the alphabet wrong in
     * the language the page is written in.
     */
    const dir = sort === "za" ? -1 : 1;
    return [...single].sort(
      (a, b) => dir * a.name.localeCompare(b.name, locale),
    );
  }, [
    index,
    chip,
    query,
    haystack,
    names,
    sort,
    locale,
    versions,
    choices,
    cards,
    listForms,
  ]);

  /**
   * BACK TO THE CARD YOU LEFT FROM, where it is NOW. Turning the Hulk into
   * Host of the One Below All moves his card from 117th to 28th in Strongest,
   * so the browser's own scroll restore lands on whoever took his old place.
   * The card clicked is remembered for the tab; when the grid next renders,
   * it is scrolled to and focused. Re-armed on every render of the list, so
   * it waits out the saved forms arriving after hydration.
   */
  useEffect(() => {
    let id: string | null = null;
    try {
      id = sessionStorage.getItem(RETURN_KEY);
    } catch {
      return;
    }
    if (!id) return;
    const timer = setTimeout(() => {
      /* A form in two menus has one card, under one of them: Cosmic Ghost
         Rider's is looked for by his own name when the pair is not there. */
      const own = CSS.escape(id!.slice(id!.lastIndexOf("/") + 1));
      const li =
        document.querySelector<HTMLElement>(
          `[data-char="${CSS.escape(id!)}"]`,
        ) ?? document.querySelector<HTMLElement>(`[data-char$="/${own}"]`);
      if (li) {
        li.scrollIntoView({ block: "center" });
        li.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      }
      try {
        sessionStorage.removeItem(RETURN_KEY);
      } catch {
        /* Storage refused: the way back just lands where the browser puts it. */
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [shown]);

  return (
    <>
      <div className="char-controls">
        {/* A real label, above its input. Never a placeholder doing that job. */}
        <label className="char-search">
          <span className="char-search-label">{t("searchLabel")}</span>
          <input
            type="search"
            /* "auto" only once there is text: an empty field resolves to LTR, which
               set the Arabic placeholder left-aligned and backwards. Empty, it
               inherits the page direction. */
            dir={query ? "auto" : undefined}
            className="search-input"
            placeholder={t("searchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={dismissOnEnter}
            autoComplete="off"
            enterKeyHint="search"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </label>

        {/* Two states, so a segmented control rather than a select: both
            options are visible and switching is one tap, not three. */}
        <div
          className="char-sort"
          role="radiogroup"
          aria-label={t("sortLabel")}
          onKeyDown={onRadioKeys}
        >
          {(["fame", "power", "az", "za"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={sort === mode}
              tabIndex={sort === mode ? 0 : -1}
              className="chip"
              onClick={() => setSort(mode)}
            >
              {t(`sort.${mode}`)}
            </button>
          ))}
        </div>

        {/**
         * ONE radiogroup across all three rows, not three.
         *
         * Visually these are three labelled bands, but they are still a single
         * choice — picking Avengers unpicks Heroes. Three radiogroups would
         * tell a screen reader there are three independent choices here, which
         * is not what the filter does. The band labels are `presentation`
         * headings inside the one group.
         */}
        <div
          className="char-chips"
          role="radiogroup"
          aria-label={t("heading")}
          onKeyDown={onRadioKeys}
        >
          {/**
           * BANDS, AND A BAND OF CHILDREN IS ITS OWN BAND.
           *
           * The level chips used to sit inline among their siblings, which put
           * "Omega" next to "Inhumans" and made a narrowing look like a peer.
           * When a parent is active its children get their own labelled panel
           * under its line, so the hierarchy is visible rather than implied.
           */}
          {GROUPS.map((g) => {
            const parents = g.chips.filter((c) => !c.parent);
            /**
             * THE OPEN PARENT IS THE SELECTION *OR* THE SELECTION'S PARENT.
             *
             * Keying the child band off `parent === chip` alone made it vanish
             * the moment you chose a child: nothing has "mutant-gamma" as its
             * parent, so the band emptied and the row you were standing in
             * disappeared under you. Choosing Gamma means Mutants AND Gamma
             * are both active, and the band has to stay open to say so.
             */
            const openParent = CHIPS.find((c) => c.id === chip)?.parent ?? chip;
            const family = g.chips.filter((c) => c.parent === openParent);
            /* A second press on the parent puts the panel away and leaves the
               list as it was; the parent then names a chosen child itself. */
            const kids = folded === openParent ? [] : family;
            return (
              <div key={g.group} className="chip-band-group">
                <div className="chip-band">
                  <span className="chip-band-label" aria-hidden="true">
                    {t(`chipGroup.${g.group}`)}
                  </span>
                  {/**
                   * A NATIVE <details> ON SMALL SCREENS ONLY.
                   *
                   * Fifty chips is a wall on a phone and a useful map on a
                   * desktop. CSS opens and locks this at 48rem, so a wide
                   * screen sees the row exactly as before and never a
                   * disclosure — no JS, no breakpoint state, no hydration.
                   */}
                  {/**
                   * CLOSED BY DEFAULT, and that is the whole point on a phone.
                   *
                   * It shipped `open`, so a narrow screen showed every band
                   * expanded: fifty-odd chips to scroll past before the first
                   * character. The page is for finding people, not for reading
                   * a taxonomy. Closed, each band is one row that names the
                   * band and its current choice, so the three of them cost
                   * three rows and the characters start immediately below.
                   *
                   * No `open` attribute at all now — CSS forces the row
                   * visible above 48rem, so the desktop never sees a
                   * disclosure and loses nothing.
                   */}
                  {/**
                   * `name` MAKES THIS A NATIVE EXCLUSIVE ACCORDION.
                   *
                   * Three bands that all open at once means opening the third
                   * pushes the grid down by the height of the other two, which
                   * is what made it feel like the page jumped. Sharing a name
                   * closes the others automatically, so at most one band is
                   * ever expanded and the movement is bounded by that band.
                   * No JavaScript: the browser does it.
                   */}
                  <details className="chip-fold" name="chip-band">
                    <summary className="chip-fold-summary">
                      <span className="chip-fold-name">
                        {t(`chipGroup.${g.group}`)}
                      </span>
                      {/**
                       * THE VALUE ONLY WHEN THERE IS ONE, which is the whole
                       * of that note. Every band defaulted to printing
                       * "All" beside its arrow, so a phone opened on three
                       * rows saying nothing three times. "All" is the absence
                       * of a filter and does not need announcing.
                       *
                       * It still shows once a band is actually filtering,
                       * because a collapsed row that hides its own state
                       * defeats the point of collapsing it: you would have to
                       * open all three to find out what is narrowing the list.
                       */}
                      {g.chips.some((c) => c.id === chip) && chip !== "all" && (
                        <span className="chip-fold-value">
                          {/* "Founders" alone does not say whose. */}
                          {openParent !== chip &&
                            `${t(`chip.${openParent}`)}: `}
                          {t(`chip.${chip}`)}
                        </span>
                      )}
                    </summary>
                    {/* Each band is its own arrow-key row and a named group,
                        so a screen reader hears "Teams, group" even above
                        48rem, where the summary carrying the name is hidden. */}
                    <UnfoldRow
                      label={t(`chipGroup.${g.group}`)}
                      open={
                        kids.length > 0
                          ? parents.findIndex((c) => c.id === openParent)
                          : -1
                      }
                      chips={parents.map((c, i) => (
                        <button
                          key={c.id}
                          type="button"
                          role="radio"
                          /* Only the real choice is checked: two checked
                             radios in one group is invalid. A parent whose
                             own band is open keeps the chosen LOOK through
                             data-open, which the CSS styles the same way. */
                          aria-checked={openParent === c.id && kids.length === 0}
                          data-open={
                            openParent === c.id && kids.length > 0
                              ? "true"
                              : undefined
                          }
                          data-kids={
                            g.chips.some((x) => x.parent === c.id) || undefined
                          }
                          tabIndex={tabStop(
                            chip === c.id || openParent === c.id,
                            i === 0,
                            parents.some(
                              (x) => x.id === chip || x.id === openParent,
                            ),
                          )}
                          className="chip"
                          onClick={() =>
                            openParent === c.id && family.length > 0
                              ? setFolded(kids.length > 0 ? c.id : null)
                              : setChip(c.id)
                          }
                        >
                          {t(`chip.${c.id}`)}
                          {openParent === c.id &&
                            chip !== c.id &&
                            kids.length === 0 &&
                            `: ${t(`chip.${chip}`)}`}
                        </button>
                      ))}
                    >
                      {kids.length > 0 && (
                        <div
                          key={`${openParent}-kids`}
                          className="chip-sub"
                          role="group"
                          aria-label={`${t(`chip.${openParent}`)}: ${t(`chipGroup.${openParent}`)}`}
                          data-radio-scope
                        >
                          {/* The PARENT names this band, not the selection. Keying
                              it to `chip` printed "chipGroup.mutant-alpha", which
                              has no message and rendered as the raw key. */}
                          <span className="chip-sub-label" aria-hidden="true">
                            {t(`chipGroup.${openParent}`)}
                          </span>
                          <div className="chip-sub-row">
                            {/* ALL FIRST, as on the tier list: the parent's own answer,
                              said inside its band, so "everyone" and each part of
                              it are the same kind of choice. */}
                            <button
                              type="button"
                              role="radio"
                              aria-checked={chip === openParent}
                              tabIndex={tabStop(
                                chip === openParent,
                                true,
                                true,
                              )}
                              className="chip"
                              onClick={() => setChip(openParent)}
                            >
                              {t("chip.all")}
                            </button>
                            {kids.map((c) => (
                              <button
                                key={c.id}
                                type="button"
                                role="radio"
                                aria-checked={chip === c.id}
                                tabIndex={tabStop(chip === c.id, false, true)}
                                className="chip"
                                /* A level nobody carries is shown but not pressable:
                                 it teaches the system without offering a dead end. */
                                disabled={!index.some((x) => c.match(x))}
                                onClick={() => setChip(c.id)}
                              >
                                {t(`chip.${c.id}`)}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </UnfoldRow>
                  </details>
                </div>
              </div>
            );
          })}
        </div>

        <div className="char-foot">
          <p className="char-count tabular" role="status" aria-live="polite">
            {t(listForms ? "bothListed" : "count", { n: shown.length })}
          </p>
          <label className="char-forms">
            <input
              type="checkbox"
              checked={listForms}
              onChange={(e) =>
                set({ show: e.target.checked ? "all" : CHAR_DEFAULTS.show })
              }
            />
            {t("showVersions")}
          </label>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="char-empty">
          {query.trim() === "" ? t("emptyFilter") : t("empty", { query })}
        </p>
      ) : (
        <ul className="char-grid" role="list">
          {shown.map((c, i) => {
            /* The form the reader last picked for this character, if any:
               its art, its name and its page. Sorting and search stay on
               the base, so the card keeps its place. */
            const face = versions[c.id]?.[choices[c.id] ?? ""];
            return (
              <li key={c.id} data-char={c.id}>
                <Link
                  className="char-tile"
                  href={face?.href ?? c.href ?? `/${locale}/characters/${c.id}`}
                  onClick={() => {
                    try {
                      sessionStorage.setItem(RETURN_KEY, c.id);
                    } catch {
                      /* Storage refused: the way back just lands where the browser puts it. */
                    }
                  }}
                >
                  {/**
                   * A FILTER ASKS A DIFFERENT QUESTION FROM A SEARCH, so the
                   * badge answers a different one.
                   *
                   * Filtering to the X-Men and reading 100, 123, 124 makes the
                   * reader do the subtraction; 1, 2, 3 answers the question they
                   * filtered in order to ask. But searching a NAME is a lookup,
                   * not a category — type "Storm" and the list is one row long,
                   * and telling her she is 1st of 1 says nothing at all. There
                   * the only useful number is where she stands in the whole
                   * corpus.
                   *
                   * `.tile-index` is the badge the numbered posters use, down to
                   * the corner it sits in.
                   */}
                  {sort === "power" && (
                    <span className="tile-index tabular">
                      {query.trim() === ""
                        ? i + 1
                        : (places.get(c.id) ?? c.rank)}
                    </span>
                  )}
                  {face ? (
                    <Avatar src={face.image} name={face.name} />
                  ) : c.performerOf && c.baseImage ? (
                    <SplitAvatar
                      characterSrc={c.baseImage}
                      actorSrc={c.image}
                      name={c.name}
                    />
                  ) : (
                    <Avatar src={c.image} name={c.name} />
                  )}
                  <span className="char-tile-body">
                    <span className="char-tile-name">
                      {face ? face.name : c.name}
                      {c.of && (
                        <span className="char-tile-of">{c.of.name}</span>
                      )}
                    </span>
                    {/* A comics form is in no title here, and a bare 0 says nothing. */}
                    {(!c.of || c.appearances > 0) && (
                      <span className="char-tile-meta tabular">
                        {c.appearances}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
