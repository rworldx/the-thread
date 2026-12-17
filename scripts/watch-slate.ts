/**
 * WHAT MARVEL CHANGED THAT NEEDS A PERSON — scripts/watch-slate.ts
 *
 *   npm run watch:slate             prints the report
 *   npm run watch:slate -- --out=f  also writes it to f (Markdown)
 *
 * The nightly sync already carries what TMDB can say safely on its own: new
 * dates (delays included), posters, runtimes, and new cast for characters the
 * site already knows. Four things it cannot carry, because each needs a human
 * to write an Arabic title, a spoiler-safe line, or a judgement:
 *
 *   1. A NEW PROJECT from Marvel Studios, Marvel Television or Marvel
 *      Animation that is not on the site.
 *   2. A NEW SEASON TMDB lists for a show the site has, beyond its last one.
 *   3. A CANCELLED project still on the site as upcoming.
 *   4. A NEW ROLE: a billed credit on an upcoming title that matches no
 *      character on the site.
 *
 * So this reports them rather than acting on them. The workflow files the
 * report as one GitHub issue and keeps it current; nothing here edits the
 * corpus. A rumour TMDB keeps a page for must not become a page here.
 *
 * TMDB only, read-only, same token as the sync. Exit code 0 whatever it finds:
 * finding something is the point, not a failure.
 */

import { writeFile } from "node:fs/promises";
import { titles } from "../content/build";
import { allCharacters } from "../lib/characters";
import tmdbRaw from "../content/tmdb.generated.json";

const TOKEN = process.env.TMDB_READ_TOKEN;
const API = "https://api.themoviedb.org/3";
if (!TOKEN) {
  console.error("TMDB_READ_TOKEN is not set (see scripts/sync-tmdb.ts).");
  process.exit(1);
}

/** Marvel's own production companies on TMDB. Sony's and Fox's films are
 *  not on this list: they reach the site by hand, as they always have. */
const COMPANIES = [
  { id: 420, name: "Marvel Studios" },
  { id: 38679, name: "Marvel Television" },
  { id: 13252, name: "Marvel Animation" },
];

/**
 * TMDB records a person has looked at and decided are not titles for this
 * site: documentaries, Assembled episodes, LEGO specials, shorts with no
 * edges (see "NOT INCLUDED" in content/titles.ts). Keyed "movie:123" or
 * "tv:123", with the reason, so the report does not raise them every night.
 */
const IGNORED: Record<string, string> = {};

type Tmdb = Record<
  string,
  {
    tmdbId: number | null;
    tmdbType: "movie" | "tv" | null;
    cast?: { actor: string; character: string }[];
  }
>;
const tmdb = tmdbRaw as unknown as Tmdb;

async function get<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  const url = new URL(API + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } });
    if (res.status === 404) return null;
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`TMDB ${res.status} for ${path}`);
    return (await res.json()) as T;
  }
  throw new Error(`TMDB kept rate-limiting ${path}`);
}

const today = new Date().toISOString().slice(0, 10);
const known = new Set(
  Object.values(tmdb)
    .filter((t) => t.tmdbId !== null)
    .map((t) => `${t.tmdbType}:${t.tmdbId}`),
);

type Line = string;
const report: { heading: string; why: string; lines: Line[] }[] = [];

// --- 1. New projects --------------------------------------------------------

async function newProjects(): Promise<Line[]> {
  const out: Line[] = [];
  const seen = new Set<string>();
  for (const co of COMPANIES) {
    for (const kind of ["movie", "tv"] as const) {
      const dateKey = kind === "movie" ? "primary_release_date.gte" : "first_air_date.gte";
      for (let page = 1; page <= 5; page++) {
        const r = await get<{
          results: { id: number; title?: string; name?: string; release_date?: string; first_air_date?: string }[];
          total_pages: number;
        }>(`/discover/${kind}`, {
          with_companies: String(co.id),
          [dateKey]: today,
          sort_by: "popularity.desc",
          page: String(page),
        });
        if (!r) break;
        for (const x of r.results) {
          const key = `${kind}:${x.id}`;
          if (known.has(key) || seen.has(key) || key in IGNORED) continue;
          seen.add(key);
          const name = x.title ?? x.name ?? "?";
          const date = x.release_date || x.first_air_date || "no date";
          out.push(
            `**${name}** (${kind === "movie" ? "film" : "series"}, ${date}, ${co.name}): https://www.themoviedb.org/${kind}/${x.id}`,
          );
        }
        if (page >= r.total_pages) break;
      }
    }
  }
  /* Undated projects do not pass a date filter at all, and an announced
     film with no day is exactly what this is for. Upcoming TMDB statuses
     catch those. */
  for (const co of COMPANIES) {
    const r = await get<{ results: { id: number; title: string; release_date?: string }[] }>(
      "/discover/movie",
      { with_companies: String(co.id), with_release_type: "1|2|3", sort_by: "primary_release_date.desc" },
    );
    for (const x of r?.results ?? []) {
      const key = `movie:${x.id}`;
      if (x.release_date || known.has(key) || seen.has(key) || key in IGNORED) continue;
      seen.add(key);
      out.push(`**${x.title}** (film, no date, ${co.name}): https://www.themoviedb.org/movie/${x.id}`);
    }
  }
  return out;
}

// --- 2 and 3. Seasons and cancellations --------------------------------------

