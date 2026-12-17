import { imageSources } from "@/image-loader";
import { SafeImage } from "@/app/components/safe-image";
import Link from "next/link";
import { collectionOf } from "@/lib/collections";
import { notFound } from "next/navigation";
import { titles, byId } from "@/content/build";
import {
  pathTo,
  recommendationsFor,
  releaseSortKey,
  UnknownTitleError,
} from "@/lib/graph";
import { formatRuntimeIntl } from "@/lib/runtime";
import { formatCost, seasonLabel, totalRuntime } from "@/lib/describe";
import { mentionsOf } from "@/lib/mentions";
import type { TitleSource } from "@/content/schema";
import {
  EditorNote,
  PanelTitle,
  Thread,
  ThreadPanel,
} from "@/app/components/thread";
import { LOCALES } from "@/lib/locales";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { DescribeMessages } from "@/lib/describe";
import { uiMessages, type UiMessages } from "@/lib/ui-messages";
import { Poster } from "@/app/components/poster";
import { SpoilerContext } from "@/app/components/shield";
import { ThreadProgress, WatchedCheck } from "@/app/components/watched";
import { Countdown } from "@/app/components/countdown";
import { Pace } from "@/app/components/pace";
import { CalendarPlan } from "@/app/components/calendar-plan";
import { HideWatched } from "@/app/components/hide-watched";
import { BudgetPlanner } from "@/app/components/budget-planner";
import { rankForBudget } from "@/lib/budget";
import { WhereToWatch } from "@/app/components/where-to-watch";
import { ArrowIcon } from "@/app/components/icons";
import {
  posterOf,
  providersGlobalOf,
  ratingsOf,
  postersOf,
  shownCastOf,
  hasReveals as hasReveals_,
  authorsOf,
  videosOf,
  backdropOf,
  episodesOf,
} from "@/content/build";
import { CastViewer } from "@/app/components/cast-viewer";
import {
  charactersIn,
  characterIdForCredit,
  characterOf,
} from "@/lib/characters";
import { Trailers } from "@/app/components/trailers";
import { Ratings } from "@/app/components/ratings";
import { Gallery } from "@/app/components/gallery";
import { Portrait } from "@/app/components/portrait";
import { Avatar, SplitAvatar } from "@/app/components/avatar";
import { Collapsible } from "@/app/components/collapsible";
import { stoneIntroducedBy } from "@/content/stones";
import { social } from "@/lib/page-meta";
import { JsonLd } from "@/app/components/json-ld";
import { absolute } from "@/lib/site-url";
import {
  OrderSwitch,
  PageJump,
  type JumpItem,
  type ViewOption,
} from "@/app/components/page-jump";
import { Reveals } from "@/app/components/reveals";

/**
 * THE TITLE PAGE — and the path IS the title page.
 *
 * The brief specified /title and /path as separate routes. That was wrong: when
 * someone asks about a title, the path is the answer, and splitting them makes
 * a user navigate to get the thing they came for. One route.
 *
 * Order on the page is the thesis:
 *   hero     poster (the ONE priority image), title, year, universe, runtime
 *   answer   "Watch these N first — ~Xh", immediately, before anything else
 *   thread   the path
 *   extras   recommendations, priced
 *
 * All 130 × 2 locales are precomputed. The graph is finite; nothing resolves at
 * request time and no TMDB call happens in production.
 */

/** How many cast credits show before the disclosure. Ten is a cast list; forty
    is a wall between the reader and the rest of the page. */
/* Ten, matching the cast rail. Past that it is an archive, not a list. */
const EPISODES_SHOWN = 10;
const CAST_SHOWN = 10;
/* TMDB publishes backdrops at w300, w780, w1280 and original; the loader's
   width scale is the poster one, so this size is asked for exactly. */
const TMDB_BACKDROP = "https://image.tmdb.org/t/p/w1280";

export const dynamicParams = false;

/**
 * RE-RENDERED HOURLY, because what this page says depends on today's date.
 *
 * `isReleased` and `totalRuntime` compare release dates against "now", but a
 * statically generated page computes "now" once, at build time. So Avengers:
 * Doomsday would have kept its "upcoming" tag, and the runtime line kept
 * counting it as not out yet, until someone happened to redeploy. An hour of
 * staleness on release day is fine; a frozen timeline is not.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  // locale × slug. Adding "ar" to LOCALES doubles this array and nothing else.
  return LOCALES.flatMap((locale) =>
    titles.map((t) => ({ locale, slug: t.id })),
  );
}

/** Next 15: `params` is a Promise and must be awaited. Reading it synchronously
 *  yields undefined, which here means every page quietly renders as notFound(). */
type Params = { params: Promise<{ locale: string; slug: string }> };

async function baseMetadata({ params }: Params) {
  const { locale, slug } = await params;
  const node = byId.get(slug);
  if (!node) return { title: "Not found" };
  const t = await getTranslations({ locale, namespace: "path" });
  return {
    title: t("metaTitle", {
      title: locale === "ar" ? node.titleAr : node.titleEn,
    }),
    description: t("metaDescription", {
      title: locale === "ar" ? node.titleAr : node.titleEn,
    }),
  };
}

/**
 * A step back, as cards that are links. The WHOLE card is the target: on a
 * phone the poster is the thing a thumb reaches for. The last line says what
 * is behind THAT title, so the reader can see before tapping whether the
 * chain goes on or stops there.
 */
