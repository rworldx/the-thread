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
  if (t.type === "animation") return "animated";
  if (t.universe === "sony") return "spider-verse";
  if (t.universe === "fox") {
    return t.id.startsWith("fantastic-four") ? "fantastic-four" : "x-men";
  }
  return t.universe;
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
