import type { MutantClass } from "@/content/character-schema";

/**
 * THE CHARACTER FILTERS, shared by the characters page and the tier list.
 *
 * They lived inside the characters page's grid until the tier list needed the
 * same chips. One definition means a chip can never mean two different things
 * on two pages. Only the fields the rules read are required here.
 */
export interface FilterableCharacter {
  category: string;
  affiliation: string[];
  species: string | null;
  mutantClass: MutantClass | null;
  symbioteClass: string | null;
  magicSchools: string[];
  spiderVerse: boolean;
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
export type Rule = (c: FilterableCharacter) => boolean;
const aff =
  (name: string): Rule =>
  (c) =>
    c.affiliation.includes(name);
const is =
  (...names: string[]): Rule =>
  (c) =>
    c.species !== null && names.includes(c.species);

const any =
  (...rules: Rule[]): Rule =>
  (c) =>
    rules.some((r) => r(c));

const kree = any(is("Kree"), aff("Kree"));
const skrull = any(is("Skrull"), aff("Skrull"));
const shiar = any(is("Shi'ar", "Strontian"), aff("Shi'ar"));
const alien = any(
  kree,
  skrull,
  shiar,
  is(
    "Alien",
    "Alien dragon",
    "Birjian",
    "Centaurian",
    "Empath",
    "Engineered being",
    "Flerken",
    "Flora colossus",
    "Human-Kree hybrid",
    "Insectivorid",
    "Korbinite",
    "Kree-Skrull hybrid",
    "Kronan",
    "Kylosian",
    "Lem",
    "R'Vaalian",
    "Luphomoid",
    "Mephitisoid",
    "Mojoworlder",
    "Pluvian",
    "Technarch",
    // Pip: a Laxidazian prince, whatever he was turned into.
    "Troll",
    "Uplifted raccoon",
    "Xandarian",
    "Zehoberei",
    "Zenn-Lavian",
  ),
);
const vampire = any(is("Vampire", "Dhampir"), aff("Kind: Vampire"));
const demon = is("Demon", "Fire demon");
const monster = any(
  vampire,
  demon,
  aff("Kind: Zombie"),
  is("Werewolf", "Cursed being", "Plant elemental", "Kumiho"),
);
const animal = any(
  aff("Kind: Animal"),
  is(
    "Alien dragon",
    "Alligator",
    "Frog",
    "Land shark",
    "Sabretooth tiger",
    "Tyrannosaurus",
    "Uplifted animal",
    "Uplifted raccoon",
  ),
);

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
type Chip = { id: string; match: Rule; parent?: string };
/** `also` is who a family of teams lists beyond the members of its teams. */
const ROWS: { group: string; chips: Chip[]; also?: Rule }[] = [
  {
    group: "role",
    chips: [
      { id: "all", match: () => true },
      { id: "hero", match: (c) => c.category === "hero" },
      { id: "villain", match: (c) => c.category === "villain" },
      { id: "antihero", match: (c) => c.category === "antihero" },
      { id: "antivillain", match: (c) => c.category === "antivillain" },
      /* Every role a record can carry has a chip; Supporting was the one
         missing, so the aunts, reporters and lab partners had no door. */
      { id: "supporting", match: (c) => c.category === "supporting" },
    ],
  },
  {
    group: "kind",
    /**
     * ORDERED FROM WHAT PEOPLE LOOK FOR TO WHAT THEY STUMBLE ON, on the same
     * test the team band now uses: how many people have heard of it, judged
     * by what has been on a screen.
     *
     * Mutants, humans and the enhanced lead because those are the three
     * questions a reader actually arrives with. SYMBIOTES COME FOURTH, ahead
     * of every non-human people, because Venom has carried three films of his
     * own and nobody needs the word explained. Then Asgardians and gods, then
     * sorcerers, then the Hulks -- each of them a person somebody can name.
     *
     * Then aliens, and the Wakandans ahead of the AIs, monsters and animals,
     * because Black Panther made them a nation people can name.
     *
     * Cosmic entities follow, for Galactus and the Celestials, with the
     * Celestials and the Heralds (the Silver Surfer) before the Elders and the
     * Abstracts. Celestials are NOT top-level: they are a kind of cosmic
     * entity, which is what the corpus already believed. Eternals, Inhumans and
     * Talokanil close the band.
     *
     * The mutant classes are the exception: they are a scale, Omega down.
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
      /* EVERYONE WHO WAS GIVEN THEIR POWERS: the spider bites, the cosmic rays,
         the experiments. This was one chip called Super-soldiers, on species
         "Enhanced human", which put Scarlet Witch and Kilgrave among the
         super-soldiers and left Spider-Man and the Fantastic Four with no kind
         at all. The serum is now its own level underneath. */
      {
        id: "enhanced",
        match: (c) =>
          is("Enhanced human", "Human mutate", "Mutate")(c) ||
          aff("Super-soldiers")(c),
      },
      /* THE SERUM, or a copy of it: Erskine's, the Soviets', the Flag
         Smashers', and the experiments that were trying to repeat it. */
      { id: "super-soldier", parent: "enhanced", match: aff("Super-soldiers") },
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
      { id: "god", match: (c) => aff("Gods")(c) || is("God", "Olympian")(c) },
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
      {
        id: "magic-witchcraft",
        parent: "magician",
        match: (c) => c.magicSchools.includes("witchcraft"),
      },
      /**
       * DARK IS AN UMBRELLA, AND IT HAS TO BE.
       *
       * The corpus splits it four ways because Dormammu's Dark Dimension,
       * Mephisto's hell, Chthon's Darkhold and Selene's life-draining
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
              "darkhold",
              "dark",
              "necromancy",
              "blood",
            ].includes(k),
          ),
      },
      {
        id: "magic-infernal",
        parent: "magician",
        match: (c) => c.magicSchools.includes("infernal"),
      },
      {
        id: "magic-dark-dimension",
        parent: "magician",
        match: (c) => c.magicSchools.includes("dark-dimension"),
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
        id: "magic-green",
        parent: "magician",
        match: (c) => c.magicSchools.includes("green"),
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
      { id: "hulks", match: aff("Hulks") },
      /* ALIENS, by name of species and not by "from space": Asgardians,
         Eternals and the cosmic beings have chips of their own, and a reader
         after Gamora does not want Galactus. The Kree, the Skrulls and the
         Shi'ar were chips of their own; they are peoples of this one. */
      { id: "alien", match: alien },
      { id: "kree", parent: "alien", match: kree },
      { id: "skrull", parent: "alien", match: skrull },
      { id: "shiar", parent: "alien", match: shiar },
      /* Peoples, not teams. Wakandans sat in the team band, which said the
         nation is something you join rather than somewhere you are from —
         the same category error as filing Kree under teams. */
      { id: "wakandan", match: aff("Wakandans") },
      /* AI SITS HERE, after the aliens and the Wakandans, because Ultron and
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
      /* MONSTERS OF FOLKLORE: vampires, demons, werewolves, the walking dead.
         Not a villain with a monstrous body, or the Lizard and half the
         Sinister Six would be here. The label catches a monster whose species
         field says what he was first, as Morbius's does. */
      { id: "monster", match: monster },
      { id: "monster-vampire", parent: "monster", match: vampire },
      { id: "monster-demon", parent: "monster", match: demon },
      { id: "animal", match: animal },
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
        id: "celestial",
        parent: "cosmic",
        match: (c) => is("Celestial")(c) || aff("Celestials")(c),
      },
      { id: "herald", parent: "cosmic", match: aff("Heralds of Galactus") },
      {
        id: "elder-universe",
        parent: "cosmic",
        match: aff("Elders of the Universe"),
      },
      {
        id: "abstract",
        parent: "cosmic",
        match: is("Abstract entity", "Abstract Entity"),
      },
      { id: "eternal", match: is("Eternal") },
      { id: "inhuman", match: (c) => is("Inhuman")(c) || aff("Inhumans")(c) },
      {
        id: "talokanil",
        match: (c) => is("Talokanil")(c) || aff("Talokanil")(c),
      },
    ],
  },
  {
    group: "team-avengers",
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
     * A team's lineups follow it, best known first too.
     *
     * FOUR FAMILIES, one press deep. Thirty-six teams in one row was a list to
     * search, and four rows of them was half a screen of buttons that never
     * said they were teams. The Team row now holds the four families; each
     * opens its teams, and a team opens its lineups.
     */
    chips: [
      /* "Avengers (MCU)" is the screen team, a lineup of this one; plain
         "Avengers" is everyone who has served on any Avengers roster, films
         or comics. A card names one of the two: the MCU label when the films
         have them on the team, so nobody from the comics alone (Starbrand,
         who caused this) can pass for one of the film's. The Guardians and the
         New Avengers (on the Thunderbolts chip) stay with their own teams. Checked against the
         Marvel Database's and Wikipedia's member lists. Every official
         roster counts, the New, Secret, Savage and War Avengers included;
         honorary members, impostors (Loki) and Academy trainees do not. */
      {
        id: "avengers",
        match: (c) => aff("Avengers")(c) || aff("Avengers (MCU)")(c),
      },
      /* LINEUPS OF A TEAM. The biggest teams unfold the way the Illuminati
         do: the founders, the films, or the branches that shared the name.
         Each reads its own label, and every member also carries the team's,
         so the parent always holds its children. */
      { id: "avengers-mcu", parent: "avengers", match: aff("Avengers (MCU)") },
      /* The six who stood in a circle in 2012. A fixed, closed set — it is
         the only team on this page that can never gain a member, which is
         exactly why people ask for it by name. */
      { id: "original-six", parent: "avengers", match: aff("Original Six") },
      { id: "team-iron-man", parent: "avengers", match: aff("Team Iron Man") },
      { id: "team-cap", parent: "avengers", match: aff("Team Captain America") },
      { id: "avengers-founders", parent: "avengers", match: aff("Avengers: Founders") },
      { id: "avengers-new", parent: "avengers", match: aff("New Avengers") },
      { id: "avengers-west-coast", parent: "avengers", match: aff("West Coast Avengers") },
      { id: "avengers-secret", parent: "avengers", match: aff("Secret Avengers") },
      { id: "avengers-unity", parent: "avengers", match: aff("Avengers Unity Division") },
      { id: "avengers-savage", parent: "avengers", match: aff("Savage Avengers") },
      { id: "fantastic-four", match: aff("Fantastic Four") },
      { id: "fantastic-four-founders", parent: "fantastic-four", match: aff("Fantastic Four: Founders") },
      { id: "fantastic-four-family", parent: "fantastic-four", match: aff("Fantastic Four: Family") },
      { id: "agents", match: aff("S.H.I.E.L.D.") },
      /* THREE TEAMS HAVE A SCREEN LINEUP AND A COMICS ONE that share little
         but the name. The team's own chip is everyone; the child is the one
         a series or film showed. A card names one of the two, as with the
         Avengers: the screen label when the screen has them on the team. */
      {
        id: "defenders",
        match: (c) => aff("Defenders")(c) || aff("Defenders (Netflix)")(c),
      },
      {
        id: "defenders-netflix",
        parent: "defenders",
        match: aff("Defenders (Netflix)"),
      },
      { id: "thunderbolts", match: aff("Thunderbolts") },
      /* THE OTHER multiverse team, and the two are easily confused: one
         was assembled to save every universe and the other decided which
         universes were allowed to know things. Captain Carter is on both, and
         she is the only name this page repeats across two teams from two
         different Earths. */
      {
        id: "illuminati",
        match: (c) => aff("Illuminati")(c) || aff("Illuminati (Earth-838)")(c),
      },
      {
        id: "illuminati-film",
        parent: "illuminati",
        match: aff("Illuminati (Earth-838)"),
      },
      { id: "young-avengers", match: aff("Young Avengers") },
      { id: "midnight-sons", match: aff("Midnight Sons") },
    ],
  },
  {
    group: "team-spider",
    /* Aunt May is on no team. This was a chip of its own beside the teams,
       and the family's "All" already said the same thing. */
    also: (c) => c.spiderVerse,
    chips: [
      { id: "sinister-six", match: aff("Sinister Six") },
      { id: "sinister-six-original", parent: "sinister-six", match: aff("Sinister Six: Original six") },
      { id: "spider-society", match: aff("Spider-Society") },
      { id: "spider-society-film", parent: "spider-society", match: aff("Spider-Society: Across the Spider-Verse") },
      /* Ultimate Spider-Man's team, named in seasons 3 and 4. NOT the comics roster of the same name:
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
      { id: "inheritors", match: aff("Inheritors") },
    ],
  },
  {
    group: "team-mutants",
    chips: [
      { id: "x-men", match: aff("X-Men") },
      { id: "x-men-films", parent: "x-men", match: aff("X-Men: Fox films") },
      { id: "x-men-original", parent: "x-men", match: aff("X-Men: Original five") },
      {
        id: "x-force",
        match: (c) => aff("X-Force")(c) || aff("X-Force (Deadpool 2)")(c),
      },
      {
        id: "x-force-film",
        parent: "x-force",
        match: aff("X-Force (Deadpool 2)"),
      },
      { id: "brotherhood", match: aff("Brotherhood") },
      { id: "brotherhood-films", parent: "brotherhood", match: aff("Brotherhood: Fox films") },
      { id: "weapon-x", match: aff("Weapon X") },
      { id: "new-mutants", match: aff("New Mutants") },
      { id: "new-mutants-film", parent: "new-mutants", match: aff("New Mutants: 2020 film") },
      { id: "new-mutants-founders", parent: "new-mutants", match: aff("New Mutants: Founders") },
      { id: "hellfire", match: aff("Hellfire Club") },
      { id: "x-factor", match: aff("X-Factor") },
      { id: "x-factor-investigations", parent: "x-factor", match: aff("X-Factor: Investigations") },
      { id: "x-factor-original", parent: "x-factor", match: aff("X-Factor: Original team") },
      { id: "x-factor-government", parent: "x-factor", match: aff("X-Factor: Government team") },
      { id: "marauders", match: aff("Marauders") },
      { id: "marauders-sinister", parent: "marauders", match: aff("Marauders: Sinister's") },
      { id: "marauders-pryde", parent: "marauders", match: aff("Marauders: Kate Pryde's") },
      { id: "generation-x", match: aff("Generation X") },
      { id: "morlocks", match: aff("Morlocks") },
      { id: "hellions", match: aff("Hellions") },
      { id: "hellions-frost", parent: "hellions", match: aff("Hellions: Emma Frost's students") },
      { id: "hellions-sinister", parent: "hellions", match: aff("Hellions: Sinister's") },
      { id: "hellions-squad", parent: "hellions", match: aff("Hellions: Xavier Institute") },
      { id: "hellions-bedlam", parent: "hellions", match: aff("Hellions: King Bedlam's") },
      { id: "acolytes", match: aff("Acolytes") },
    ],
  },
  {
    group: "team-space",
    chips: [
      { id: "guardians", match: aff("Guardians of the Galaxy") },
      { id: "guardians-films", parent: "guardians", match: aff("Guardians of the Galaxy: MCU") },
      { id: "guardians-original", parent: "guardians", match: aff("Guardians of the Galaxy: 31st century") },
      /* Thanos's five generals. The affiliation and its label already
         existed; only the chip was missing, so the team could be read off a
         card and not searched for. Five now that Supergiant is here — the
         comics roster. The films used four. Thanos and Hela led it, and Thanos's
         daughters served in it, so they are on the list too. */
      { id: "black-order", match: aff("Black Order") },
      { id: "black-order-generals", parent: "black-order", match: aff("Black Order: Generals") },
      { id: "loki-variants", match: aff("Loki variants") },
      /* THE RAVAGERS, who had no affiliation at all until now -- so searching
         the word returned nothing and four of them, Yondu included, belonged
         to no team on the page. Its roster overlaps the
         Guardians'. */
      { id: "ravagers", match: aff("Ravagers") },
      { id: "revengers", match: aff("Revengers") },
      /* THE OTHER GUARDIANS, and the reason this chip is worth having is that
         most of its members are filed under records a reader would never
         think to open: Party Thor is on Thor's page, Strange Supreme is on
         Strange's, Gamora of the Blade is on Gamora's. The team is the only
         thing that gathers them, and it is the one team on this page whose
         members are each from a different universe. */
      {
        id: "guardians-multiverse",
        match: aff("Guardians of the Multiverse"),
      },
      /* ANOTHER TEAM, whatever Thor calls his ship in Endgame: the comics' band
         of Asgard's misfits, led by Angela. Thor was never in it. */
      { id: "asgardians-galaxy", match: aff("Asgardians of the Galaxy") },
    ],
  },
];

