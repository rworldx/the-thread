"use client";

import { onRadioKeys, tabStop } from "./radio-keys";
import { useMemo } from "react";
import { useUrlState } from "@/lib/use-url-state";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { normalise, squash } from "@/lib/search";
import { Avatar, SplitAvatar } from "@/app/components/avatar";
import type { MutantClass } from "@/content/character-schema";
import { dismissOnEnter } from "./keyboard";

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
  /** 1 is strongest, unique across the corpus. See lib/power.ts. */
  power: number;
  /** 0 is strongest. The tier is the claim; the rank only breaks ties. */
  powerTier: number;
}

/**
 * THIRTY CHIPS, IN THREE GROUPS — because thirty in one row is a wall.
 *
 * The list grew from nine to thirty on request, and a flat run of thirty
 * identical pills is not a filter, it is a search problem with buttons. They
 * split along the three questions a reader is actually asking, and the group
 * label says which question each row answers:
 *
 *   ROLE     which side are they on
 *   TEAM     who do they stand next to
 *   KIND     what ARE they
 *
 * EVERY CHIP IS DERIVED FROM A FIELD, never from a hand-listed set of ids. A
 * chip that names its members is a second source of truth for membership, and
 * it goes stale the moment a character is added — which is exactly what
 * happened to the affiliations these read from, twice, in one afternoon. The
 * cost of the rule is that adding a team means adding an affiliation to the
 * corpus. That is the right place for it.
 *
 * `mutant` reads SPECIES, not `mutantClass`. It used to read the class, which
 * silently excluded every mutant Marvel has never published a rank for — the
 * chip said 13 when the corpus held 38.
 */
type Rule = (c: CharacterCard) => boolean;
const aff =
  (name: string): Rule =>
  (c) =>
    c.affiliation.includes(name);
const is =
  (...names: string[]): Rule =>
  (c) =>
    c.species !== null && names.includes(c.species);

/**
 * A CHIP CAN HAVE A PARENT, and children only appear once the parent is on.
 *
 * "Mutant" is a useful answer and "Omega" is a better one, but showing both
 * at once puts thirty chips on a page whose whole job is narrowing. So the
 * level chips live under their parent and unfold when it is chosen: press
 * Mutant and the classes appear, press Symbiote and the four origins do.
 *
 * The parent chip stays selectable throughout, because "all mutants" is still
 * the most common thing anyone wants.
 */
/**
 * ORDER IS ROLE, THEN KIND, THEN TEAM, and that is a change.
 *
 * Team used to come second. But "what is this person" narrows harder and more
 * naturally than "whose side are they on" — a reader who wants mutants wants
 * mutants, while a reader who wants the Avengers usually already has a name in
 * mind and would search it. Kind also owns the child bands, so putting it
 * mid-page keeps the unfolding near the top rather than below fifty chips.
 */