function StepList({
  label,
  items,
  locale,
  m,
  chain,
}: {
  label: string;
  items: TitleSource[];
  locale: string;
  m: UiMessages;
  chain: (t: TitleSource) => string;
}) {
  return (
    <div className="step-group">
      <h3 className="step-label">{label}</h3>
      <ul className="step-list" role="list">
        {items.map((x) => (
          <li key={x.id}>
            <Link className="step-card" href={`/${locale}/path/${x.id}`}>
              <Poster
                title={x}
                posterPath={posterOf(x.id)}
                size="panel"
                locale={locale}
              />
              <span className="step-body">
                <span className="step-title">
                  <bdi lang="en">{x.titleEn}</bdi>
                </span>
                <span className="step-ar">
                  <bdi lang="ar">{x.titleAr}</bdi>
                </span>
                <span className="step-meta">
                  <span className="tabular">{x.releaseDate.slice(0, 4)}</span>{" "}
                  {seasonLabel(x, m) && <span>{seasonLabel(x, m)}</span>}{" "}
                  {x.runtimeMin !== null && (
                    <span>
                      <bdi>{formatRuntimeIntl(x.runtimeMin, m)}</bdi>
                    </span>
                  )}
                </span>
                <span
                  className="step-chain"
                  data-end={x.requires.length === 0 || undefined}
                >
                  {chain(x)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({
  t,
  n,
  target,
  locale,
  m,
  note = true,
}: {
  t: TitleSource;
  n: number;
  target?: boolean;
  locale: string;
  m: UiMessages;
  /** The editor's note explains the COMPLETE path ("before this one: the
   *  Raimi films"), so the short list leaves it out rather than point at
   *  titles that list does not contain. */
  note?: boolean;
}) {
  const seasons = seasonLabel(t, m);
  return (
    <ThreadPanel
      value={n}
      target={target}
      optional={t.optional}
      offUniverse={t.universe !== "mcu"}
    >
      <div className="panel-card">
        <Poster
          title={t}
          posterPath={posterOf(t.id)}
          size="panel"
          locale={locale}
        />
        <div className="panel-card-body">
          <PanelTitle
            href={`/${locale}/path/${t.id}`}
            en={t.titleEn}
            ar={t.titleAr}
            index={n}
          />
          <span className="panel-meta">
            <span className="tabular">{t.releaseDate.slice(0, 4)}</span>
            <span>{m.universe(t.universe)}</span>
            {/* A collapsed range must carry its size everywhere it appears. Seven
            seasons rendered as one bare line beside Blade misprices the list. */}
            {seasons && <span>{seasons}</span>}
            {/* Through the message layer, and bidi-isolated. "1س 44د" reordered in
            RTL to read as 44 hours and 1 minute: a bare letter unit does not
            bind to its number, so the algorithm is free to move the clauses. */}
            {/* NOT `tabular`. That class is --font-mono (IBM Plex Mono), which has
            no Arabic coverage — "ساعة واحدة و44 دقيقة" would render its digits
            in Plex and its words in a fallback, on every row of every AR page.
            Tabular exists to align digit columns, and a wrapping flex row has no
            column to align. The year keeps it; the runtime is a phrase now. */}
            {t.runtimeMin !== null && (
              <span className="runtime">
                <bdi>{formatRuntimeIntl(t.runtimeMin, m)}</bdi>
              </span>
            )}
            {t.optional && <span>{m.optional}</span>}
          </span>
          {/* The tick lives in the card, under the line it describes. It used
              to float beside the rail node, across the line from its own
              title on desktop and above the poster on a phone. */}
          <WatchedCheck
            id={t.id}
            title={locale === "ar" ? t.titleAr : t.titleEn}
            showLabel
          />
        </div>
      </div>
      {note && t.editorNote && (
        <EditorNote
          en={t.editorNote.en}
          ar={t.editorNote.ar}
          signature={m.signature}
          mentions={mentionsOf(t.editorNote.mentions)}
          locale={locale}
        />
      )}
    </ThreadPanel>
  );
}

export default async function PathPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  /**
   * ICU plurals, not `n === 1 ? "title" : "titles"`. Arabic has six plural
   * categories — zero, one, two, few, many, other — and a ternary is wrong
   * there in a way it never is in English.
   */
  const msg: UiMessages = uiMessages(t);

  let minimum: TitleSource[];
  let full: TitleSource[];
  try {
    minimum = pathTo(titles, slug, "minimum");
    full = pathTo(titles, slug, "full");
  } catch (e) {
    if (e instanceof UnknownTitleError) notFound();
    throw e;
  }

  const target = minimum.at(-1)!;
  const ratings = ratingsOf(target.id);
  const videos = videosOf(target.id);
  const backdrop = backdropOf(target.id);
  const gallery = postersOf(target.id);
  /* The cast as announced. A credit added after release is a surprise and
     lives behind the spoiler switch in Characters, not in this list. */
  const cast = shownCastOf(target.id);
  const hasReveals = hasReveals_(target.id);
  const authors = authorsOf(target.id);
  const stone = stoneIntroducedBy(target.id);
  /**
   * ONE SPIDER-MAN PER PROJECT, not two.
   *
   * Homecoming credits Peter Parker once, and the corpus holds him twice: the
   * character, and the Tom Holland performance of him. Listing both puts two
   * near-identical Spider-Men side by side on a page whose only job is telling
   * a reader who is in this — which is the opposite of helping.
   *
   * So where a performance is present, it REPLACES the character it is a
   * performance of, and the avatar is split: the character on one side, the
   * actor on the other. Nothing is lost, because the merged entry links to the
   * performance and the performance names its base.
   *
   * No Way Home is the case that makes it worth doing. Three performances are
   * in it, so it shows three, and the plain Spider-Man does not appear a
   * fourth time to confuse the count.
   */
  const present = charactersIn(target.id);
  const replaced = new Set(
    present.flatMap((c) => (c.performerOf ? [c.performerOf.character] : [])),
  );
  const inThis = present.filter((c) => !replaced.has(c.id));

  const episodes = episodesOf(target.id);
  // Everything `full` adds that `minimum` did not already require.
  const minIds = new Set(minimum.map((t) => t.id));
  const recommended = full.filter((t) => !minIds.has(t.id));
  // The same set, grouped by what suggests each one and priced. Test D18b
  // asserts these two views account for exactly the same titles.
  const recommendations = recommendationsFor(titles, slug);
  /**
   * ONE STEP BACK, NOT THE WHOLE ROAD.
   *
   * The complete path for Doomsday is eighty-seven titles, and the reader who
   * wants to know "what does THIS one build on" had to read it backwards. The
   * graph already knows the answer: the title's own `requires` (you will be
   * lost without them) and `enriches` (better with them). Each one links to
   * its own page, which shows ITS step back, so the chain is walked one link
   * at a time instead of swallowed whole.
   */
  const byRelease = (a: TitleSource, b: TitleSource) =>
    releaseSortKey(a.releaseDate).localeCompare(releaseSortKey(b.releaseDate));
  const stepOf = (ids: readonly string[]) =>
    ids.flatMap((id) => (byId.has(id) ? [byId.get(id)!] : [])).sort(byRelease);
  const needed = stepOf(target.requires);
  const helps = stepOf(
    target.enriches.filter((id) => !target.requires.includes(id)),
  );
  const hasStep = needed.length + helps.length > 0;
  /** Everything before the destination — the number the answer line quotes. */
  const before = minimum.slice(0, -1);
  /**
   * THE SHORT PATH, in the order the complete one would put it.
   *
   * Hand-picked (see `essentials` in content/schema.ts), so it is filtered
   * out of `full` rather than sorted on its own: the essentials then appear
   * in exactly the sequence the complete path gives them, and a title that
   * somehow left the graph drops out instead of rendering unordered.
   */
  const picked = new Set(target.essentials);
  const essentials = full.filter((x) => picked.has(x.id) && x.id !== target.id);
  const hasEssentials =
    essentials.length > 0 && essentials.length < before.length;
  // Blue nodes mean "outside the MCU". Nothing said so; the key only shows
  // when the path actually has one.
  const hasBranch = before.some((x) => x.universe !== "mcu");

  /* WHAT GOOGLE READS: the title itself, and the answer as an ordered list.
     The list is the short path where there is one, since that is the answer
     the page leads with. A year-only or placeholder date is left out rather
     than given as a day it is not. */
  const name = (x: TitleSource) => (locale === "ar" ? x.titleAr : x.titleEn);
  const poster = posterOf(target.id);
  const answer = hasEssentials ? essentials : before;
  /* The calendar plan's rows: names in the page's language, runtime as the
     page prints it. Computed here so the client gets plain strings. */
  const planOf = (list: TitleSource[]) =>
    list.map((x) => ({
      id: x.id,
      name: name(x),
      runtimeMin: x.runtimeMin,
      label: x.runtimeMin === null ? "?" : formatRuntimeIntl(x.runtimeMin, msg),
    }));
  const calendar = (list: TitleSource[]) => (
    <CalendarPlan
      targetId={target.id}
      targetName={name(target)}
      releaseDate={target.releaseDate}
      items={planOf(list)}
      locale={locale}
    />
  );
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": target.type === "film" ? "Movie" : "TVSeries",
      name: target.titleEn,
      alternateName: target.titleAr,
      url: absolute(`/${locale}/path/${target.id}`),
      ...(/^\d{4}-\d{2}-\d{2}$/.test(target.releaseDate) &&
      !target.releaseDate.endsWith("-01-01")
        ? { datePublished: target.releaseDate }
        : {}),
      ...(poster
        ? {
            image: poster.startsWith("http")
              ? poster
              : `https://image.tmdb.org/t/p/w500${poster}`,
          }
        : {}),
    },
    ...(answer.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: t("path.metaTitle", { title: name(target) }),
            numberOfItems: answer.length,
            itemListElement: answer.map((x, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: name(x),
              url: absolute(`/${locale}/path/${x.id}`),
            })),
          },
        ]
      : []),
  ];

  /* The bar lists what this page actually has, in the order it has it. A
     section that is not rendered gets no link: a link to nothing is the one
     thing worse than no bar. */
  /* The details tab's own section links. The order tab needs none: its
     switch IS its navigation. */
  const jump: JumpItem[] = [
    {
      id: "trailer-heading",
      label: t("jump.trailers"),
      n: videos.length > 0 ? videos.length : undefined,
    },
    ...(stone ? [{ id: "stone-heading", label: t("jump.stone") }] : []),
    ...(cast.length > 0
      ? [{ id: "cast-heading", label: t("jump.cast"), n: cast.length }]
      : []),
    ...(episodes.length > 0
      ? [{ id: "eps-heading", label: t("jump.episodes"), n: episodes.length }]
      : []),
    ...(inThis.length > 0 || hasReveals
      ? [{ id: "chars-heading", label: t("jump.characters"), n: inThis.length }]
      : []),
    ...(gallery.length > 1
      ? [{ id: "gallery-heading", label: t("jump.posters"), n: gallery.length }]
      : []),
    { id: "wtw-heading", label: t("jump.watch") },
  ];
  const tabs: ViewOption[] = [
    {
      id: "panel-order",
      label: t("jump.order"),
      n: before.length > 0 ? before.length : undefined,
    },
    { id: "panel-details", label: t("jump.details") },
  ];
  /* The order's views, essentials first when an editor picked them. A view
     with nothing in it is not offered. */
  const views: ViewOption[] = [
    ...(hasEssentials
      ? [
          {
            id: "view-essentials",
            label: t("path.viewEssentials"),
            n: essentials.length,
          },
        ]
      : []),
    {
      id: "view-full",
      label: t("path.viewFull"),
      n: before.length > 0 ? before.length : undefined,
    },
    ...(hasStep || before.length > 0
      ? [
          {
            id: "view-direct",
            label: t("path.viewDirect"),
            n: needed.length + helps.length,
          },
        ]
      : []),
  ];
  const defaultView = views[0]!.id;
  /* Server render: only the default view shows. `until-found` keeps the rest
     reachable by find-in-page. */
  const hideUnless = (id: string) =>
    id === defaultView ? {} : { hidden: "until-found" as unknown as boolean };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={structured} />

      <header className="title-hero" data-backdrop={backdrop ? "" : undefined}>
        {/* THE FILM'S WIDE STILL, behind the hero on a wide screen only. One
            column of text beside the poster left half of a laptop screen
            empty; the still fills it the way a film app heads a title, faded
            into the page so the text never sits on a busy image. Decorative:
            no alt, hidden from assistive tech, lazy so a phone (where it is
            not shown) never fetches it. */}
        {backdrop && (
          <div className="title-hero-backdrop" aria-hidden="true">
            <SafeImage
              sources={imageSources(`${TMDB_BACKDROP}${backdrop}`, 1280, [], {
                exact: true,
              })}
              alt=""
              width={1280}
              height={720}
              sizes="60vw"
              loading="lazy"
              fetchPriority="low"
            />
          </div>
        )}
        {/* The ONE priority image on this page — the LCP element (§14.5).
            Everything else is native lazy; eight preloads make LCP worse. */}
        <Poster
          title={target}
          posterPath={posterOf(target.id)}
          size="hero"
          priority
          locale={locale}
        />

        <div className="title-hero-body">
          {/* THE TITLE IS THE HEADLINE; "Your path to" is its lead-in. As one
              capitalised sentence the phrase took as much room as the film,
              and "YOUR PATH TO SPIDER-MAN: HOMECOMING" ran to three lines of
              capitals. The lead is a quiet line above, and the name is set
              in its own case, where word shapes read. One h1, so the
              accessible name is still the whole sentence. */}
          <h1 className="title-hero-h1">
            <span className="title-hero-lead">{t("path.lead")}</span>{" "}
            <bdi lang="en" className="title-hero-name">
              {target.titleEn}
            </bdi>
          </h1>
          <p className="panel-title-ar">
            <bdi lang="ar">{target.titleAr}</bdi>
          </p>

          {/* The hook, straight under the name: it is what the title is
              about, and it was sitting under the Watched box. */}
          {target.spoilerSafe && (
            <p className="spoiler-safe">
              {target.spoilerSafe[locale === "ar" ? "ar" : "en"]}
            </p>
          )}

          <p className="panel-meta">
            <span className="tabular">{target.releaseDate.slice(0, 4)}</span>
            <Countdown releaseDate={target.releaseDate} />
            <Link href={`/${locale}/universes/${collectionOf(target)}`}>
              {t(`universe.name.${target.universe}`)}
            </Link>
            {seasonLabel(target, msg) && (
              <span>{seasonLabel(target, msg)}</span>
            )}
            {target.runtimeMin !== null && (
              <span className="runtime">
                <bdi>{formatRuntimeIntl(target.runtimeMin, msg)}</bdi>
              </span>
            )}
          </p>

          {/* THE SCORES, one row, each labelled with WHOSE it is.
              IMDb and Rotten Tomatoes come from OMDb keyed on the IMDb id;
              TMDB's own is a different population and never wears another
              service's name. There is no Letterboxd number because Letterboxd
              has no public API, and printing a scraped one as fact is what this
              corpus refuses to do everywhere else. */}
          {/* WHO MADE IT, above the answer, because it is part of what the
              title IS rather than a credit to scroll for. A film shows its
              director; a series shows its creators, and the label says which,
              because direction on a series is per episode and one name would
              be a claim nobody made. */}

          <Ratings ratings={ratings} />

          {/* THE ANSWER. Above everything else, because it is the reason the
              page exists — not a section someone scrolls to find. */}
          {/* The answer is a claim and a price, and they are two lines rather
              than one dotted string. As one line at this measure it wrapped to
              "Watch these 33 titles first ·" and stranded the separator at the
              end of the line, which is what a middle dot used as glue does when
              the box is narrower than the sentence. */}
          <p className="title-answer">
            {before.length === 0 ? (
              <strong>{t("title.watchFirstNone")}</strong>
            ) : (
              <>
                {/**
                 * THE ANSWER POINTS AT THE LIST THAT IS THE ANSWER.
                 *
                 * "Watch 33 titles first" is the page's whole verdict, and it
                 * named a number without saying WHICH — the titles are eight
                 * sections further down, and on a phone that is a lot of
                 * scrolling past cast and episodes to find out.
                 *
                 * A same-page anchor, not a button: it works with no
                 * JavaScript, it can be opened in a new tab, and the URL it
                 * produces is shareable. The smooth scroll is CSS on the
                 * document, so it honours `prefers-reduced-motion` for free.
                 */}
                <a
                  className="title-answer-jump"
                  href={
                    hasEssentials ? "#essentials-heading" : "#order-heading"
                  }
                >
                  <strong>
                    {hasEssentials
                      ? t("title.watchEssentials", { n: essentials.length })
                      : t("title.watchFirst", { n: before.length })}
                  </strong>
                </a>
                <bdi className="title-answer-cost">
                  {totalRuntime(hasEssentials ? essentials : before, msg)}
                </bdi>
                {hasEssentials && (
                  <a className="title-answer-alt" href="#complete-path">
                    <bdi>
                      {t("path.orComplete", {
                        n: before.length,
                        runtime: totalRuntime(before, msg),
                      })}
                    </bdi>
                  </a>
                )}
              </>
            )}
          </p>

          {/* The two things a reader does to this title, on one row: they
              stacked as two full-width rows, and on a phone that was a
              quarter of the first screen spent before the order began. */}
          <div className="title-hero-actions">
            <WatchedCheck
              id={target.id}
              title={locale === "ar" ? target.titleAr : target.titleEn}
              showLabel
            />

            {/* The connective tissue. Not in this page's HTML at all — it is
                fetched from /context.json only when somebody asks. */}
            <SpoilerContext
              id={target.id}
              locale={locale}
              available={Boolean(
                target.context?.[locale === "ar" ? "ar" : "en"],
              )}
            />
          </div>
        </div>
      </header>

      <PageJump
        tabs={tabs}
        items={jump}
        label={t("jump.label")}
        views={views.map((x) => x.id)}
        defaultView={defaultView}
      />

      {/* TAB 1: THE ORDER, one view at a time. */}
      <div id="panel-order" role="tabpanel" aria-labelledby="panel-order-tab">
        {views.length > 1 && (
          <OrderSwitch options={views} label={t("path.viewLabel")} />
        )}
        <div id="view-essentials" {...hideUnless("view-essentials")}>
          {/**
           * THE ANSWER COMES SECOND, RIGHT AFTER THE QUESTION.
           *
           * The header names the destination and says how many titles stand before
           * it; the list of those titles is the page's whole reason to exist. It
           * used to sit below the trailers, cast, characters, posters and streaming
           * services, so on a phone the answer was six sections down. Everything
           * about the destination itself now follows the path rather than burying
           * it. The section keeps `order-heading`, so the answer line's jump link
           * and its scroll margin still work.
           */}
          {/* THE SHORT PATH, ABOVE THE COMPLETE ONE. Only when an editor picked
              one and it is actually shorter. Its rows drop the editor's note,
              which explains the complete path, not this one. */}
          {hasEssentials && (
            <section
              className="title-section"
              aria-labelledby="essentials-heading"
            >
              {/* Named for screen readers and the jump links only. On screen
                  the switch above already says "Essentials 8", and the hero
                  already gave the count and the hours: a visible heading and
                  count here said both a third time. */}
              <h2 id="essentials-heading" className="sr-only">
                {t("path.essentialsHeading")}
              </h2>
              <p className="view-lead">{t("path.essentialsLead")}</p>
              {essentials.some((x) => x.universe !== "mcu") && (
                <ThreadKey mcu={t("path.keyMcu")} other={t("path.keyOther")} />
              )}
              <BudgetPlanner
                items={planOf(essentials)}
                ranked={rankForBudget(target, essentials, byId)}
                locale={locale}
              />
              <Thread
                progress={
                  <>
                    <ThreadProgress
                      ids={[...essentials, target].map((x) => x.id)}
                    />
                    {/* Pace here too: the reader told to watch these 15 is the
                        one who most needs to know if they will make it. */}
                    <Pace
                      path={[...essentials, target].map((x) => ({
                        id: x.id,
                        runtimeMin: x.runtimeMin,
                      }))}
                      releaseDate={target.releaseDate}
                    />
                    {calendar(essentials)}
                    <HideWatched ids={essentials.map((x) => x.id)} />
                  </>
                }
              >
                {[...essentials, target].map((item, i) => (
                  <Row
                    key={item.id}
                    t={item}
                    n={i + 1}
                    target={item.id === target.id}
                    locale={locale}
                    m={msg}
                    note={false}
                  />
                ))}
              </Thread>
            </section>
          )}
        </div>
        <div id="view-full" {...hideUnless("view-full")}>
          <section
            id={hasEssentials ? "complete-path" : undefined}
            className="title-section"
            aria-labelledby="order-heading"
          >
            {/* Named by the tab or the switch above it on screen; see the
                essentials heading. */}
            <h2 id="order-heading" className="sr-only">
              {hasEssentials
                ? t("path.completeHeading")
                : t("path.orderHeading")}
            </h2>
            {/* Bidi-isolated: an unisolated "34 titles · 75h 26m" in an RTL paragraph
                reorders to "titles · 75h 26m 34", because the leading number is a
                weak-direction run pulled to the paragraph's start edge. */}
            {/* THE SAME NUMBER AS THE ANSWER LINE. This used to count `minimum`,
                which ends with the destination itself, so the header said "92
                titles" and this said "93" about the same path. What a reader is
                being told to watch FIRST is `before`; the destination is the row
                the thread ends on, not part of the homework. */}
            {/* With essentials, the hero's line names the short path, so the
                complete one states its own count. Without, the hero already
                said exactly this. */}
            {before.length > 0 && hasEssentials && (
              <p className="view-lead">
                <bdi>
                  {t("path.titleCount", { n: before.length })} ·{" "}
                  {totalRuntime(before, msg)}
                </bdi>
              </p>
            )}
            {!hasEssentials && hasBranch && (
              <ThreadKey mcu={t("path.keyMcu")} other={t("path.keyOther")} />
            )}

            {minimum.length === 1 && <p>{t("path.nothingFirst")}</p>}

            {hasEssentials ? (
              /* FOLDED BEHIND THE ESSENTIALS. With a short path above, a 92-row list
                 open by default buried everything under it and made the page read
                 as the homework. It is a native <details>: no JS, it opens before
                 hydration, and Chrome opens it by itself for find-in-page. */
              <details className="complete-fold">
                <summary>
                  <bdi>
                    {t("path.showComplete", {
                      n: before.length,
                      runtime: totalRuntime(before, msg),
                    })}
                  </bdi>
                </summary>
                {/* The pace goes in the Thread's own `progress` slot, which has existed
                    unused since the component was written: "ties progress to the
                    signature element rather than bolting a separate bar onto the page". */}
                <Thread
                  progress={
                    <>
                      <ThreadProgress ids={minimum.map((x) => x.id)} />
                      <Pace
                        path={minimum.map((x) => ({
                          id: x.id,
                          runtimeMin: x.runtimeMin,
                        }))}
                        releaseDate={target.releaseDate}
                      />
                      <HideWatched ids={before.map((x) => x.id)} />
                    </>
                  }
                >
                  {minimum.map((item, i) => (
                    <Row
                      key={item.id}
                      t={item}
                      n={i + 1}
                      target={i === minimum.length - 1}
                      locale={locale}
                      m={msg}
                    />
                  ))}
                </Thread>
              </details>
            ) : (
              <>
                {/* The pace goes in the Thread's own `progress` slot, which has existed
                    unused since the component was written: "ties progress to the
                    signature element rather than bolting a separate bar onto the page". */}
                <Thread
                  progress={
                    <>
                      <ThreadProgress ids={minimum.map((x) => x.id)} />
                      <Pace
                        path={minimum.map((x) => ({
                          id: x.id,
                          runtimeMin: x.runtimeMin,
                        }))}
                        releaseDate={target.releaseDate}
                      />
                      {calendar(before)}
                      <HideWatched ids={before.map((x) => x.id)} />
                    </>
                  }
                >
                  {minimum.map((item, i) => (
                    <Row
                      key={item.id}
                      t={item}
                      n={i + 1}
                      target={i === minimum.length - 1}
                      locale={locale}
                      m={msg}
                    />
                  ))}
                </Thread>
              </>
            )}
          </section>
        </div>
        <div id="view-direct" {...hideUnless("view-direct")}>
          {(hasStep || before.length > 0) && (
            <section className="title-section" aria-labelledby="direct-heading">
              <h2 id="direct-heading">{t("path.directHeading")}</h2>
              <p>{hasStep ? t("path.directLead") : t("path.directNothing")}</p>
              {needed.length > 0 && (
                <StepList
                  label={t("path.directNeeded")}
                  items={needed}
                  locale={locale}
                  m={msg}
                  chain={(x) =>
                    x.requires.length === 0
                      ? t("path.directNone")
                      : t("path.directNeeds", { n: x.requires.length })
                  }
                />
              )}
              {helps.length > 0 && (
                <StepList
                  label={t("path.directHelps")}
                  items={helps}
                  locale={locale}
                  m={msg}
                  chain={(x) =>
                    x.requires.length === 0
                      ? t("path.directNone")
                      : t("path.directNeeds", { n: x.requires.length })
                  }
                />
              )}
            </section>
          )}
        </div>
        {recommended.length > 0 && (
          <section className="title-section" aria-labelledby="more-heading">
            <h2 id="more-heading">{t("path.recommendedHeading")}</h2>
            {/* The MARGINAL cost is the headline, because that is the number a
                user actually decides on. The grand total is secondary. */}
            <p>
              <bdi>
                {t("path.moreCount", { n: recommended.length })} ·{" "}
                {totalRuntime(recommended, msg)}
              </bdi>{" "}
              {t("path.notRequired")}
            </p>
            <p>
              <bdi>
                {t("path.fullExperience", {
                  /* Everything before the target, like every other count on
                     this page. `full` ends with the target itself. */
                  n: full.length - 1,
                  runtime: totalRuntime(full.slice(0, -1), msg),
                })}
              </bdi>
            </p>

            {/* Never a flat list. One recommendation can cost a hundred hours and
                another can cost nothing, and a bullet each makes them look equal.

                The class is load-bearing for the tests: R13 used to find its
                subject by scanning every <li> on the page, which worked until the
                editor's note grew a list of the titles it mentions and one of
                those chips started matching first. */}
            {/**
             * A BILL, NOT A BULLET LIST.
             *
             * This section answers one question — is this detour worth it — and
             * the answer is a price. Blade costs two hours and Marvel's Inhumans
             * costs a hundred and fourteen, and the old markup gave them a bullet
             * each and ran the numbers together in prose, which is the exact
             * failure the comment above it warned about and did not fix.
             *
             * So it is set as a ledger: what you are buying on the left, what it
             * costs on the right, hairline between rows, figures in tabular
             * numerals so the column reads as a column. Anything with
             * prerequisites carries them underneath as the reason for its price.
             *
             * NO RED. The palette spends red on exactly five things and a price
             * that is merely large is not one of them — the number is loud enough
             * set in the same ink as everything else.
             */}
            <ul className="rec-list">
              {recommendations.map(({ rec, via, cost }) => (
                <li key={rec.id} className="rec-row">
                  {/* The poster too: a row of bare titles read as a footnote,
                    and a reader deciding on a detour wants to see it. */}
                  <Link
                    className="rec-poster"
                    href={`/${locale}/path/${rec.id}`}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Poster
                      title={rec}
                      posterPath={posterOf(rec.id)}
                      size="panel"
                      locale={locale}
                    />
                  </Link>
                  <span className="rec-main">
                    <Link
                      className="rec-title"
                      href={`/${locale}/path/${rec.id}`}
                    >
                      <bdi lang="en">{rec.titleEn}</bdi>
                    </Link>{" "}
                    {/* REAL SPACES BETWEEN THE FACTS, not only the CSS middot.
                        Flex gaps and a `::before` separator look right and read
                        as one word to anything that walks the text: without
                        these the row is "2002legacy", which is what a screen
                        reader announces and what the render tests parse. */}
                    <span className="rec-meta">
                      {/* Same bidi isolation as the thread panels — a `dir` here
                          would flip start/end and break in the AR locale. */}
                      <bdi lang="ar">{rec.titleAr}</bdi>{" "}
                      <span className="tabular">
                        {rec.releaseDate.slice(0, 4)}
                      </span>{" "}
                      <span>{msg.universe(rec.universe)}</span>{" "}
                      {seasonLabel(rec, msg) && (
                        <span>{seasonLabel(rec, msg)}</span>
                      )}{" "}
                      {rec.optional && <span>{t("title.optional")}</span>}{" "}
                      {via.id !== target.id && (
                        <span>
                          {t("path.suggestedBy", { title: via.titleEn })}
                        </span>
                      )}
                    </span>
                  </span>
                  {/* THE PRICE IS THE WHOLE COST, not just the homework: what the
                      reader spends is this title plus anything it drags in. */}
                  <span className="rec-price">
                    <bdi>{totalRuntime([rec, ...cost], msg)}</bdi>
                  </span>
                  {cost.length > 0 && (
                    <p className="rec-needs">
                      {/* Runtime leads. "1 title" for Agents of S.H.I.E.L.D. reads
                          cheaper than "2 titles" for the Blade films while costing
                          about 25× the hours — the count is the wrong headline. */}
                      {t("path.needsFirst", {
                        list: cost
                          .map((c) => {
                            const s = seasonLabel(c, msg);
                            return s ? `${c.titleEn} (${s})` : c.titleEn;
                          })
                          .join(", "),
                        cost: formatCost(cost, msg),
                      })}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* TAB 2: EVERYTHING ABOUT THE TITLE ITSELF. Hidden until opened, or
          until find-in-page lands in it. */}
      <div
        id="panel-details"
        role="tabpanel"
        aria-labelledby="panel-details-tab"
        hidden={"until-found" as unknown as boolean}
      >
        {/* EVERY official teaser and trailer, small, in campaign order. A
            press plays it on the page; nothing from YouTube loads before that
            press (trailer-player.tsx). */}
        <section className="title-section" aria-labelledby="trailer-heading">
          <h2 id="trailer-heading">{t("title.trailer")}</h2>
          <Trailers videos={videos} />
        </section>

        {/**
         * THE STONE THIS FILM INTRODUCES.
         *
         * Six of the 167 titles have one. A viewer is handed six objects across
         * eleven years and expected to work out that the blue cube, the sceptre,
         * the red smoke, the orb, the necklace and the orange rock are the same
         * kind of thing — and nothing on screen says so until the gauntlet.
         */}
        {stone && (
          <section
            className="title-section stone-panel"
            aria-labelledby="stone-heading"
          >
            <h2 id="stone-heading">{t("title.stoneHeading")}</h2>
            <div className="stone">
              {/**
               * Through `SafeImage`, and the reason is the CDN.
               *
               * A plain tag makes the BROWSER fetch it, which sends a `Referer`
               * of this site — and Wikia's CDN rejects hotlinks, intermittently,
               * with a 404. The stone rendered on one load and vanished on the
               * next, which is exactly the "the images don't show" report.
               *
               * `SafeImage` sends no Referer at all, which Wikia accepts, and
               * falls back through two image proxies if it ever stops.
               */}
              <SafeImage
                className="stone-art"
                sources={imageSources(stone.image, 342)}
                alt=""
                width={300}
                height={300}
                sizes="(max-width: 48rem) 26vw, 160px"
                loading="lazy"
              />
              <div className="stone-body">
                <p className="stone-name">
                  {locale === "ar" ? stone.nameAr : stone.nameEn}
                </p>
                <p className="stone-vessel">
                  {locale === "ar" ? stone.vesselAr : stone.vesselEn}
                </p>
                <p className="stone-power">
                  {locale === "ar" ? stone.powerAr : stone.powerEn}
                </p>
              </div>
            </div>
          </section>
        )}

        {cast.length > 0 && (
          <section className="title-section" aria-labelledby="cast-heading">
            <h2 id="cast-heading">{t("title.cast")}</h2>

            {/**
             * THE DIRECTOR SITS WITH THE CAST, ABOVE IT, BEHIND A RULE.
             *
             * It was up in the hero, which put it a long way from the only other
             * list of people on the page. These are all the people who made the
             * thing; the split says which of them made it and which are in it,
             * without turning one credit into its own section.
             */}
            <div className="cast-people">
              {authors.names.length > 0 && (
                <div className="authorship">
                  <span className="authorship-role">
                    {t(
                      `title.${authors.role === "creator" ? "createdBy" : "directedBy"}`,
                    )}
                  </span>
                  <ul className="author-list" role="list">
                    {authors.names.map((name, i) => (
                      <li key={name}>
                        <Portrait src={authors.photos[i] ?? null} alt="" />
                        <span className="author-name">{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="cast-starring">
                <h3 className="cast-subhead">{t("title.starring")}</h3>
                {/* Ten, then the rest behind a disclosure. Every credit is still in
                the markup — see the component for why that matters. */}
                <Collapsible
                  hidden={cast.length - CAST_SHOWN}
                  label={t("title.showMore", { n: cast.length - CAST_SHOWN })}
                >
                  <CastViewer
                    items={cast.map((c) => {
                      const id = characterIdForCredit(c, inThis);
                      return {
                        actor: c.actor,
                        character: c.character,
                        photo: c.actorPhoto,
                        href: id ? `/${locale}/characters/${id}` : null,
                      };
                    })}
                  >
                    <ul
                      className="cast-rail"
                      role="list"
                      data-shown={CAST_SHOWN}
                    >
                      {cast.map((c, i) => (
                        <li
                          key={`${c.actor}-${c.character}`}
                          className="cast-credit"
                        >
                          {/* A press opens the photo large, with the way on to the
                          character inside (cast-viewer.tsx). */}
                          <button
                            type="button"
                            className="cast-link"
                            data-cast={i}
                            aria-haspopup="dialog"
                          >
                            <Portrait src={c.actorPhoto} alt="" />
                            <span className="cast-actor">{c.actor}</span>
                            <span className="cast-character">
                              {c.character}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </CastViewer>
                </Collapsible>
              </div>
            </div>
            {hasReveals && (
              <Reveals
                id={target.id}
                locale={locale}
                variant="cast"
                labels={{
                  show: t("characters.revealCastShow"),
                  hint: t("characters.revealHint"),
                  loading: t("shield.loading"),
                  heading: t("characters.revealCastHeading"),
                  line: "{x}",
                }}
              />
            )}
          </section>
        )}

        {/**
         * THE EPISODES — a still and a name each, which is what a season IS.
         *
         * The page said "9 episodes, 5h 47m" and stopped. That is a receipt, not
         * a look at the thing: it tells you what a season costs and nothing about
         * what is in it. Every streaming service shows this list because it is
         * the only view that answers "what am I actually about to watch".
         *
         * NO SYNOPSES, deliberately. An episode overview is a spoiler with a
         * title on it, and this whole site is built on refusing those — the
         * title lines are spoiler-safe by rule and the shield exists for the rest.
         * A still and a name say what an episode is without saying what happens.
         *
         * Collapsed past ten, the same as the cast and the trailers, because a
         * seven-season node would otherwise bury everything under it.
         */}
        {episodes.length > 0 && (
          <section className="title-section" aria-labelledby="eps-heading">
            <h2 id="eps-heading">
              {t("title.episodes", { n: episodes.length })}
            </h2>
            {/* Ten, then the rest behind the same disclosure the cast uses —
                every episode stays in the markup, and CSS hides the overflow. */}
            <Collapsible
              hidden={episodes.length - EPISODES_SHOWN}
              label={t("title.showMore", {
                n: episodes.length - EPISODES_SHOWN,
              })}
            >
              <ol
                className="episode-grid"
                role="list"
                data-shown={EPISODES_SHOWN}
              >
                {episodes.map((ep) => (
                  <li key={`${ep.season}x${ep.number}`}>
                    <span className="episode-still">
                      {ep.still ? (
                        /**
                         * `unoptimized`, like every other image here — this one
                         * was missed when the rest moved off Vercel's optimiser,
                         * so all 1,934 episode stills kept requesting a quota
                         * that was already spent and rendered as nothing.
                         *
                         * And NOT through `remoteSrc`: that maps a TMDB path
                         * onto the POSTER width ladder, which would ask for
                         * w342. Stills are published at w92/w185/w300/original
                         * and a poster width 404s on them. w300 is already the
                         * right size, so the URL is used as written — `exact`.
                         */
                        <SafeImage
                          sources={imageSources(
                            `https://image.tmdb.org/t/p/w300${ep.still}`,
                            300,
                            [],
                            {
                              exact: true,
                            },
                          )}
                          fallback={
                            <span
                              className="episode-still-empty"
                              aria-hidden="true"
                            />
                          }
                          alt=""
                          width={300}
                          height={169}
                          sizes="(max-width: 48rem) 45vw, 220px"
                          loading="lazy"
                        />
                      ) : (
                        <span
                          className="episode-still-empty"
                          aria-hidden="true"
                        />
                      )}
                      <span className="episode-number tabular">
                        {ep.season}×{ep.number}
                      </span>
                    </span>
                    <span className="episode-name">{ep.name}</span>
                    {/* Minutes, and only where TMDB actually has them. A missing
                        runtime prints nothing rather than the show average, which
                        would look like a fact and be a guess.

                        NOT `tabular` — see the note on the runtime above. That
                        class is Plex Mono, which has no Arabic coverage, and a
                        formatted runtime is a phrase, not a digit column. */}
                    {ep.runtime !== null && (
                      <span className="episode-runtime">
                        <bdi>{formatRuntimeIntl(ep.runtime, msg)}</bdi>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </Collapsible>
          </section>
        )}

        {/* Characters, linked. The title page and the character page read the
            same relation from two directions, and C16 asserts they agree. */}
        {(inThis.length > 0 || hasReveals) && (
          <section className="title-section" aria-labelledby="chars-heading">
            <h2 id="chars-heading">{t("characters.inThisTitle")}</h2>
            {/* Circular, overlapping, and each one lifts clear of the row on
                hover. A rank of faces reads as a cast in a way a row of text
                chips never did. */}
            <ul className="face-stack" role="list">
              {inThis.map((c) => (
                <li key={c.id}>
                  <Link
                    className="face-stack-item"
                    href={`/${locale}/characters/${c.id}`}
                  >
                    {/* THE ONE PLACE THE SPLIT BELONGS. On a project page the question
                        is "who is in this", and for No Way Home the answer is three
                        Peter Parkers whose names are near-identical. A half-and-half
                        frame separates them at a glance, which is the only place that
                        distinction has to be made instantly. */}
                    {c.performerOf ? (
                      <SplitAvatar
                        characterSrc={
                          characterOf(c.performerOf.character)?.image ?? null
                        }
                        actorSrc={c.image}
                        name={locale === "ar" ? c.nameAr : c.nameEn}
                      />
                    ) : (
                      <Avatar
                        src={c.image}
                        name={locale === "ar" ? c.nameAr : c.nameEn}
                      />
                    )}
                    <span className="face-stack-name">
                      {locale === "ar" ? c.nameAr : c.nameEn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {hasReveals && (
              <Reveals
                id={target.id}
                locale={locale}
                variant="characters"
                labels={{
                  show: t("characters.revealShow"),
                  hint: t("characters.revealHint"),
                  loading: t("shield.loading"),
                  heading: t("characters.revealHeading"),
                  line: t("characters.revealPlayedBy", { actor: "{actor}" }),
                }}
              />
            )}
          </section>
        )}

        {gallery.length > 1 && (
          <section className="title-section" aria-labelledby="gallery-heading">
            <h2 id="gallery-heading">{t("title.gallery")}</h2>
            {/* Prose containing a number, not a data field: it reads
                "8 ملصقات" in Arabic. R21 again, third instance. */}
            <p className="section-lede section-count">
              {t("title.galleryCount", { n: gallery.length })}
            </p>
            <Gallery posters={gallery} title={target.titleEn} />
          </section>
        )}

        <WhereToWatch
          providers={providersGlobalOf(target.id)}
          tmdb={
            target.tmdbId && target.tmdbType
              ? { id: target.tmdbId, type: target.tmdbType }
              : null
          }
        />
      </div>
    </main>
  );
}

export const generateMetadata = social(
  baseMetadata,
  (p) => `/path/${p.slug}`,
  (p) => `/${p.locale}/path/${p.slug}/opengraph-image`,
);

/** What the two node colours on the thread mean. Decorative dots; the words
 *  carry it. */
function ThreadKey({ mcu, other }: { mcu: string; other: string }) {
  return (
    <p className="thread-key">
      <span className="thread-key-item">
        <span className="thread-key-dot" aria-hidden="true" />
        {mcu}
      </span>
      <span className="thread-key-item">
        <span
          className="thread-key-dot thread-key-dot-branch"
          aria-hidden="true"
        />
        {other}
      </span>
    </p>
  );
}
