"use client";

import { onRadioKeys, tabStop } from "./radio-keys";
import { useId, useMemo, useState } from "react";
import { useUrlState } from "@/lib/use-url-state";
import Link from "next/link";
import { imageSources } from "@/image-loader";
import { SafeImage } from "./safe-image";
import { SoonSlip } from "./soon-slip";
import { SwapIcon } from "./icons";
import { WatchedCheck, WatchedMark } from "./watched";
import { HideWatched } from "./hide-watched";
import { HandRail } from "./hand-rail";
import { IntentLink } from "./intent-link";
import { useTranslations } from "next-intl";
import { GENRES, type Genre } from "@/lib/genres";
import { normalise, squash } from "@/lib/search";
import { dismissOnEnter } from "./keyboard";

/**
 * EVERY PROJECT, and four ways to cut it down.
 *
 * 155 tiles is a catalogue, not an answer, so the filters are the page. All of
 * it runs in the browser over an index passed down from the server: 155 rows is
 * nothing to ship, and it means a filter is instant with no navigation.
 *
 * They are deliberately different questions. Category is "which corner of
 * this", kind is "how long have I got", genre is "what kind of night", decade is
 * "when". Studio was a fifth, and it was the category list a second time: the
 * same names, one of them (Fox) covering two of the buttons.
 */

export interface ProjectCard {
  id: string;
  titleEn: string;
  titleAr: string;
  year: string;
  /** Its own category first; a Spider-Man title also carries "spider-verse". */
  categories: string[];
  type: string;
  /** Whether TMDB lists episodes for it. See KINDS — this, not `type`, is
      what makes something a show. */
  episodic: boolean;
  genres: Genre[];
  score: number | null;
  poster: string | null;
  runtime: string | null;
  /** "3 seasons", for shows. Printed on the timeline only. */
  seasons: string | null;
  /** Set only while the title is not out: the slip's date, as precisely as it
      was announced. Computed on the server, with the daily revalidation. */
  soon: { label: string; when: string; dateTime: string; note: string | null } | null;
}

/**
 * CATEGORY IS NOT UNIVERSE.
 *
 * The universe is who owned the rights. The category is how someone thinks
 * about what they are about to watch, and those diverge: the Spider-Verse is
 * three eras under one studio, the X-Men and the Fantastic Four are one studio
 * and two entirely separate things, and "animated" cuts across all of them.
 */
/** Module-level, so the hook's mount effect runs once per mount. */
const PROJECT_DEFAULTS: {
  order: string; kind: string; cat: string;
  genre: string; decade: string; q: string; view: string;
} = { view: "posters", order: "oldest", kind: "all", cat: "all", genre: "all", decade: "all", q: "" };

/**
 * TWO WAYS TO LOOK AT THE SAME LIST. The timeline was its own page,
 * /universes/all, with the same titles and none of the filters. Here it obeys
 * every filter, and `?view=timeline` is what the old address redirects to.
 */
const VIEWS = ["posters", "timeline"] as const;

const CATEGORIES = [
  "all",
  "mcu",
  "spider-verse",
  "x-men",
  "fantastic-four",
  "defenders",
  "marvel-tv",
  "legacy",
  "animated",
] as const;

