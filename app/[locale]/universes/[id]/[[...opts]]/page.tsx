import { ThreadProgress, WatchedCheck, WatchedMark } from "@/app/components/watched";
import { HideWatched } from "@/app/components/hide-watched";
import { HandRail } from "@/app/components/hand-rail";
import { studioOf, UniverseName } from "@/app/components/universe-name";
import { IntentLink } from "@/app/components/intent-link";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { posterOf, ratingsOf } from "@/content/build";
import {
  collectionRoutes,
  hasStoryOrder,
  isCollection,
  membersOf,
  moreOf,
  orderedMembers,
  type Collection,
  type Order,
  type View,
} from "@/lib/collections";
import { isReleased } from "@/lib/saga";
import { formatRuntimeIntl } from "@/lib/runtime";
import { seasonLabel, totalRuntime } from "@/lib/describe";
import { uiMessages, type UiMessages } from "@/lib/ui-messages";
import { LOCALES } from "@/lib/locales";
import { Poster } from "@/app/components/poster";
import { SagaTimeline } from "@/app/components/saga-timeline";
import { ArrowIcon } from "@/app/components/icons";
import { BackLink } from "@/app/components/back-link";
import type { TitleSource } from "@/content/schema";
import { social } from "@/lib/page-meta";
import { SoonSlip, soonOf } from "@/app/components/soon-slip";

/**
 * ONE COLLECTION, TWO ORDERS, TWO VIEWS.
 *
 * Four pages per door and eight doors, and every one of them prerendered. The
 * order and the view are SEGMENTS rather than query parameters, because
 * `searchParams` silently opts a route out of static generation — the first
 * version of the universe page emitted no HTML at all while the build still
 * reported success.
 *
 * URL shape, with both segments optional so the bare door works:
 *
 *   /universes/mcu                     release, posters
 *   /universes/mcu/story               story, posters
 *   /universes/mcu/release/timeline    release, timeline
 *
 * RELEASE IS ALWAYS THE DEFAULT, and that is a content decision rather than an
 * alphabetical accident: a chronological order puts post-credit scenes before
 * the films they set up, so the ordering itself delivers the spoiler. Anyone
 * who switches is told exactly that, once, in a notice they cannot miss.
 *
 * STORY ORDER ONLY WHERE THE FACTS EXIST. Four of the eight have a complete
 * `storyYear` or `storyRank`; the other four do not, and for those the toggle
 * is absent rather than half-populated. A list where a third of the titles have
 * no rank puts them in a lump at one end and looks like an answer.
 */

export const dynamicParams = false;

/**
 * RE-RENDERED DAILY, because what this page says depends on today's date.
 *
 * `isReleased` and `totalRuntime` compare release dates against "now", but a
 * statically generated page computes "now" once, at build time. So Avengers:
 * Doomsday would have kept its "upcoming" tag, and the runtime line kept
 * counting it as not out yet, until someone happened to redeploy. A day of
 * staleness on release day is fine; a frozen timeline is not.
 *
 * Daily, not hourly: release dates only move a page once a day, and hourly
 * regeneration of every page made this project use about 93% of the team's
 * Fast Origin Transfer and 95% of its ISR reads (Dec 2026, Hobby limits).
 */
export const revalidate = 86400;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    collectionRoutes().flatMap(({ id, order, view }) => {
      const opts: string[][] = [[order, view]];
      /* The short forms, so a hand-typed or shared URL resolves. `release` +
         `posters` is also reachable as the bare `/universes/mcu`. */
      if (view === "posters") opts.push([order]);
      if (view === "posters" && order === "release") opts.push([]);
      return opts.map((o) => ({ locale, id, opts: o }));
    }),
  );
}

type Params = { params: Promise<{ locale: string; id: string; opts?: string[] }> };

function readOpts(opts: string[] | undefined): { order: Order; view: View } {
  const given = opts ?? [];
  return {
    order: given.includes("story") ? "story" : "release",
    view: given.includes("timeline") ? "timeline" : "posters",
  };
}

async function baseMetadata({ params }: Params) {
  const { locale, id } = await params;
  if (!isCollection(id)) return { title: "Not found" };
  const t = await getTranslations({ locale });
  const studio = studioOf(id);
  const name = t("universes.name" + `.${id}`);
  return { title: studio ? `${name} (${t(`universes.studio.${studio}`)})` : name };
}

