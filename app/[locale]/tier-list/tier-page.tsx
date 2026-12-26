import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { titles, posterOf } from "@/content/build";
import { releaseOrder } from "@/lib/graph";
import { isReleased } from "@/lib/saga";
import { categoriesOf, CATEGORY_ORDER } from "@/lib/categories";
import { shownCharacters } from "@/lib/characters";
import { versionEntries, versionFaces } from "@/lib/versions";
import { VERSION_ONLY } from "@/content/version-only";
import {
  TierMaker,
  type TierItem,
  type FilterGroup,
} from "@/app/components/tier-maker";
import { chipsOf, ONE_TEAM_ROW } from "@/lib/character-filters";
import { episodesOf } from "@/content/build";
import { LOCALES } from "@/lib/locales";

export type TierKind = "projects" | "characters";

/** The same four kinds the projects page sorts titles into. */
function kindOf(x: { id: string; type: string }): string {
  if (episodesOf(x.id).length > 0 || x.type === "series" || x.type === "season")
    return "series";
  if (x.type === "special") return "special";
  if (x.type === "short") return "oneshot";
  return "film";
}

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
export async function TierPage({
  locale,
  kind,
}: {
  locale: string;
  kind: TierKind;
}) {
  const t = await getTranslations();
  /* Every language's starting row names, so a board saved in one language
     shows the other's names until the reader renames a row. */
  const defaultRowSets = await Promise.all(
    LOCALES.map(async (l) =>
      (await getTranslations({ locale: l, namespace: "tiers" }))("defaultRows"),
    ),
  );
  const ar = locale === "ar";
  const faces = kind === "characters" ? versionFaces(locale) : {};

  /* Every version as a tile of its own, and where its own fame puts it among
     the characters, the same as on the characters page. */
  const entries =
    kind === "characters"
      ? versionEntries(shownCharacters.map((c) => c.id))
      : [];
  const place = new Map(shownCharacters.map((c, i) => [c.id, i]));
  for (const e of entries)
    if (e.form) place.set(`${e.base}/${e.key}`, e.fame);
    else if (VERSION_ONLY.has(e.key)) place.set(e.key, e.fame);
  const baseOf = new Map(shownCharacters.map((c) => [c.id, c]));
  const baseName = (id: string) =>
    `${baseOf.get(id)!.nameAr} ${baseOf.get(id)!.nameEn}`;
  const recordBase = new Map(entries.map((e) => [e.key, e.base]));
  /* The names a character's versions go by, minus the people in the same menu
     who have a tile of their own (Kate Bishop in Hawkeye's). */
  const formNames = new Map<string, string[]>();
  for (const { base, key, form } of entries) {
    const face = faces[base]?.[key];
    if (!face || face.person) continue;
    const aliases = form ? form.aliases : (baseOf.get(key)?.aliases ?? []);
    formNames.set(base, [
      ...new Set([...(formNames.get(base) ?? []), face.name, face.nameEn, ...aliases]),
    ]);
  }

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
              src: p
                ? p.startsWith("http")
                  ? p
                  : `https://image.tmdb.org/t/p/w185${p}`
                : null,
              /* Every chip this title answers to, prefixed by its group so a
                 category and a kind can never share an id. */
              tags: [
                ...categoriesOf(x).map((c) => `cat:${c}`),
                `kind:${kindOf(x)}`,
                `dec:${x.releaseDate.slice(0, 3)}0`,
              ],
              note: x.releaseDate.slice(0, 4),
            };
          })
      : [
          ...entries.flatMap(({ base, key, form }): TierItem[] => {
            const face = faces[base]?.[key];
            if (!form || !face) return [];
            return [
              {
                id: `${base}/${key}`,
                name: face.name,
                nameEn: face.nameEn,
                src: face.image,
                tags: chipsOf({ ...form, category: face.category }),
                note: null,
                version: "form",
                base,
                of: baseName(base),
                also: form.aliases,
              },
            ];
          }),
          ...shownCharacters
          /* A performance record is a second Spider-Man in the pool: rank the
             character, not each actor's turn in the suit. */
          .filter((c) => !c.performerOf)
          .map((c) => ({
            id: c.id,
            name: ar ? c.nameAr : c.nameEn,
            nameEn: c.nameEn,
            src: c.image,
            /* The characters page's own chips, worked out here once rather
               than shipped as rules to the browser. */
            tags: chipsOf({ ...c, spiderVerse: c.universe.includes("sony") }),
            note: null,
            /* Its forms, so the tile can wear the one the reader picked. */
            versions: faces[c.id],
            also: c.aliases,
            formNames: formNames.get(c.id),
            ...(VERSION_ONLY.has(c.id)
              ? {
                  version: "record" as const,
                  base: recordBase.get(c.id),
                  of: recordBase.has(c.id)
                    ? baseName(recordBase.get(c.id)!)
                    : undefined,
                }
              : {}),
          })),
        ].sort((a, b) => place.get(a.id)! - place.get(b.id)!);

  const present = new Set(items.flatMap((i) => i.tags));
  const keep = <T extends { id: string }>(chips: T[]) =>
    chips.filter((c) => present.has(c.id));

  const filters: FilterGroup[] =
    kind === "projects"
      ? [
          {
            id: "cat",
            label: t("projects.filter.category"),
            chips: keep(
              CATEGORY_ORDER.map((g) => ({
                id: `cat:${g}`,
                label: t(`projects.category.${g}`),
              })),
            ),
          },
          {
            id: "kind",
            label: t("projects.filter.kind"),
            chips: keep(
              (
                [
                  ["film", "kindFilm"],
                  ["series", "kindSeries"],
                  ["special", "kindSpecial"],
                  ["oneshot", "kindOneShot"],
                ] as const
              ).map(([k, m]) => ({
                id: `kind:${k}`,
                label: t(`projects.filter.${m}`),
              })),
            ),
          },
          {
            id: "dec",
            label: t("projects.filter.decade"),
            chips: keep(
              [
                ...new Set(
                  items.map((i) => i.tags.find((x) => x.startsWith("dec:"))!),
                ),
              ]
                .sort()
                .map((id) => ({
                  id,
                  label: t("tiers.decadeLabel", { d: id.slice(4) }),
                })),
            ),
          },
        ]
      : ONE_TEAM_ROW.map((g) => ({
          id: g.group,
          label: t(`characters.chipGroup.${g.group}`),
          chips: keep(
            g.chips
              .filter((c) => c.id !== "all")
              .map((c) => ({
                id: c.id,
                label: t(`characters.chip.${c.id}`),
                ...(c.parent
                  ? {
                      parent: c.parent,
                      parentLabel: t(`characters.chipGroup.${c.parent}`),
                    }
                  : {}),
              })),
          ),
        }));

  return (
    <main id="main" tabIndex={-1} className="tier-page">
      <header className="page-head">
        <h1>{t("tiers.heading")}</h1>
        <p className="page-lede">{t("tiers.lede")}</p>
      </header>
      <TierMaker
        key={kind}
        kind={kind}
        defaultRowSets={defaultRowSets}
        kindNav={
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
        }
        items={items}
        filters={filters.filter((f) => f.chips.length)}
        locale={locale}
      />
    </main>
  );
}
