import { describe, expect, it } from "vitest";
import { genresOf, titles } from "@/content/build";
import { GENRES, genresFor, readerGenres } from "@/lib/genres";
import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

describe("the genres on Projects", () => {
  it("knows every genre TMDB uses for a title here", () => {
    const met = new Set(titles.flatMap((t) => genresOf(t.id)));
    expect([...met].filter((g) => genresFor(g) === null)).toEqual([]);
  });

  it("a series' joined genre is both of its parts", () => {
    expect(readerGenres(["Animation", "Action & Adventure", "Sci-Fi & Fantasy"])).toEqual([
      "action",
      "adventure",
      "fantasy",
      "science-fiction",
    ]);
  });

  it("every genre finds something and has a name in both languages", () => {
    for (const g of GENRES) {
      expect(titles.some((t) => readerGenres(genresOf(t.id)).includes(g)), g).toBe(true);
      for (const m of [en, ar]) expect(m.projects.genre[g], g).toBeTruthy();
    }
  });
});
