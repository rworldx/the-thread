import { describe, expect, it } from "vitest";
import { allCharacters, shownCharacters } from "@/lib/characters";
import { CHIPS, GROUPS } from "@/lib/character-filters";
import { VERSIONS } from "@/content/character-versions";
import type { MutantClass } from "@/content/character-schema";

/**
 * C26 EVERY CHILD CHIP LIVES INSIDE ITS PARENT.
 *
 * This guard exists because the same bug shipped three times in one session.
 * Heralds and Elders each had a chip UNDER Cosmic entities while not matching
 * Cosmic entities itself, so pressing the parent hid the very people the
 * children listed. Then nine characters carried a magic school and did not
 * match Magicians — Frigga among them, who taught Loki everything he knows.
 *
 * A parent that does not contain its own children is not a hierarchy, it is
 * two unrelated filters wearing one. Rather than re-check by eye, this
 * asserts the property: for every child rule, everyone it matches must also
 * be matched by the parent's rule.
 */
type C = (typeof shownCharacters)[number] & {
  magicSchools?: string[];
  symbioteClass?: string | null;
};
const aff = (n: string) => (c: C) => c.affiliation.includes(n);
const is = (...n: string[]) => (c: C) => c.species !== null && n.includes(c.species);

const PARENTS: Record<string, (c: C) => boolean> = {
  defenders: (c) => aff("Defenders")(c) || aff("Defenders (Netflix)")(c),
  "x-force": (c) => aff("X-Force")(c) || aff("X-Force (Deadpool 2)")(c),
  illuminati: (c) => aff("Illuminati")(c) || aff("Illuminati (Earth-838)")(c),
  enhanced: (c) =>
    is("Enhanced human", "Human mutate", "Mutate")(c) || aff("Super-soldiers")(c),
  mutant: (c) => is("Mutant", "Mutant hybrid")(c) || Boolean(c.mutantClass),
  symbiote: (c) =>
    is("Symbiote", "Symbiote god", "Symbiote host")(c) || Boolean(c.symbioteClass),
  magician: (c) =>
    (c.magicSchools?.length ?? 0) > 0 ||
    aff("Magic")(c) ||
    aff("Masters of the Mystic Arts")(c) ||
    is("Witch", "Demon", "Human avatar")(c),
  cosmic: (c) =>
    is("Abstract entity", "Abstract Entity", "Cosmic entity", "Cosmic Being", "Watcher")(c) ||
    aff("Cosmic entities")(c) ||
    aff("Celestials")(c) ||
    aff("Heralds of Galactus")(c) ||
    aff("Elders of the Universe")(c),
};

const CHILDREN: { id: string; parent: string; match: (c: C) => boolean }[] = [
  { id: "defenders-netflix", parent: "defenders", match: aff("Defenders (Netflix)") },
  { id: "x-force-film", parent: "x-force", match: aff("X-Force (Deadpool 2)") },
  { id: "illuminati-film", parent: "illuminati", match: aff("Illuminati (Earth-838)") },
  { id: "super-soldier", parent: "enhanced", match: aff("Super-soldiers") },
  ...(["omega", "alpha", "beta", "gamma", "delta", "epsilon"] as MutantClass[]).map((k) => ({
    id: `mutant-${k}`,
    parent: "mutant",
    match: (c: C) => c.mutantClass === k,
  })),
  ...["lineage", "spawn", "anomaly", "ancient", "gestalt"].map((k) => ({
    id: `symbiote-${k}`,
    parent: "symbiote",
    match: (c: C) => c.symbioteClass === k,
  })),
  ...[
    "eldritch", "asgardian", "chaos", "dark-dimension", "infernal", "witchcraft",
    "necromancy", "blood", "voodoo", "elder", "green",
  ].map((k) => ({
    id: `magic-${k}`,
    parent: "magician",
    match: (c: C) => (c.magicSchools ?? []).includes(k),
  })),
  /* The umbrella. Every fan calls all of these dark magic, so the question
     has to remain askable even though the corpus separates the practices. */
  {
    id: "magic-dark",
    parent: "magician",
    match: (c: C) =>
      (c.magicSchools ?? []).some((k) =>
        ["dark-dimension", "infernal", "darkhold", "dark", "necromancy", "blood"].includes(k),
      ),
  },
  { id: "abstract", parent: "cosmic", match: is("Abstract entity", "Abstract Entity") },
  { id: "celestial", parent: "cosmic", match: (c) => is("Celestial")(c) || aff("Celestials")(c) },
  { id: "elder-universe", parent: "cosmic", match: aff("Elders of the Universe") },
  { id: "herald", parent: "cosmic", match: aff("Heralds of Galactus") },
];

