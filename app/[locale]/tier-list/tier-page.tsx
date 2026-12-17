import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { titles, posterOf } from "@/content/build";
import { releaseOrder } from "@/lib/graph";
import { isReleased } from "@/lib/saga";
import { categoryOf, CATEGORY_ORDER } from "@/lib/categories";
import { shownCharacters } from "@/lib/characters";
import { TierMaker, type TierItem } from "@/app/components/tier-maker";

export type TierKind = "projects" | "characters";

const CHARACTER_GROUPS = ["hero", "villain", "antihero", "antivillain", "supporting"] as const;

/**
 * THE TIER LIST, for either thing a reader might rank.
 *
 * Two routes, one body. Projects live at /tier-list and characters at
 * /tier-list/characters, so each list has an address of its own — a reader
 * can bookmark the one they are working on and the switch between them is a
 * real link, with Cmd-click and the back button behaving as they should.
 *
 * ONLY RELEASED TITLES. A film nobody has seen yet has no place on a ranking
 * of what you thought of it, and leaving it in would put a poster in the pool
 * that every honest reader has to skip past.
 */
export async function TierPage({ locale, kind }: { locale: string; kind: TierKind }) {
  const t = await getTranslations();
  const ar = locale === "ar";

  const items: TierItem[] =
    kind === "projects"
      ? releaseOrder(titles)
          .filter((x) => isReleased(x))
          .map((x) => {
            const p = posterOf(x.id);
            return {
              id: x.id,
              name: ar ? x.titleAr : x.titleEn,
              nameEn: x.titleEn,
              src: p ? (p.startsWith("http") ? p : `https://image.tmdb.org/t/p/w185${p}`) : null,
              group: categoryOf(x),
              note: x.releaseDate.slice(0, 4),
            };
          })
      : shownCharacters
          /* A performance record is a second Spider-Man in the pool: rank the
             character, not each actor's turn in the suit. */
          .filter((c) => !c.performerOf)
          .map((c) => ({
            id: c.id,
            name: ar ? c.nameAr : c.nameEn,
            nameEn: c.nameEn,
            src: c.image,
            group: c.category,
            note: null,
          }));

  const present = new Set(items.map((i) => i.group));
  const groups =
    kind === "projects"
      ? CATEGORY_ORDER.filter((g) => present.has(g)).map((g) => ({
          id: g,
          label: t(`projects.category.${g}`),
        }))
      : CHARACTER_GROUPS.filter((g) => present.has(g)).map((g) => ({
          id: g,
          label: t(`characters.category_.${g}`),
        }));

  return (
    <main id="main" tabIndex={-1} className="tier-page">
      <header className="page-head">
        <h1>{t("tiers.heading")}</h1>
        <p className="page-lede">{t("tiers.lede")}</p>
      </header>
      <nav className="tier-kinds" aria-label={t("tiers.kind")}>
        <Link
          href={`/${locale}/tier-list`}
          aria-current={kind === "projects" ? "page" : undefined}
        >
          {t("tiers.kindProjects")}
        </Link>
        <Link
          href={`/${locale}/tier-list/characters`}
          aria-current={kind === "characters" ? "page" : undefined}
        >
          {t("tiers.kindCharacters")}
        </Link>
      </nav>
      <TierMaker key={kind} kind={kind} items={items} groups={groups} locale={locale} />
    </main>
  );
}