const isFamilyRow = (r: { group: string }) => r.group.startsWith("team-");
const FAMILIES = ROWS.filter(isFamilyRow);
const NOT_TEAMS = ROWS.filter((r) => !isFamilyRow(r));

const familyChip = (f: (typeof ROWS)[number]): Chip => ({
  id: f.group,
  match: any(...f.chips.map((c) => c.match), ...(f.also ? [f.also] : [])),
});

/** The characters page: a family of teams is a chip like any other parent,
    and lists everyone on any team inside it. */
export const GROUPS: typeof ROWS = [
  ...NOT_TEAMS,
  {
    group: "team",
    chips: FAMILIES.flatMap((f): Chip[] => [
      familyChip(f),
      ...f.chips.map((c) => ({ ...c, parent: c.parent ?? f.group })),
    ]),
  },
];

/** The tier list: the same teams in one row and no families, because its row
    scrolls sideways over the pictures and has no room for a third level. A
    family that lists more than its teams keeps its chip, or those people
    would have no filter there. */
export const TIER_GROUPS: typeof ROWS = [
  ...NOT_TEAMS,
  {
    group: "team",
    chips: FAMILIES.flatMap((f) => [
      ...(f.also ? [familyChip(f)] : []),
      ...f.chips,
    ]),
  },
];