export default async function CollectionPage({ params }: Params) {
  const { locale, id, opts } = await params;
  if (!isCollection(id)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();
  const msg = uiMessages(t);

  const { view } = readOpts(opts);
  /* A story URL for a collection with no story data falls back rather than
     404ing: the data can arrive later and the link should keep working. */
  const order: Order = readOpts(opts).order === "story" && hasStoryOrder(id) ? "story" : "release";
  const list = orderedMembers(id, order);
  const more = moreOf(id);
  const rest = more.flatMap((g) => g.list);
  /* One from each universe first: two seasons of I Am Groot share a poster. */
  const peek = [...new Set([...more.map((g) => g.list[0]!), ...rest])].slice(0, 3);
  const base = `/${locale}/universes/${id}`;
  const Back = id === "mcu" ? Link : BackLink;
  const href = (o: Order, v: View) => (o === "release" && v === "posters" ? base : `${base}/${o}/${v}`);

  return (
    <main id="main" tabIndex={-1}>
      {/* The MCU is also in the top bar, so most readers did not come from the
          index. BackLink would send them to whatever page they were on; a plain
          link always goes where the words say. */}
      <p className="back-link">
        <Back href={`/${locale}/universes`}>
          <ArrowIcon back /> {t("universes.backToAll")}
        </Back>
      </p>

      <header className="page-head">
        <h1>
          <UniverseName id={id} t={t} />
        </h1>
        <p className="page-lede">{t(`universes.bridge.${id}`)}</p>
        <p className="page-meta">
          <bdi>
            {t("universe.count", { n: list.length, runtime: totalRuntime(list, msg) })}
          </bdi>
        </p>
      </header>

      <div className="collection-controls">
        {/**
         * TWO CONTROLS, TWO QUESTIONS. "In what order" and "shown how" are
         * independent, so they are two groups rather than four buttons in a
         * row — picking Timeline must not silently reset the order.
         */}
        {hasStoryOrder(id) && (
          <nav className="seg" aria-label={t("universes.orderLabel")}>
            <Link href={href("release", view)} aria-current={order === "release" ? "page" : undefined}>
              {t("universe.releaseToggle")}
            </Link>
            <Link href={href("story", view)} aria-current={order === "story" ? "page" : undefined}>
              {t("universe.storyToggle")}
            </Link>
          </nav>
        )}
        <nav className="seg" aria-label={t("universes.viewLabel")}>
          <Link href={href(order, "posters")} aria-current={view === "posters" ? "page" : undefined}>
            {t("universes.viewPosters")}
          </Link>
          <Link href={href(order, "timeline")} aria-current={view === "timeline" ? "page" : undefined}>
            {t("universes.viewTimeline")}
          </Link>
        </nav>
      </div>

      {/**
       * THE SPOILER NOTICE, and it only appears on the order that earns it.
       *
       * Story order is not a neutral re-sort. It puts Captain Marvel in 1995
       * and the first Iron Man after it, which means a viewer meets the
       * post-credits reveal before the film it was written to sell. Saying so
       * once, in a `note` role, is the difference between a feature and a
       * trap. It is NOT a dismissible banner: a warning you can turn off is a
       * warning nobody who needed it will read.
       */}
      {order === "story" && (
        <p className="spoiler-notice" role="note">
          <strong>{t("universes.spoilerTitle")}</strong> {t("universes.spoilerBody")}
        </p>
      )}

      {/**
       * THE MCU'S RELEASE TIMELINE IS THE SAGA TIMELINE.
       *
       * This is what /order used to be, and folding it in here rather than
       * keeping a second page for it is the whole point of the change: the MCU
       * is one of the eight collections and it gets the same two orders and the
       * same two views as the other seven. It just happens to have something
       * none of the others do — published sagas and phases — so its release
       * timeline draws those as markers on the spine.
       *
       * It also carries the watched checkboxes and the progress fill up the
       * rail. That feature has silently lost its only page once before, when
       * release order stopped being a thread, and it is not losing it again to
       * a route deletion.
       *
       * Story order gets the plain timeline, because a chronological list cuts
       * straight across the phase boundaries: phase markers on a list that
       * jumps 1943 → 1964 → 1995 → 2010 would be drawing the wrong structure.
       */}
      {view === "timeline" ? (
        id === "mcu" && order === "release" ? (
          <SagaTimeline locale={locale} msg={msg} />
        ) : (
          <CollectionTimeline list={list} order={order} locale={locale} m={msg} />
        )
      ) : (
        <PosterGrid list={list} locale={locale} m={msg} />
      )}

      {/* Not numbered: these are not next in this list, they are in others. */}
      {more.length > 0 && (
        <details className="collapsible-more collection-more">
          {/* Three of the posters inside, so it shows what it holds: a reader
              looking for First Steps sees First Steps before pressing. */}
          <summary>
            <span className="more-peek" aria-hidden="true">
              {peek.map((x) => (
                <Poster key={x.id} title={x} posterPath={posterOf(x.id)} size="panel" locale={locale} />
              ))}
            </span>
            <span className="more-words">
              <span className="more-name">{t(`universes.more.${id}`)}</span>
              <span className="more-count">
                {t(more.every((g) => g.from === "mcu") ? "universes.moreInMcu" : "universes.moreElsewhere", {
                  n: rest.length,
                })}
              </span>
            </span>
          </summary>
          {more.map((g) => (
            <section key={g.from} aria-labelledby={`more-${g.from}`}>
              <h2 id={`more-${g.from}`}>
                <UniverseName id={g.from} t={t} />
              </h2>
              <PosterGrid list={g.list} locale={locale} m={msg} numbered={false} />
            </section>
          ))}
        </details>
      )}
    </main>
  );
}

/**
 * THE POSTER VIEW — the default, because the posters are the product.
 *
 * An ordered list, and the number is printed: the whole value of this page over
 * /projects is that position 1 comes before position 2, and a grid with no
 * numbers throws that away.
 */
function PosterGrid({
  list,
  locale,
  m,
  numbered = true,
}: {
  list: TitleSource[];
  locale: string;
  m: UiMessages;
  numbered?: boolean;
}) {
  return (
    <ol className="collection-grid" role="list">
      {list.map((x, i) => {
        const released = isReleased(x);
        const rating = released ? ratingsOf(x.id).imdb : null;
        return (
          <li key={x.id}>
            <Link
              className="project-tile"
              href={`/${locale}/path/${x.id}`}
              data-soon={released ? undefined : "true"}
            >
              <span className="project-art poster-scrim">
                <Poster title={x} posterPath={posterOf(x.id)} size="grid" locale={locale} />
                {!released && (
                  <SoonSlip overlay label={m.upcoming} {...soonOf(x.releaseDate, locale, m)} />
                )}
                <WatchedMark id={x.id} />
                {numbered && (
                  <span className="tile-index tabular" aria-hidden="true">
                    {i + 1}
                  </span>
                )}
              </span>
              <span className="project-title">
                <bdi lang="en">{x.titleEn}</bdi>
              </span>
              <span className="project-meta">
                <span className="tabular">{x.releaseDate.slice(0, 4)}</span>
                {x.runtimeMin !== null && (
                  <span className="runtime">
                    <bdi>{formatRuntimeIntl(x.runtimeMin, m)}</bdi>
                  </span>
                )}
                {/* The rating moved off the poster: with the order number
                    already in one corner, two badges on every tile was noise. */}
                {rating && (
                  <span className="project-rating">
                    {"★"} {rating.score.toFixed(1)}
                  </span>
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * THE TIMELINE VIEW — the same list, on the spine.
 *
 * One rail for the whole page, one title left and one right, and the YEAR is
 * the marker. In story order the year printed is the in-universe one, because
 * printing the release year on a story-ordered list would make it look
 * scrambled: The First Avenger sitting second with "2011" beside it reads as a
 * bug rather than as 1943.
 */
function CollectionTimeline({
  list,
  order,
  locale,
  m,
}: {
  list: TitleSource[];
  order: Order;
  locale: string;
  m: UiMessages;
}) {
  const yearOf = (t: TitleSource) =>
    order === "story" && t.storyYear !== null
      ? t.storyYear < 0
        ? `${Math.abs(t.storyYear)} ${m.bce}`
        : String(t.storyYear)
      : t.releaseDate.slice(0, 4);

  return (
    <div className="saga-wrap">
      <HandRail className="thread-rail saga-rail" />
      <ThreadProgress items={list.map((x) => ({ id: x.id, runtimeMin: x.runtimeMin }))} />
      <HideWatched ids={list.map((x) => x.id)} />

      <ol className="phase-titles" role="list">
        {list.map((x, i) => {
          const released = isReleased(x);
          const rating = released ? ratingsOf(x.id).imdb : null;
          const seasons = seasonLabel(x, m);
          const year = yearOf(x);
          return (
            <li
              key={x.id}
              className="saga-row reveal-step"
              data-step={Math.min(i, 5)}
              data-unreleased={released ? undefined : "true"}
            >
              {(i === 0 || yearOf(list[i - 1]!) !== year) && (
                <span className="saga-year tabular" aria-hidden="true">
                  {year}
                </span>
              )}
              <div className="panel-card" data-soon={released ? undefined : "true"}>
                <Poster title={x} posterPath={posterOf(x.id)} size="panel" locale={locale} />
                <div className="panel-card-body">
                  <span className="panel-title">
                    <IntentLink href={`/${locale}/path/${x.id}`}>
                      <bdi lang="en">{x.titleEn}</bdi>
                    </IntentLink>
                  </span>
                  <span className="panel-title-ar">
                    <bdi lang="ar">{x.titleAr}</bdi>
                  </span>
                  {!released && (
                    <p className="panel-soon">
                      <SoonSlip label={m.upcoming} {...soonOf(x.releaseDate, locale, m)} />
                    </p>
                  )}
                  <p className="panel-meta">
                    {released || order === "story" ? (
                      <span className="tabular">{year}</span>
                    ) : null}
                    {seasons && <span>{seasons}</span>}
                    {x.runtimeMin !== null && (
                      <span className="runtime">
                        <bdi>{formatRuntimeIntl(x.runtimeMin, m)}</bdi>
                      </span>
                    )}
                    {rating && (
                      <span className="saga-score tabular">
                        {"★"} {rating.score.toFixed(1)}
                      </span>
                    )}
                  </p>
                  {/* The box was only on the MCU's timeline, so somebody
                      ticking their way through had nowhere to tick X-Men. */}
                  {released && (
                    <WatchedCheck
                      id={x.id}
                      title={locale === "ar" ? x.titleAr : x.titleEn}
                      showLabel
                    />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export const generateMetadata = social(baseMetadata, (p) => `/universes/${p.id}${p.opts?.length ? `/${p.opts.join("/")}` : ""}`);