export function ProjectBrowser({
  index,
  locale,
}: {
  index: ProjectCard[];
  locale: string;
}) {
  const t = useTranslations("projects");
  const tu = useTranslations("universes");
  /**
   * FILM, SERIES OR SPECIAL — the first question most people actually have.
   *
   * "I have two hours" and "I want something to sit with for a week" are
   * different moods, and until now the grid answered neither: a 167-title page
   * mixed a six-season show, a one-shot and a feature with nothing to separate
   * them. `type` was already on every card and filtered by nothing.
   *
   * THREE BUCKETS, not the corpus's six. `season` is a child of a series and
   * would double-count it; `short` and `animation` are formats, and a reader
   * asking for "a film" means an animated one too. So the six collapse to the
   * three shapes a viewer recognises.
   */
  /* Every filter in the URL, so back restores the whole view. */
  const [st, set] = useUrlState(PROJECT_DEFAULTS);
  const newestFirst = st.order === "newest";
  const { kind, cat, genre, decade, q: query } = st;
  const view = st.view === "timeline" ? "timeline" : "posters";
  const setNewestFirst = (v: boolean) => set({ order: v ? "newest" : "oldest" });
  const setKind = (v: string) => set({ kind: v });
  const setCat = (v: string) => set({ cat: v });
  const setGenre = (v: string) => set({ genre: v });
  const setDecade = (v: string) => set({ decade: v });
  const setQuery = (v: string) => set({ q: v });

  /** Built from the data, so an option can never point at an empty set. */
  const genres = useMemo(
    () => GENRES.filter((g) => index.some((x) => x.genres.includes(g))),
    [index],
  );
  const decades = useMemo(
    () =>
      [...new Set(index.map((x) => `${x.year.slice(0, 3)}0`))].sort((a, b) =>
        b.localeCompare(a),
      ),
    [index],
  );

  const haystack = useMemo(
    () =>
      new Map(
        index.map((x) => {
          const both = `${x.titleEn} ${x.titleAr}`;
          /* Spaced AND squashed, so "modok" finds M.O.D.O.K. and
             "spiderman" finds Spider-Man. */
          return [x.id, `${normalise(both)} ${squash(x.titleEn)} ${squash(x.titleAr)}`];
        }),
      ),
    [index],
  );

  /**
   * FOUR BUCKETS, not the corpus's six, and `short` is its own.
   *
   * It was folded into "film" on the reasoning that a viewer asking for a film
   * means an animated one too — true for `animation`, wrong for `short`. The
   * six `short` entries are the MARVEL ONE-SHOTS: Item 47, All Hail the King,
   * the Agent Carter one, and the rest. They are five-to-fifteen minutes long
   * and a reader looking for them is looking for exactly that, not for a film.
   *
   * `season` still rides with `series`, because a season is a child of a show
   * rather than a different shape of thing.
   *
   * WHAT MAKES A SHOW IS EPISODES, NOT THE `type` STRING. `animation` is the
   * odd one in the corpus: it names a MEDIUM where the other five name a
   * SHAPE, so it holds animated films and animated shows together. Filtering
   * on it put 45 shows — What If...?, X-Men '97, Marvel Zombies, I Am Groot,
   * Spidey and His Amazing Friends — in "film" and left them out of "series"
   * entirely, which is the opposite of both answers.
   *
   * So the question asked here is the one a reader actually means: does it
   * have episodes. The authored type stays as a fallback for the handful of
   * shows TMDB lists no episodes for, so nothing typed as a show can fall out
   * of the shows bucket, and film is then simply what is left.
   */
  const isShow = (x: ProjectCard) =>
    x.episodic || x.type === "series" || x.type === "season";

  const KINDS: Record<string, (x: ProjectCard) => boolean> = {
    film: (x) => !isShow(x) && x.type !== "special" && x.type !== "short",
    series: isShow,
    special: (x) => x.type === "special",
    oneshot: (x) => x.type === "short",
  };

  const shown = useMemo(() => {
    const q = normalise(query);
    const kept = index.filter(
      (x) =>
        (kind === "all" || (KINDS[kind]?.(x) ?? true)) &&
        (cat === "all" || x.categories.includes(cat)) &&
        (genre === "all" || (x.genres as string[]).includes(genre)) &&
        (decade === "all" || x.year.startsWith(decade.slice(0, 3))) &&
        (q === "" || (haystack.get(x.id) ?? "").includes(q) ||
          (haystack.get(x.id) ?? "").includes(squash(query))),
    );
    /* `index` is already release order, so oldest-first is free and
       newest-first is one reverse — no date parsing, no re-sort. */
    return newestFirst ? [...kept].reverse() : kept;
  }, [index, kind, cat, genre, decade, query, haystack, newestFirst]);

  const reset = () => {
    setNewestFirst(false);
    setKind("all");
    setCat("all");
    setGenre("all");
    setDecade("all");
    setQuery("");
  };
  const [open, setOpen] = useState(false);
  const panel = useId();
  /* What the folded summary owes the reader on a phone: how many of the
     hidden controls are doing something, so a closed fold never hides why the
     list is short. Category and search stay outside the fold and speak for
     themselves. */
  const activeHidden =
    [kind, genre, decade].filter((v) => v !== "all").length;

  const filtered = shown.length !== index.length;
  const selects = [
    {
      name: "kind",
      value: kind,
      pick: setKind,
      options: [
        ["film", t("filter.kindFilm")],
        ["series", t("filter.kindSeries")],
        ["special", t("filter.kindSpecial")],
        ["oneshot", t("filter.kindOneShot")],
      ],
    },
    {
      name: "genre",
      value: genre,
      pick: setGenre,
      options: genres.map((g) => [g, t(`genre.${g}`)]),
    },
    {
      name: "decade",
      value: decade,
      pick: setDecade,
      options: decades.map((d) => [d, `${d}s`]),
    },
  ] as const;

  return (
    <>
      <div className="filters">
        <label className="filter-search">
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            name="q"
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

        {/**
         * ONE BUTTON FOR THE THREE LISTS, on every screen. Few people narrow
         * by decade, and three boxes standing open made the page look like a
         * form. With a list set the button takes the same outline as that list,
         * so a closed panel never hides why the page is short.
         */}
        <button
          type="button"
          className="filter-toggle"
          data-set={activeHidden > 0 || undefined}
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen(!open)}
        >
          {t("filter.more")}
          {activeHidden > 0 && <span className="sr-only"> ({activeHidden})</span>}
        </button>
        {/* Straight after its button, so Tab and a screen reader go from one to
            the other; a wide screen draws it on the line below. */}
        <div className="filter-selects" id={panel} data-open={open || undefined}>
          {/* The empty choice names the list ("Any genre"), so the box needs no
              label over it to say what it filters. */}
          {selects.map((s) => (
            <label key={s.name} className="filter-select">
              <span className="sr-only">{t(`filter.${s.name}`)}</span>
              <select
                name={s.name}
                autoComplete="off"
                value={s.value}
                data-set={s.value !== "all" || undefined}
                onChange={(e) => s.pick(e.target.value)}
              >
                <option value="all">{t(`filter.any.${s.name}`)}</option>
                {s.options.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="project-tools">
          {/* Two orders are one button that turns round, as on Characters, and
              it sits with the list it turns, not behind the fold on a phone. */}
          <button
            type="button"
            className="chip project-order"
            aria-description={t("filter.orderFlip", {
              other: t(newestFirst ? "filter.oldestFirst" : "filter.newestFirst"),
            })}
            onClick={() => setNewestFirst(!newestFirst)}
          >
            {t(newestFirst ? "filter.newestFirst" : "filter.oldestFirst")}
            <SwapIcon />
          </button>
          <div
            className="seg"
            role="radiogroup"
            aria-label={tu("viewLabel")}
            onKeyDown={onRadioKeys}
          >
            {VIEWS.map((v, i) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={view === v}
                tabIndex={tabStop(view === v, i === 0, true)}
                onClick={() => set({ view: v })}
              >
                {tu(v === "timeline" ? "viewTimeline" : "viewPosters")}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="chip-row category-row"
        role="radiogroup"
        aria-label={t("filter.category")}
        onKeyDown={onRadioKeys}
      >
        {CATEGORIES.map((c, i) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={cat === c}
            tabIndex={tabStop(cat === c, i === 0, (CATEGORIES as readonly string[]).includes(cat))}
            className="chip"
            onClick={() => setCat(c)}
          >
            {t(`category.${c}`)}
          </button>
        ))}
      </div>

      {/* Said aloud on every change, shown once there is something to clear. */}
      <div className="filter-result" data-shown={filtered || undefined}>
        <p className="section-count" role="status" aria-live="polite">
          {t("count", { n: shown.length })}
        </p>
        {filtered && (
          <button type="button" className="filter-reset" onClick={reset}>
            {t("filter.clear")}
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <p className="char-empty">{t("empty")}</p>
      ) : view === "timeline" ? (
        <ProjectTimeline list={shown} locale={locale} />
      ) : (
        /* An ORDERED list: release order is the information, and it survives
           every filter because filtering removes rows without reordering them. */
        <ol className="project-grid" role="list">
          {shown.map((x) => (
            <li key={x.id}>
              <Link
                className="project-tile"
                href={`/${locale}/path/${x.id}`}
                data-soon={x.soon ? "true" : undefined}
              >
                <span className="project-art poster-scrim">
                  <span className="poster" data-tint={x.id} data-size="grid">
                    {x.poster ? (
                      <SafeImage
                        plain
                        sources={imageSources(
                          x.poster.startsWith("http")
                            ? x.poster
                            : `https://image.tmdb.org/t/p/w500${x.poster}`,
                          500,
                        )}
                        fallback={
                          <span className="poster-fallback" aria-hidden="true">
                            <bdi lang="en" className="poster-fallback-title">
                              {x.titleEn}
                            </bdi>
                          </span>
                        }
                        /**
                         * A TILE IS UP TO 11rem — 176px — and a phone renders
                         * it at 2× or 3×. w342 was being upscaled on every
                         * modern screen, which is why these looked soft next
                         * to the posters everywhere else. `srcset` serves 342
                         * to a 1× display and 500 to anything denser, so the
                         * cheap case stays cheap.
                         */
                        srcSet={
                          x.poster && !x.poster.startsWith("http")
                            ? `https://image.tmdb.org/t/p/w342${x.poster} 1x, https://image.tmdb.org/t/p/w500${x.poster} 2x`
                            : undefined
                        }
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      /* §14.7 — THE GAP IS DESIGNED, here too. Rendering only
                         the tint left one title as an empty coloured box, which
                         reads as a loading state that never finishes. This is
                         the same typographic card the Poster component uses, so
                         the absence looks deliberate in both places. */
                      <span className="poster-fallback" aria-hidden="true">
                        <bdi lang="en" className="poster-fallback-title">
                          {x.titleEn}
                        </bdi>
                      </span>
                    )}
                  </span>
                  {x.soon ? (
                    <SoonSlip overlay {...x.soon} />
                  ) : (
                    x.score !== null && (
                      <span className="project-score tabular">{x.score.toFixed(1)}</span>
                    )
                  )}
                  <WatchedMark id={x.id} />
                </span>
                <span className="project-title">
                  <bdi lang="en">{x.titleEn}</bdi>
                </span>
                <span className="project-meta">
                  <span className="tabular">{x.year}</span>
                  {x.runtime && <span className="runtime">{x.runtime}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

/**
 * THE SAME LIST ON THE SPINE, drawn like the timelines on the universe pages:
 * one title left, one right, and the year printed once where it changes.
 */
function ProjectTimeline({ list, locale }: { list: ProjectCard[]; locale: string }) {
  return (
    <div className="saga-wrap">
      <HandRail className="thread-rail saga-rail" />
      <HideWatched ids={list.map((x) => x.id)} />
      <ol className="phase-titles" role="list">
        {list.map((x, i) => (
          <li key={x.id} className="saga-row" data-unreleased={x.soon ? "true" : undefined}>
            {list[i - 1]?.year !== x.year && (
              <span className="saga-year tabular" aria-hidden="true">
                {x.year}
              </span>
            )}
            <div className="panel-card" data-soon={x.soon ? "true" : undefined}>
              <div className="poster" data-tint={x.id} data-size="panel">
                <SafeImage
                  plain
                  sources={
                    x.poster
                      ? imageSources(
                          x.poster.startsWith("http")
                            ? x.poster
                            : `https://image.tmdb.org/t/p/w342${x.poster}`,
                          342,
                        )
                      : []
                  }
                  fallback={
                    <span className="poster-fallback" aria-hidden="true">
                      <bdi lang="en" className="poster-fallback-title">
                        {x.titleEn}
                      </bdi>
                    </span>
                  }
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="panel-card-body">
                <span className="panel-title">
                  <IntentLink href={`/${locale}/path/${x.id}`}>
                    <bdi lang="en">{x.titleEn}</bdi>
                  </IntentLink>
                </span>
                <span className="panel-title-ar">
                  <bdi lang="ar">{x.titleAr}</bdi>
                </span>
                {x.soon && (
                  <p className="panel-soon">
                    <SoonSlip {...x.soon} />
                  </p>
                )}
                <p className="panel-meta">
                  {!x.soon && <span className="tabular">{x.year}</span>}
                  {x.seasons && <span>{x.seasons}</span>}
                  {x.runtime && (
                    <span className="runtime">
                      <bdi>{x.runtime}</bdi>
                    </span>
                  )}
                  {!x.soon && x.score !== null && (
                    <span className="saga-score tabular">
                      {"★"} {x.score.toFixed(1)}
                    </span>
                  )}
                </p>
                {!x.soon && (
                  <WatchedCheck
                    id={x.id}
                    title={locale === "ar" ? x.titleAr : x.titleEn}
                    showLabel
                  />
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
