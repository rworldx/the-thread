import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeParams } from "@/lib/locales";
import { titles, posterOf, ratingsOf, genresOf , episodesOf } from "@/content/build";
import { releaseOrder } from "@/lib/graph";
import { formatRuntimeIntl } from "@/lib/runtime";
import { seasonLabel } from "@/lib/describe";
import { uiMessages } from "@/lib/ui-messages";
import { isReleased } from "@/lib/saga";
import { categoriesOf } from "@/lib/categories";
import { readerGenres } from "@/lib/genres";
import { soonOf } from "@/app/components/soon-slip";
import { ProjectBrowser, type ProjectCard } from "@/app/components/project-browser";
import { social } from "@/lib/page-meta";

/**
 * EVERY PROJECT, in release order, with four ways to cut it down.
 *
 * This route was `/universes`, and that was the wrong noun for a top-level
 * item: someone clicking it wants the things, not the seven buckets they sort
 * into. The buckets still explain something, on the rights page and on each
 * title, which is where they belong.
 *
 * CATEGORY IS NOT UNIVERSE, and the two are deliberately different fields. A
 * universe is who held the rights. A category is how someone thinks about what
 * they are about to watch, and those diverge: the Spider-Verse is three eras
 * under one studio, Fox held the X-Men and the Fantastic Four as two entirely
 * separate things, and "animated" cuts across every one of them.
 */

/** Once a day, so a title loses its "upcoming" slip on release day without a
    deploy. The same rule as the universe pages. */
export const revalidate = 86400;

export function generateStaticParams() {
  return localeParams();
}

async function baseMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return { title: t("metaTitle"), description: t("metaDescription", { n: titles.length }) };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const msg = uiMessages(t);

  const index: ProjectCard[] = releaseOrder(titles).map((x) => ({
    id: x.id,
    titleEn: x.titleEn,
    titleAr: x.titleAr,
    year: x.releaseDate.slice(0, 4),
    categories: categoriesOf(x),
    type: x.type,
    episodic: episodesOf(x.id).length > 0,
    genres: readerGenres(genresOf(x.id)),
    score: ratingsOf(x.id).imdb?.score ?? null,
    poster: posterOf(x.id),
    seasons: seasonLabel(x, msg) || null,
    runtime: x.runtimeMin !== null ? formatRuntimeIntl(x.runtimeMin, msg) : null,
    soon: isReleased(x)
      ? null
      : { label: msg.upcoming, ...soonOf(x.releaseDate, locale, msg) },
  }));

  return (
    <main id="main" tabIndex={-1} className="projects-page">
      <header className="page-head">
        <h1>{t("projects.heading")}</h1>
        <p className="page-lede">{t("projects.lede")}</p>
      </header>
      <ProjectBrowser index={index} locale={locale} />
    </main>
  );
}

export const generateMetadata = social(baseMetadata, (p) => "/projects");