/* The lineups are read from the page's own rules: twenty-seven of them, and a copy here
   would be a second list to keep in step. */
const isTeam = (id: string) =>
  GROUPS.at(-1)!.chips.some((c) => c.id === id);
const LINEUPS = GROUPS.flatMap((g) => g.chips).filter(
  (c) => c.parent && (isTeam(c.id) || c.parent === "alien" || c.parent === "monster"),
);

describe("a team holds every one of its lineups", () => {
  const cards = [
    ...allCharacters.map((c) => ({ ...c, spiderVerse: false })),
    ...Object.values(VERSIONS).flatMap((l) =>
      l.flatMap((v) => ("existing" in v ? [] : [{ ...v, spiderVerse: false }])),
    ),
  ] as never[];
  for (const child of LINEUPS)
    it(`${child.id} is contained by ${child.parent}, and is not empty`, () => {
      const parent = CHIPS.find((c) => c.id === child.parent)!;
      const inside = cards.filter(child.match);
      expect(inside.length).toBeGreaterThan(3);
      expect(inside.filter((c) => !parent.match(c))).toEqual([]);
    });
});

describe("C26 the chip hierarchy", () => {
  const all = shownCharacters as unknown as C[];

  for (const child of CHILDREN) {
    it(`${child.id} is contained by ${child.parent}`, () => {
      const parent = PARENTS[child.parent]!;
      const escaped = all.filter((c) => child.match(c) && !parent(c)).map((c) => c.id);
      expect(escaped, `${child.id} members outside ${child.parent}`).toEqual([]);
    });
  }

  /**
   * A child that matches nobody is normally a chip a reader can press for
   * nothing. Delta and epsilon are the documented exceptions: they are real
   * classifications and the corpus holds no one who carries them, so they
   * render DISABLED rather than being hidden — the six-level system should
   * read as six. Any OTHER empty chip is still a fault.
   */
  it("no child chip is empty except the two levels nobody carries", () => {
    const empty = CHILDREN.filter((ch) => !all.some((c) => ch.match(c))).map((c) => c.id);
    expect(empty.sort()).toEqual(["mutant-delta", "mutant-epsilon"]);
  });
});

/**
 * C27 BUTTONS GO BEST KNOWN FIRST. A new team was once added where it was easy
 * to type, second in its row and ahead of the Black Order. Adding a chip now
 * means deciding where it stands.
 */
describe("C27 the buttons stand in most known order", () => {
  const ids = CHIPS.map((c) => c.id);
  it.each([
    ["kinds", "mutant human enhanced symbiote asgardian god magician hulks alien wakandan ai monster animal cosmic eternal inhuman talokanil"],
    ["cosmic entities", "celestial herald elder-universe abstract"],
    ["families", "team-avengers team-spider team-mutants team-space"],
    ["Avengers and allies", "avengers fantastic-four agents defenders thunderbolts illuminati young-avengers midnight-sons"],
    ["Spider-Verse", "sinister-six spider-society new-warriors spider-mans-team inheritors"],
    ["X-Men and mutants", "x-men x-force brotherhood weapon-x new-mutants hellfire x-factor marauders generation-x morlocks hellions acolytes"],
    ["space", "guardians black-order loki-variants ravagers revengers guardians-multiverse asgardians-galaxy"],
  ])("%s", (_, row) => {
    const want = row.split(" ");
    expect(ids.filter((id) => want.includes(id))).toEqual(want);
    /* Nothing new in a row without a place here. */
    const parents = new Set(want.map((id) => CHIPS.find((c) => c.id === id)!.parent));
    if (parents.size === 1 && !parents.has(undefined))
      expect(CHIPS.filter((c) => parents.has(c.parent)).map((c) => c.id)).toEqual(want);
  });
});
