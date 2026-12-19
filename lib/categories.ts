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
  if (t.universe === "sony") return "spider-verse";
  if (t.universe === "fox") {
    return t.id.startsWith("fantastic-four") ? "fantastic-four" : "x-men";
  }
  return t.universe;
}

/**
 * A SPIDER-MAN TITLE, wherever it was made. Spider-Verse is the one category a
 * reader means as "everything Spider-Man": Sony's own line, but also the MCU
 * trilogy, the animated films and series, and the 1970s live action. Spider-
 * Woman is her own character and stays out. Matched on the id, which names the
 * character for every one of them.
 */
const SPIDER_MAN = /spider-man|spidey|spider-verse|spider-noir/;

/**
 * Every category a title answers to: its own first, then Spider-Verse for a
 * Spider-Man title filed elsewhere. Homecoming is still MCU, Into the
 * Spider-Verse still Animated; both also turn up under Spider-Verse.
 */
export function categoriesOf(t: { id: string; universe: string; type: string }): string[] {
  const own = categoryOf(t);
  return own !== "spider-verse" && SPIDER_MAN.test(t.id) ? [own, "spider-verse"] : [own];
}

/** The order the categories are offered in, wherever they are offered. */
export const CATEGORY_ORDER = [
  "mcu",
  "spider-verse",
  "x-men",
  "fantastic-four",
  "defenders",
  "marvel-tv",
  "legacy",
  "animated",
] as const;