const GROUPS: {
  group: string;
  chips: { id: string; match: Rule; parent?: string }[];
}[] = [
  {
    group: "role",
    chips: [
      { id: "all", match: () => true },
      { id: "hero", match: (c) => c.category === "hero" },
      { id: "villain", match: (c) => c.category === "villain" },
      { id: "antihero", match: (c) => c.category === "antihero" },
      { id: "antivillain", match: (c) => c.category === "antivillain" },
    ],
  },
  {
    group: "kind",
    /**
     * ORDERED FROM WHAT PEOPLE LOOK FOR TO WHAT THEY STUMBLE ON, on the same
     * test the team band now uses: how many people have heard of it, judged
     * by what has been on a screen.
     *
     * Mutants, humans and super-soldiers lead because those are the three
     * questions a reader actually arrives with. SYMBIOTES COME FOURTH, ahead
     * of every non-human people, because Venom has carried three films of his
     * own and nobody needs the word explained. Then Asgardians and gods, then
     * sorcerers, then the Hulks -- each of them a person somebody can name.
     *
     * Then the peoples, in the order the films made them legible: Wakandans,
     * Eternals, Kree, Skrulls, Inhumans, Talokanil. The Shi'ar are last of
     * those because they have never been on screen at all.
     *
     * COSMIC CLOSES THE BAND and takes its four children with it -- Abstracts,
     * Celestials, Elders, Heralds. It is the deep end, and a reader who wants
     * it will scroll for it. Celestials are NOT top-level: they are a kind of
     * cosmic entity, which is what the corpus already believed.
     *
     * Families stay whole. A child chip only appears once its parent is on,
     * so a parent and its children have to remain adjacent.
     */
    chips: [
      /* A CLASS IMPLIES THE KIND. Anyone carrying a published mutant rank is a
         mutant whatever their species field says, so the parent can never lose
         one of its own levels. */
      {
        id: "mutant",
        match: (c) =>
          is("Mutant", "Mutant hybrid")(c) || Boolean(c.mutantClass),
      },
      {
        id: "mutant-omega",
        parent: "mutant",
        match: (c) => c.mutantClass === "omega",
      },
      {
        id: "mutant-alpha",
        parent: "mutant",
        match: (c) => c.mutantClass === "alpha",
      },
      {
        id: "mutant-beta",
        parent: "mutant",
        match: (c) => c.mutantClass === "beta",
      },
      {
        id: "mutant-gamma",
        parent: "mutant",
        match: (c) => c.mutantClass === "gamma",
      },
      /* Delta and epsilon match nobody here and are shown anyway, disabled, so
         the six-level system is legible rather than looking like four. They
         are real classifications from adjacent material; the corpus simply
         holds no one who carries them. */
      {
        id: "mutant-delta",
        parent: "mutant",
        match: (c) => c.mutantClass === "delta",
      },
      {
        id: "mutant-epsilon",
        parent: "mutant",
        match: (c) => c.mutantClass === "epsilon",
      },
      {
        id: "human",
        /**
         * ORDINARY MEANS ORDINARY, and the rule kept letting people through.
         *
         * It began as species plus "no mutant class, no magic", which misses
         * anyone whose powers were GRANTED rather than born: Black Panther on
         * the herb, Doom studying sorcery, Molecule Man rewriting matter. Each
         * was caught by reading a record rather than by the rule.
         *
         * A cosmic, divine or symbiotic label now disqualifies too. Someone
         * who holds a multiverse together is not in the chip for people with
         * no powers, whatever their species field says.
         */
        match: (c) =>
          c.species === "Human" &&
          c.mutantClass === null &&
          (c.magicSchools?.length ?? 0) === 0 &&
          !aff("Magic")(c) &&
          !aff("Masters of the Mystic Arts")(c) &&
          !aff("Cosmic entities")(c) &&
          !aff("Celestials")(c) &&
          !aff("Heralds of Galactus")(c) &&
          !aff("Elders of the Universe")(c) &&
          !aff("Symbiotes")(c) &&
          !aff("Gods")(c),
      },
      { id: "super-soldier", match: is("Enhanced human") },
      /* NO ClanDestine CHIP. It matched exactly one character — Wallop — which
         spotted on the page, and a filter that returns one person is a label
         wearing a filter's clothes. The affiliation stays on his card, where
         it reads as a fact about him rather than as a group to browse. */
      /* HOSTS COUNT. A separate "Venom family" chip was a duplicate of this
         one, and the only thing it added was people this chip was missing by
         reading species alone — Agent Venom carrying the Venom symbiote is a
         symbiote answer to "show me the symbiotes". */
      /* Same rule: a symbiote origin implies a symbiote. */
      {
        id: "symbiote",
        match: (c) =>
          is("Symbiote", "Symbiote god", "Symbiote host")(c) ||
          Boolean(c.symbioteClass),
      },
      {
        id: "symbiote-lineage",
        parent: "symbiote",
        match: (c) => c.symbioteClass === "lineage",
      },
      {
        id: "symbiote-spawn",
        parent: "symbiote",
        match: (c) => c.symbioteClass === "spawn",
      },
      {
        id: "symbiote-anomaly",
        parent: "symbiote",
        match: (c) => c.symbioteClass === "anomaly",
      },
      {
        id: "symbiote-ancient",
        parent: "symbiote",
        match: (c) => c.symbioteClass === "ancient",
      },
      {
        id: "symbiote-gestalt",
        parent: "symbiote",
        match: (c) => c.symbioteClass === "gestalt",
      },
      {
        id: "asgardian",
        /* Species OR affiliation. Throg is a frog with a splinter of Mjolnir
           and Alligator Loki is an alligator in horns — both of Asgard, and
           neither has an Asgardian body. Belonging is the question here. */
        match: (c) => is("Asgardian", "Frost Giant")(c) || aff("Asgard")(c),
      },
      { id: "god", match: (c) => aff("Gods")(c) || is("Olympian")(c) },
      {
        id: "magician",
        /* "Magic" is an affiliation because magic is a ROLE here, not a
           species. Wanda is an Enhanced human, Loki and Sylvie are Frost
           Giants, and no species rule reaches all three. */
        /**
         * ANYONE WITH A SCHOOL IS A MAGIC USER, and that clause is doing real
         * work rather than tidying. Nine were tagged with a school and did not
         * match this chip — Frigga among them, who taught Loki everything he
         * knows and carried Asgard and Gods but never Magic. So did Hela, four
         * Lokis, Selene, Nature Girl and Mister Negative. Same failure as the
         * Heralds sitting under Cosmic entities without matching it: a parent
         * that does not contain its own children hides them.
         */
        match: (c) =>
          /* Truthy, NOT `!== null`. An unset field arrives as undefined, and
             `undefined !== null` is true, so the strict form matched all 651
             characters and the chip became "everyone". */
          c.magicSchools.length > 0 ||
          aff("Magic")(c) ||
          aff("Masters of the Mystic Arts")(c) ||
          is("Witch", "Demon", "Human avatar")(c),
      },
      /**
       * BY WHAT THEY PRACTISE, not by what they are.
       *
       * These were Sorcerers / Elder Gods / Demons, which sorts magic users by
       * SPECIES and puts Loki and Agatha in the same "neither" bucket while
       * separating Strange from Mordo, who draw on the identical source.
       * Reading `magicSchool` asks the question a reader means.
       */
      {
        id: "magic-eldritch",
        parent: "magician",
        match: (c) => c.magicSchools.includes("eldritch"),
      },
      {
        id: "magic-asgardian",
        parent: "magician",
        match: (c) => c.magicSchools.includes("asgardian"),
      },
      {
        id: "magic-chaos",
        parent: "magician",
        match: (c) => c.magicSchools.includes("chaos"),
      },
      /**
       * DARK IS AN UMBRELLA, AND IT HAS TO BE.
       *
       * The corpus splits it four ways because Dormammu's Dark Dimension,
       * Mephisto's hell, Agatha's coven witchcraft and Selene's life-draining
       * are genuinely different practices. But every fan calls all of them
       * dark magic, and after the split there was no way left to ask the
       * question people actually ask. So the umbrella stays and the precise
       * schools sit beside it: press Dark for all of them, press Dark
       * Dimension for Dormammu's line specifically.
       */
      {
        id: "magic-dark",
        parent: "magician",
        match: (c) =>
          c.magicSchools.some((k) =>
            [
              "dark-dimension",
              "infernal",
              "witchcraft",
              "necromancy",
              "blood",
            ].includes(k),
          ),
      },
      {
        id: "magic-dark-dimension",
        parent: "magician",
        match: (c) => c.magicSchools.includes("dark-dimension"),
      },
      {
        id: "magic-infernal",
        parent: "magician",
        match: (c) => c.magicSchools.includes("infernal"),
      },
      {
        id: "magic-witchcraft",
        parent: "magician",
        match: (c) => c.magicSchools.includes("witchcraft"),
      },
      {
        id: "magic-necromancy",
        parent: "magician",
        match: (c) => c.magicSchools.includes("necromancy"),
      },
      {
        id: "magic-blood",
        parent: "magician",
        match: (c) => c.magicSchools.includes("blood"),
      },
      {
        id: "magic-voodoo",
        parent: "magician",
        match: (c) => c.magicSchools.includes("voodoo"),
      },
      {
        id: "magic-elder",
        parent: "magician",
        match: (c) => c.magicSchools.includes("elder"),
      },
      {
        id: "magic-green",
        parent: "magician",
        match: (c) => c.magicSchools.includes("green"),
      },
      { id: "hulks", match: aff("Hulks") },
      /* AI SITS HERE, between the Hulks and the peoples, because Ultron and
         Vision are names anybody can produce and JARVIS is the voice from
         eight films. It takes SYNTHEZOIDS too: Vision and White Vision are
         bodies built around a mind, which is the thing this chip is for, and
         a reader looking for the AIs is looking for them first. */
      {
        id: "ai",
        /* NOT `Artificial being`, which I added here to keep Zola on the chip
           after his species became `Machine`, and which dragged ADAM WARLOCK
           onto it at 110th -- a cosmic being the Enclave grew in a cocoon,
           filed under the AIs. Bi-Beast came with him.
           `Machine` is gone too, and for the reason given against it: it held the
           SENTINELS and MASTER MOLD, which are hardware. An AI is a mind. A
           Sentinel is a weapon with a target list, and nobody looking for the
           artificial minds is looking for a robot army. Zola stays on the chip
           because he is software again -- in the MCU he is a screen with no
           body at all. */
        match: is("Artificial intelligence", "Synthezoid"),
      },
      /* Peoples, not teams. Wakandans sat in the team band, which said the
         nation is something you join rather than somewhere you are from —
         the same category error as filing Kree under teams. */
      { id: "wakandan", match: aff("Wakandans") },
      { id: "eternal", match: is("Eternal") },
      { id: "kree", match: (c) => is("Kree")(c) || aff("Kree")(c) },
      { id: "skrull", match: (c) => is("Skrull")(c) || aff("Skrull")(c) },
      { id: "inhuman", match: (c) => is("Inhuman")(c) || aff("Inhumans")(c) },
      {
        id: "talokanil",
        match: (c) => is("Talokanil")(c) || aff("Talokanil")(c),
      },
      {
        id: "shiar",
        match: (c) => is("Shi'ar", "Strontian")(c) || aff("Shi'ar")(c),
      },
      {
        id: "cosmic",
        match: (c) =>
          is(
            "Abstract entity",
            "Abstract Entity",
            "Cosmic entity",
            "Cosmic Being",
            "Watcher",
          )(c) ||
          aff("Cosmic entities")(c) ||
          aff("Celestials")(c) ||
          /* The children have to be inside the parent. Heralds and Elders each
             had a chip UNDER Cosmic entities while failing to match Cosmic
             entities itself, so pressing the parent hid the very people the
             child chips listed. */
          aff("Heralds of Galactus")(c) ||
          aff("Elders of the Universe")(c),
      },
      {
        id: "abstract",
        parent: "cosmic",
        match: is("Abstract entity", "Abstract Entity"),
      },
      {
        id: "celestial",
        parent: "cosmic",
        match: (c) => is("Celestial")(c) || aff("Celestials")(c),
      },
      {
        id: "elder-universe",
        parent: "cosmic",
        match: aff("Elders of the Universe"),
      },
      { id: "herald", parent: "cosmic", match: aff("Heralds of Galactus") },
    ],
  },
  {
    group: "team",
    /**
     * ORDERED BY HOW MANY PEOPLE HAVE HEARD OF THEM, which replaces "MCU
     * rosters first, in the order the films introduced them". Introduction
     * order is a fact about the films; it is not a fact about the reader, and
     * this band is the one a newcomer scans first.
     *
     * Built from two sources rather than taste. On legacy: the X-Men and the
     * Avengers "compete for first place", with the Fantastic Four behind them
     * as the team Marvel was built on. On screen recognition: the Avengers and
     * the Guardians are "known even by those with only a passing knowledge of
     * the superhero genre" — which is the test that matters on a site whose
     * whole job is telling somebody what to watch.
     *
     * Where the two disagreed, screen won, because that is this site's reader.
     * That is why THUNDERBOLTS sits mid-band despite a 2025 film — the same
     * source says the public "still hasn't been won over" — and why MIDNIGHT
     * SONS sits below YOUNG AVENGERS, which is stated outright.
     *
     * Four bands, loosely: household names, then anyone who has seen the
     * films, then anyone following them, then the ones you need the comics
     * for. Inside a band the order is a judgement and not a measurement.
     */
    chips: [
      { id: "avengers", match: aff("Avengers") },
      { id: "x-men", match: aff("X-Men") },
      { id: "guardians", match: aff("Guardians of the Galaxy") },
      { id: "fantastic-four", match: aff("Fantastic Four") },
      /* The six who stood in a circle in 2012. A fixed, closed set — it is
         the only team on this page that can never gain a member, which is
         exactly why people ask for it by name. Kept beside the Avengers
         rather than inside them: every one of the six is on both chips. */
      { id: "original-six", match: aff("Original Six") },
      { id: "spider-verse", match: (c) => c.spiderVerse },
      { id: "defenders", match: aff("Defenders") },
      { id: "sinister-six", match: aff("Sinister Six") },
      { id: "brotherhood", match: aff("Brotherhood") },
      { id: "thunderbolts", match: aff("Thunderbolts") },
      { id: "team-cap", match: aff("Team Captain America") },
      { id: "team-iron-man", match: aff("Team Iron Man") },
      { id: "agents", match: aff("S.H.I.E.L.D.") },
      /* Thanos's five generals. The affiliation and its label already
         existed; only the chip was missing, so the team could be read off a
         card and not searched for. Five now that Supergiant is here — the
         comics roster. The films used four. */
      { id: "black-order", match: aff("Black Order") },
      { id: "young-avengers", match: aff("Young Avengers") },
      { id: "x-force", match: aff("X-Force") },
      /* THE OTHER multiverse team, and the two belong beside each other: one
         was assembled to save every universe and the other decided which
         universes were allowed to know things. Captain Carter is on both, and
         she is the only name this page repeats across two teams from two
         different Earths. */
      { id: "illuminati", match: aff("Illuminati") },
      /* THE OTHER GUARDIANS, and the reason this chip is worth having is that
         six of its seven members are filed under records a reader would never
         think to open: Party Thor is on Thor's page, Strange Supreme is on
         Strange's, Gamora of the Blade is on Gamora's. The team is the only
         thing that gathers them, and it is the one team on this page whose
         members are each from a different universe. */
      {
        id: "guardians-multiverse",
        match: aff("Guardians of the Multiverse"),
      },
      /* THE RAVAGERS, who had no affiliation at all until now -- so searching
         the word returned nothing and four of them, Yondu included, belonged
         to no team on the page. Beside the Guardians because the two rosters
         overlap and a reader looking for one is usually looking for both. */
      { id: "ravagers", match: aff("Ravagers") },
      { id: "loki-variants", match: aff("Loki variants") },
      { id: "midnight-sons", match: aff("Midnight Sons") },
      { id: "weapon-x", match: aff("Weapon X") },
      { id: "spider-society", match: aff("Spider-Society") },
      { id: "new-mutants", match: aff("New Mutants") },
      { id: "x-factor", match: aff("X-Factor") },
      { id: "generation-x", match: aff("Generation X") },
      { id: "hellfire", match: aff("Hellfire Club") },
      { id: "morlocks", match: aff("Morlocks") },
      { id: "marauders", match: aff("Marauders") },
      { id: "acolytes", match: aff("Acolytes") },
      { id: "hellions", match: aff("Hellions") },
      { id: "inheritors", match: aff("Inheritors") },
      /* Ultimate Spider-Man's team, named in seasons 3 and 4. Sits beside
         Young Avengers because they are the same idea — the next generation,
         training rather than arrived — and a reader looking for one of them
         is looking for the other. NOT the comics roster of the same name:
         Night Thrasher, Speedball and Namorita are a different set of people
         and none of them are here. */
      { id: "new-warriors", match: aff("New Warriors") },
      /* THE ORIGINAL FIVE ARE A DIFFERENT TEAM, and filing them as New
         Warriors was wrong. Nick Fury's five trainees — Spider-Man, White
         Tiger, Power Man, Iron Fist and Nova — come first and are never named
         on screen; the New Warriors are formed in season 3 around Agent Venom,
         Iron Spider, Ka-Zar and the rest. Peter leads both, and he is the only
         name on both chips. */
      { id: "spider-mans-team", match: aff("Spider-Man's Team") },
      { id: "revengers", match: aff("Revengers") },
    ],
  },
];

