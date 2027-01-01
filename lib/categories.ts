/**
 * THE READER-FACING GROUPING of a title, derived rather than authored.
 *
 * Category is not universe. A universe is who held the rights; a category is
 * how someone thinks about what they are about to watch. The Spider-Verse is
 * three eras under one studio, Fox held the X-Men and the Fantastic Four as
 * two separate things, and "animated" cuts across every one of them.
 *
 * Shared by the projects page and the tier list, so the two filters can
 * never disagree about where a title belongs.
 */
export function categoryOf(t: { id: string; universe: string; type: string }): string {
  /* Animated by type or by universe: the classic cartoon series are filed
     under an "animation" universe with type "series", and without this they
     landed in a category no filter offers. */
  if (t.type === "animation" || t.universe === "animation") return "animated";
  return homeOf(t);
}

/** The category of the universe it is in, whatever it is drawn with. */
function homeOf(t: { id: string; universe: string }): string {
  if (t.universe === "animation") return "animated";
  if (t.universe === "sony") return "spider-verse";
  if (t.universe === "fox") {
    return t.id.startsWith("fantastic-four") ? "fantastic-four" : "x-men";
  }
  return t.universe;
}

/**
 * WHOSE STORY A TITLE IS, wherever it was made. A reader who picks Fantastic
 * Four means First Steps as much as the Fox films, and one who picks
 * Spider-Verse means everything Spider-Man. Matched on the id, which names the
 * characters for every one of them.
 *
 * Spider-Woman, the preschool shorts Spidey leads and the two crossovers he is in
 * are Spider-Verse because Disney+ files them there. Who stays out: Mutant X is not the X-Men,
 * and Doomsday, where both teams appear, is an Avengers film. The old Daredevil
 * and Punisher films are other versions, not the Netflix story; Echo, Born Again
 * and One Last Kill carry that one on.
 */
const FAMILY: [category: string, id: RegExp][] = [
  [
    "spider-verse",
    /spider-man|spidey|spider-verse|spider-noir|spider-woman|super-hero-adventures-2017|mission-marvel|marvels-ultimate-comics/,
  ],
  ["x-men", /x-men|deadpool|generation-x|marvel-anime-wolverine/],
  ["fantastic-four", /fantastic-four/],
  ["defenders", /^(echo-|daredevil-born-again|the-punisher-one-last-kill)/],
  /* The studio, until it closed in 2019: it made the Netflix shows, and Legion
     and The Gifted with Fox. The shows that carry its name again since 2024
     are made by Marvel Studios. */
  [
    "marvel-tv",
    /^(legion|the-gifted|(daredevil|jessica-jones|luke-cage|iron-fist|the-defenders|the-punisher)-s[0-9])$/,
  ],
];

/**
 * Every category a title answers to: its own first, then its universe's, then
 * the family's it belongs to. What If...? is Animated and MCU: under Animated
 * alone, the MCU button was nine titles short.
 */
export function categoriesOf(t: { id: string; universe: string; type: string }): string[] {
  const family = FAMILY.filter(([, id]) => id.test(t.id)).map(([c]) => c);
  return [...new Set([categoryOf(t), homeOf(t), ...family])];
}

/** The order the categories are offered in, wherever they are offered: best known first. */
export const CATEGORY_ORDER = [
  "mcu",
  "spider-verse",
  "x-men",
  "fantastic-four",
  "animated",
  "defenders",
  "marvel-tv",
  "legacy",
] as const;