async function showsAndStatus(): Promise<{ seasons: Line[]; cancelled: Line[] }> {
  const seasons: Line[] = [];
  const cancelled: Line[] = [];

  /** Highest season the site has, per TMDB show. */
  const maxSeason = new Map<number, { season: number; show: string }>();
  for (const t of titles) {
    const rec = tmdb[t.id];
    if (!rec?.tmdbId || rec.tmdbType !== "tv") continue;
    const top = Math.max(0, ...t.seasons);
    const cur = maxSeason.get(rec.tmdbId);
    if (!cur || top > cur.season)
      maxSeason.set(rec.tmdbId, { season: top, show: t.titleEn.replace(/[:,] Season \d+$/, "") });
  }

  for (const [id, { season, show }] of maxSeason) {
    const r = await get<{
      status: string;
      seasons: { season_number: number; air_date: string | null; name: string }[];
    }>(`/tv/${id}`);
    if (!r) {
      cancelled.push(`**${show}**: TMDB record tv:${id} is gone. Check before trusting anything else.`);
      continue;
    }
    for (const s of r.seasons) {
      /* Only seasons still to come. The site lists some old shows by their
         first season on purpose, and a 1979 season is not news. */
      const ahead = s.air_date === null || s.air_date >= today;
      if (s.season_number > season && s.season_number > 0 && ahead)
        seasons.push(
          `**${show}**, ${s.name} (${s.air_date ?? "no date"}): https://www.themoviedb.org/tv/${id}/season/${s.season_number}`,
        );
    }
    if (r.status === "Canceled") {
      const upcoming = titles.filter(
        (t) => tmdb[t.id]?.tmdbId === id && t.releaseDate.slice(0, 10) > today,
      );
      for (const t of upcoming)
        cancelled.push(`**${t.titleEn}** (${t.id}): TMDB marks the show Canceled.`);
    }
  }

  for (const t of titles) {
    const rec = tmdb[t.id];
    if (!rec?.tmdbId || rec.tmdbType !== "movie") continue;
    if (t.releaseDate.slice(0, 10) <= today && t.releaseDate.length === 10) continue;
    const r = await get<{ status: string }>(`/movie/${rec.tmdbId}`);
    if (!r) cancelled.push(`**${t.titleEn}** (${t.id}): TMDB record movie:${rec.tmdbId} is gone.`);
    else if (r.status === "Canceled")
      cancelled.push(`**${t.titleEn}** (${t.id}): TMDB marks it Canceled.`);
  }
  return { seasons, cancelled };
}

// --- 4. New roles on upcoming titles -----------------------------------------

/** Credits that are not a character anyone would look up. */
const NOT_A_ROLE =
  /^(self|himself|herself|themselves|narrator|additional voices?|additional voice talent|various|uncredited|\(?voice\)?|)$/i;

function newRoles(): Line[] {
  const out: Line[] = [];
  for (const t of titles) {
    if (t.releaseDate.slice(0, 10) <= today && t.releaseDate.length === 10) continue;
    const cast = tmdb[t.id]?.cast ?? [];
    const placed = new Set(
      allCharacters.flatMap((c) =>
        c.portrayals.filter((p) => p.titleId === t.id).map((p) => p.actor),
      ),
    );
    /* The top of the billing: the roles a reader would look up. Archive
       footage is somebody already seen, not a new role. */
    const missing = cast
      .slice(0, 12)
      .filter((c) => !/archive footage/i.test(c.character))
      .filter((c) => !placed.has(c.actor))
      .map((c) => ({ ...c, role: c.character.replace(/\s*\((voice|uncredited)\)/gi, "").trim() }))
      .filter((c) => !NOT_A_ROLE.test(c.role));
    if (missing.length)
      out.push(
        `**${t.titleEn}** (${t.id}): ` +
          missing.map((c) => `${c.role} (${c.actor})`).join(", "),
      );
  }
  return out;
}

// --- Report ---------------------------------------------------------------

async function main() {
  const [projects, { seasons, cancelled }] = await Promise.all([newProjects(), showsAndStatus()]);
  const roles = newRoles();

  report.push(
    {
      heading: "New projects",
      why: "Marvel's own companies list these on TMDB and the site has none of them. Add the real ones to content/titles.ts with an Arabic title and a line in content/copy.ts; add anything that is not a title for this site to IGNORED in scripts/watch-slate.ts.",
      lines: projects,
    },
    {
      heading: "New seasons",
      why: "TMDB lists a season past the last one the site has.",
      lines: seasons,
    },
    {
      heading: "Cancelled or gone",
      why: "Still on the site as upcoming. Remove the title (and anything that requires it), or confirm TMDB is wrong.",
      lines: cancelled,
    },
    {
      heading: "New roles on upcoming titles",
      why: "Billed credits that match no character on the site. Add a character, or an alias to an existing one, in content/characters.ts.",
      lines: roles,
    },
  );

  const found = report.filter((s) => s.lines.length);
  const md = found.length
    ? `Checked ${today}. Nothing here changes the site; each item needs a person.\n\n` +
      found
        .map((s) => `## ${s.heading} (${s.lines.length})\n\n${s.why}\n\n${s.lines.map((l) => `- ${l}`).join("\n")}`)
        .join("\n\n") +
      "\n"
    : "";

  console.log(md || `Nothing new on ${today}.`);
  const outArg = process.argv.find((a) => a.startsWith("--out="));
  if (outArg) await writeFile(outArg.slice(6), md);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