const CHIPS = GROUPS.flatMap((g) => g.chips);

/** Module-level, so the hook's mount effect runs once per mount. */
const CHAR_DEFAULTS: { chip: string; q: string; sort: string } = {
  chip: "all",
  q: "",
  sort: "fame",
};

export function CharacterBrowser({
  index,
  locale,
}: {
  index: CharacterCard[];
  locale: string;
}) {
  const t = useTranslations("characters");
  /* In the URL, so back restores it. See `lib/use-url-state.ts`. */
  const [{ chip, q: query, sort }, set] = useUrlState(CHAR_DEFAULTS);
  const setChip = (v: string) => set({ chip: v });
  const setQuery = (v: string) => set({ q: v });
  const setSort = (v: string) => set({ sort: v });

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
  const haystack = useMemo(() => {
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
     * catch. So the term lives HERE, in the haystack only: it finds her, and
     * it cannot put her in a film she is not in.
     *
     * Keep this map tiny. It is for names people use that the corpus cannot
     * safely hold, not a keyword bag.
     */
    const ALSO_FIND: Record<string, string> = { "mary-jane-watson": "mj" };
    const SYNONYMS: Record<string, string> = {
      "S.H.I.E.L.D.": "agent agents shield",
      "Masters of the Mystic Arts": "sorcerer wizard magic",
      Magic: "sorcerer wizard witch",
      Asgard: "asgardian god",
      Gods: "god goddess",
      Hulks: "gamma",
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
            c.category,
            ...c.actors,
            ALSO_FIND[c.id] ?? "",
            /* Squashed too, so "spiderman" and "msmarvel" both land. */
            squash(c.name),
            squash(c.nameEn),
          ].join(" "),
        ),
      ]),
    );
  }, [index]);

  const shown = useMemo(() => {
    /* `CHIPS` is built by flatMap, so its element type is no longer a tuple
       and `CHIPS[0]` is `T | undefined`. The fallback is "no filter", which is
       what "all" means, rather than a non-null assertion. */
    const rule = CHIPS.find((x) => x.id === chip)?.match ?? (() => true);
    const q = normalise(query);
    const kept = index.filter(
      (c) =>
        rule(c) &&
        (q === "" ||
          (haystack.get(c.id) ?? "").includes(q) ||
          (haystack.get(c.id) ?? "").includes(squash(query))),
    );
    /**
     * THE TWO TEAMS THAT HOLD BOTH A SPIDER-MAN AND A PERFORMANCE OF HIM.
     *
     * Avengers and Team Iron Man each list `spider-man` and the Tom Holland
     * record, so both render and the row shows two near-identical Spider-Men.
     * The project pages already solved this: the performance REPLACES the
     * character it performs and the avatar is split, half art and half actor.
     *
     * Only these two, deliberately. Everywhere else the two records stay
     * separate, because a reader browsing all characters is looking for the
     * character and a reader browsing a Spider chip wants every Peter listed.
     */
    const merged =
      chip === "avengers" || chip === "team-iron-man"
        ? (() => {
            const replaced = new Set(
              kept.flatMap((c) => (c.performerOf ? [c.performerOf] : [])),
            );
            return kept.filter((c) => !replaced.has(c.id));
          })()
        : kept;
    if (sort === "fame") return merged;
    /* STRONGEST FIRST, and the rank is precomputed rather than compared here:
       it is a total order over the whole corpus, so a filtered view stays in
       the same relative order as the unfiltered one. */
    if (sort === "power") return [...merged].sort((a, b) => a.power - b.power);
    /**
     * ONE COMPARISON, NEGATED, rather than two sorts kept in step. And
     * `localeCompare` with the page's own locale, so Arabic sorts by Arabic
     * rules — a codepoint sort puts أ after ي and gets the alphabet wrong in
     * the language the page is written in.
     */
    const dir = sort === "za" ? -1 : 1;
    return [...merged].sort(
      (a, b) => dir * a.name.localeCompare(b.name, locale),
    );
  }, [index, chip, query, haystack, sort, locale]);

  return (
    <>
      <div className="char-controls">
        {/* A real label, above its input. Never a placeholder doing that job. */}
        <label className="char-search">
          <span className="char-search-label">{t("searchLabel")}</span>
          <input
            type="search"
            dir="auto"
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
           * When a parent is active its children get their own labelled band
           * underneath, so the hierarchy is visible rather than implied.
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
            const kids = g.chips.filter((c) => c.parent === openParent);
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
                          {t(`chip.${chip}`)}
                        </span>
                      )}
                    </summary>
                    {/* Each band is its own arrow-key row and a named group,
                        so a screen reader hears "Teams, group" even above
                        48rem, where the summary carrying the name is hidden. */}
                    <div
                      className="chip-band-row"
                      role="group"
                      aria-label={t(`chipGroup.${g.group}`)}
                      data-radio-scope
                    >
                      {parents.map((c, i) => (
                        <button
                          key={c.id}
                          type="button"
                          role="radio"
                          /* Only the real choice is checked: two checked
                             radios in one group is invalid. A parent whose
                             child is chosen keeps the chosen LOOK through
                             data-open, which the CSS styles the same way. */
                          aria-checked={chip === c.id}
                          data-open={openParent === c.id && chip !== c.id ? "true" : undefined}
                          tabIndex={tabStop(
                            chip === c.id || openParent === c.id,
                            i === 0,
                            parents.some((x) => x.id === chip || x.id === openParent),
                          )}
                          className="chip"
                          onClick={() => setChip(c.id)}
                        >
                          {t(`chip.${c.id}`)}
                        </button>
                      ))}
                    </div>
                  </details>
                </div>
                {kids.length > 0 && (
                  <div className="chip-band chip-band-child">
                    {/* The PARENT names this band, not the selection. Keying
                        it to `chip` printed "chipGroup.mutant-alpha", which
                        has no message and rendered as the raw key. */}
                    <span className="chip-band-label" aria-hidden="true">
                      {t(`chipGroup.${openParent}`)}
                    </span>
                    <div
                      className="chip-band-row"
                      role="group"
                      aria-label={t(`chipGroup.${openParent}`)}
                      data-radio-scope
                    >
                      {kids.map((c, i) => (
                        <button
                          key={c.id}
                          type="button"
                          role="radio"
                          aria-checked={chip === c.id}
                          tabIndex={tabStop(
                            chip === c.id,
                            i === 0,
                            kids.some((x) => x.id === chip),
                          )}
                          className="chip chip-child"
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
              </div>
            );
          })}
        </div>

        <p className="char-count tabular" role="status" aria-live="polite">
          {t("count", { n: shown.length })}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="char-empty">{t("empty", { query })}</p>
      ) : (
        <ul className="char-grid" role="list">
          {shown.map((c, i) => (
            <li key={c.id}>
              <Link
                className="char-tile"
                href={`/${locale}/characters/${c.id}`}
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
                    {query.trim() === "" ? i + 1 : c.power}
                  </span>
                )}
                {c.performerOf && c.baseImage ? (
                  <SplitAvatar
                    characterSrc={c.baseImage}
                    actorSrc={c.image}
                    name={c.name}
                  />
                ) : (
                  <Avatar src={c.image} name={c.name} />
                )}
                <span className="char-tile-body">
                  <span className="char-tile-name">{c.name}</span>
                  <span className="char-tile-meta tabular">
                    {c.appearances}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