export const CHIPS = GROUPS.flatMap((g) => g.chips);

/** A family is a way in to its teams, and not a team itself. */
export const isTeamFamily = (id: string) => FAMILIES.some((f) => f.group === id);

const TEAM_CHIPS = new Set(GROUPS.at(-1)!.chips.map((c) => c.id));

/** Teams made of versions, so every version on them is listed. */
const VERSION_CHIPS = new Set(["loki-variants", "guardians-multiverse"]);

/**
 * WHEN A TEAM SHOWS A VERSION WITH "SHOW VERSIONS" OFF.
 *
 * A team lists whoever was on it. When that was not the character but one of
 * its versions, the version stands in: the Guardians of the Multiverse had
 * Party Thor, not Thor, and the Young Avengers had Iron Lad, not Kang. When
 * the character was on the team its own card is enough, and its versions wait
 * for the tick box. Teams only: a role or a kind would bring in dozens.
 */
export function teamShowsVersion(chip: string, baseMatches: boolean): boolean {
  return TEAM_CHIPS.has(chip) && (VERSION_CHIPS.has(chip) || !baseMatches);
}

/** Every chip id a character matches, "all" excluded. */
export function chipsOf(c: FilterableCharacter): string[] {
  return CHIPS.filter((x) => x.id !== "all" && x.match(c)).map((x) => x.id);
}
