/**
 * THE GENRES A READER PICKS FROM, out of the ones TMDB hands over.
 *
 * TMDB files films and series under two different lists, so the menu offered
 * "Action" beside "Action & Adventure" and "Science Fiction" beside "Sci-Fi &
 * Fantasy", and each found only half of what it named. A joined name is both of
 * its parts here. Animation is a category with a button of its own, and "TV
 * Movie" says how a thing was shown, so neither is offered.
 */
export const GENRES = [
  "action",
  "adventure",
  "comedy",
  "crime",
  "drama",
  "family",
  "fantasy",
  "horror",
  "mystery",
  "romance",
  "science-fiction",
  "thriller",
] as const;

export type Genre = (typeof GENRES)[number];

const FROM_TMDB: Record<string, Genre[]> = {
  Action: ["action"],
  "Action & Adventure": ["action", "adventure"],
  Adventure: ["adventure"],
  Animation: [],
  Comedy: ["comedy"],
  Crime: ["crime"],
  Drama: ["drama"],
  Family: ["family"],
  Fantasy: ["fantasy"],
  Horror: ["horror"],
  Kids: ["family"],
  Mystery: ["mystery"],
  Romance: ["romance"],
  "Sci-Fi & Fantasy": ["science-fiction", "fantasy"],
  "Science Fiction": ["science-fiction"],
  "TV Movie": [],
  Thriller: ["thriller"],
};

/** Null for a name this list has not met, which tests/genres.test.ts reports. */
export const genresFor = (tmdb: string): Genre[] | null => FROM_TMDB[tmdb] ?? null;

export function readerGenres(tmdb: readonly string[]): Genre[] {
  const has = new Set(tmdb.flatMap((g) => genresFor(g) ?? []));
  return GENRES.filter((g) => has.has(g));
}
