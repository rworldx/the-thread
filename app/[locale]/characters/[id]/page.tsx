import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LOCALES } from "@/lib/locales";
import {
  allCharacters,
  characterOf,
  revealedAppearancesOf,
  screenCountOf,
} from "@/lib/characters";
import { Reveals, RevealedNames } from "@/app/components/reveals";
import { titles, posterOf } from "@/content/build";
import { Poster } from "@/app/components/poster";
import { Avatar } from "@/app/components/avatar";
import { Portrait } from "@/app/components/portrait";
import { Collapsible } from "@/app/components/collapsible";
import { CastViewer } from "@/app/components/cast-viewer";
import { ArrowIcon } from "@/app/components/icons";
import { BackLink } from "@/app/components/back-link";
import { PageJump, type ViewOption } from "@/app/components/page-jump";
import { ImageViewer } from "@/app/components/image-viewer";
import { imageSources } from "@/image-loader";
import type { RelationKind } from "@/content/character-schema";
import { social } from "@/lib/page-meta";
import { VersionPicker } from "@/app/components/version-picker";
import { RankLink } from "@/app/components/rank-link";
import { VERSION_GROUPS } from "@/content/character-versions";
import { VERSION_ONLY } from "@/content/version-only";
import {
  asVersion,
  baseIdOf,
  existingOf,
  seenFrom,
  switcherFor,
  variantsOf,
  versionOf,
  versionRank,
  revealedInForm,
  RANKED_COUNT,
  rankOf,
} from "@/lib/versions";

/**
 * ONE CHARACTER.
 *
 * The comparison worth holding while reading this: it is a photographer page,
 * not a database record. Portrait, name, and then a body of work presented as
 * images. If it reads like a row in a table, it is wrong.
 *
 * The appearances list is where the multiverse becomes visible, because it
 * carries WHO PLAYED THEM in each title. Three Peter Parkers and two Wolverines
 * stop being trivia and become something you can see.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    allCharacters.map((c) => ({ locale, id: c.id })),
  );
}

type Params = { params: Promise<{ locale: string; id: string }> };

async function baseMetadata({ params }: Params) {
  const { locale, id } = await params;
  const c = characterOf(id);
  if (!c) return { title: "Not found" };
  const ar = locale === "ar";
  return {
    title: ar ? c.nameAr : c.nameEn,
    description: ar ? c.origin.ar : c.origin.en,
  };
}

/**
 * `host` sits beside `variant` because they answer the same question — "is this
 * the same being as that one?" — with opposite answers, and a reader looking at
 * Jean Grey needs the Phoenix Force near the top, not below her team-mates.
 */
const KIND_ORDER: RelationKind[] = [
  "variant",
  "host",
  "love",
  "friend",
  "ally",
  "enemy",
  "family",
  "mentor",
  "student",
  "creator",
  "creation",
  "team",
];

/**
 * next-intl reads `.` as a namespace separator, so "S.H.I.E.L.D." cannot be a
 * key. Slugified, and the English value stays the source of truth in the
 * corpus: a value with no entry fails the build loudly rather than rendering
 * raw English on an Arabic page.
 */
const slug = (x: string) =>
  x
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default async function CharacterPage({ params }: Params) {
  const { locale, id } = await params;
  return renderCharacter(locale, id);
}

/**
 * THE PAGE, for a character or for one of its versions. A version is the same
 * page turned into that form (see content/character-versions.ts): its art,
 * name, abilities, origin and rank, and only the titles it is on screen in.
 */
export async function renderCharacter(
  locale: string,
  id: string,
  versionSlug?: string,
  menuBase?: string,
) {
  /* A record-linked form (the Hulk's Maestro) is that record's own page, at
     the base's address so the menu around it stays the base's. */
  const existing = versionSlug ? existingOf(id, versionSlug) : null;
  if (existing) return renderCharacter(locale, existing, undefined, id);
  const base = characterOf(id);
  if (!base) notFound();
  const version = versionSlug ? versionOf(id, versionSlug) : null;
  if (versionSlug && !version) notFound();
  const c = version ? asVersion(base, version) : base;
  const rank = version ? versionRank(version) : rankOf(c.id);
  const surprises = version ? revealedInForm(base.id, version) : revealedAppearancesOf(c.id);
  const screenCount = version ? c.appearances.length + surprises.length : screenCountOf(c);
  const switcher = switcherFor(locale, id, versionSlug, menuBase);
  /* Sam Wilson opened from Steve Rogers's menu still has a menu of his own. */
  const ownMenu = menuBase && menuBase !== id ? switcherFor(locale, id) : null;
  const own = ownMenu?.[0]!.current ? ownMenu : null;
  const menu = switcher && seenFrom(switcher, own);
  const anchor = version
    ? characterOf(
        "above" in version.placement ? version.placement.above : version.placement.below,
      )
    : undefined;
  setRequestLocale(locale);
  const t = await getTranslations();
  const ar = locale === "ar";

  const byId = new Map(titles.map((x) => [x.id, x]));
  /** Who played them, per title. Several entries for one title is the point. */
  const playedIn = new Map<string, { actor: string; voice: boolean }[]>();
  for (const p of c.portrayals) {
    playedIn.set(p.titleId, [
      ...(playedIn.get(p.titleId) ?? []),
      { actor: p.actor, voice: p.voice },
    ]);
  }
  /* Which titles each actor only VOICED, for the faces' rows. */
  const voiced = new Set(
    c.portrayals.filter((p) => p.voice).map((p) => `${p.actor}|${p.titleId}`),
  );
  const faceMode = (actor: string, ids: string[]) => {
    const v = ids.filter((id) => voiced.has(`${actor}|${id}`)).length;
    return (v === 0 ? "live" : v === ids.length ? "voice" : "both") as
      "live" | "voice" | "both";
  };

  /** Slash forms are join keys, not names. So is the character's own name. */
  const displayAliases = c.aliases.filter(
    (a) => !a.includes("/") && a !== c.nameEn,
  );

  /**
   * Distinct actors, most credits first. Deduplicated because one credit can
   * name the character twice ("Peter Parker / Spider-Man") and because a run of
   * films is one performance, not eight.
   */
  const faces = [
    ...c.portrayals
      .reduce((acc, p) => {
        const prev = acc.get(p.actor);
        acc.set(p.actor, {
          actor: p.actor,
          photo: prev?.photo ?? p.actorPhoto,
          count: (prev?.count ?? 0) + 1,
          titleIds: [...(prev?.titleIds ?? []), p.titleId],
        });
        return acc;
      }, new Map<string, { actor: string; photo: string | null; count: number; titleIds: string[] }>())
      .values(),
  ].sort((a, b) => b.count - a.count);

  /* The variants of its menu, then any other the record names (Miles Morales
     has no place in Spider-Man's menu). A record in both is listed once. */
  const variants = variantsOf(own ?? switcher).map((s) => ({
    id: s.key || s.base,
    href: s.href,
    nameEn: s.nameEn,
    nameAr: s.nameAr,
    image: s.image,
  }));
  const fromMenu = new Set(variants.map((v) => v.id));
  const grouped = KIND_ORDER.map((kind) => {
    const own = c.related
      .filter((r) => r.kind === kind && !(kind === "variant" && fromMenu.has(r.id)))
      .map((r) => characterOf(r.id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .map((x) => ({ ...x, href: `/${locale}/characters/${x.id}` }));
    return { kind, items: kind === "variant" ? [...variants, ...own] : own };
  }).filter((g) => g.items.length > 0);

  /* Only the lists this character has. A tab that opens on nothing is a
     dead end; with one list left there is no bar at all. */
  const tabs: ViewOption[] = [
    { id: "panel-appears", label: t("characters.tab_.appears") },
    ...(faces.length > 1
      ? [{ id: "panel-faces", label: t("characters.tab_.faces") }]
      : []),
    ...(grouped.length > 0
      ? [{ id: "panel-related", label: t("characters.tab_.related") }]
      : []),
  ];
  /* CONNECTIONS, ONE GROUP AT A TIME. Under the tab, the same second row
     the order's views use on a title: All, then each group. "All" is every
     group at once; a group shows alone. */
  const groupViews: ViewOption[] =
    grouped.length > 1
      ? [
          {
            id: "rel-all",
            label: t("characters.kindAll"),
            shows: grouped.map((g) => `rel-${g.kind}`),
          },
          ...grouped.map((g) => ({
            id: `rel-${g.kind}`,
            label: t(`characters.kind.${g.kind}`),
          })),
        ]
      : [];
  /* Server render: the first panel shows; `until-found` keeps the rest
     reachable by find-in-page, which opens the tab it lands in. */
  const panel = (id: string) => ({
    id,
    role: tabs.length > 1 ? "tabpanel" : undefined,
    "aria-labelledby": tabs.length > 1 ? `${id}-tab` : undefined,
    ...(tabs.length > 1 && id !== tabs[0]!.id
      ? { hidden: "until-found" as unknown as boolean }
      : {}),
  });

  return (
    <main id="main" tabIndex={-1} className="character-page">
      <p className="back-link">
        <BackLink href={`/${locale}/characters`}>
          <ArrowIcon back /> {t("characters.backToAll")}
        </BackLink>
      </p>

      {/**
       * THE SAME HERO AS A TITLE'S PAGE.
       *
       * The art where the poster stands, the role as the lead-in above the name (as
       * "Your path to" is on a title), and the origin as the hook under it.
       * One layout for both kinds of page, so moving between a film and
       * its people does not feel like changing sites.
       */}
      <header className="title-hero char-hero">
        {/* The ONE priority image on this page, and it is the CHARACTER. */}
        {/* A press opens the art large. */}
        {c.image ? (
          <ImageViewer
            className="hero-art"
            sources={largeArt(c.image)}
            alt={ar ? c.nameAr : c.nameEn}
            width={780}
            height={1170}
          >
            <Avatar src={c.image} name={ar ? c.nameAr : c.nameEn} priority />
          </ImageViewer>
        ) : (
          <div className="hero-art">
            <Avatar src={c.image} name={ar ? c.nameAr : c.nameEn} priority />
          </div>
        )}

        <div className="title-hero-body">
          <h1 className="title-hero-h1">
            <span
              className="title-hero-lead char-role"
              data-category={c.category}
            >
              {t(`characters.category_.${c.category}`)}
            </span>{" "}
            <bdi lang={ar ? "ar" : "en"} className="title-hero-name">
              {ar ? c.nameAr : c.nameEn}
            </bdi>
          </h1>
          {/* The other-language name, and VERSIONS beside it as a small
              chip: a character with forms gets no extra row, so every
              character page keeps the same shape. Each form is a page. */}
          <div className="panel-title-ar char-alt-row">
            <bdi lang={ar ? "en" : "ar"}>{ar ? c.nameEn : c.nameAr}</bdi>
            {menu && (
              <VersionPicker
                label={t("characters.versions")}
                count={t("characters.versionCount", { n: menu.length })}
                rankLabel={t("characters.versionRank", { n: "{n}" })}
                groups={VERSION_GROUPS.map((g) => ({
                  id: g,
                  name: t(`characters.versionGroup.${g}`),
                  note: t(`characters.versionGroupNote.${g}`),
                }))}
                lang={ar ? "ar" : "en"}
                items={menu.map((s) => ({
                  key: s.key,
                  base: s.base,
                  group: s.group,
                  href: s.href,
                  name: ar ? s.nameAr : s.nameEn,
                  image: s.image,
                  rank: s.rank,
                  current: s.current,
                  record: s.record,
                  person: s.person,
                }))}
              />
            )}
          </div>
          <p className="spoiler-safe char-origin">
            {ar ? c.origin.ar : c.origin.en}
          </p>

          <dl className="char-facts">
            {/* Species and affiliation are a FINITE set, so they go through a
                lookup rather than rendering raw English on an Arabic page. The
                key is the English value, which keeps the corpus readable and
                means a new value fails I2 loudly instead of leaking. */}
            {/**
             * THE ROLE, which this page did not print at all.
             *
             * `category` is on every record and was rendering nowhere — the
             * corpus knew a character was an anti-villain and the page could
             * not say so. It goes first because "is this a hero" is the
             * question a reader has before "what species is this".
             */}
            {c.species && (
              <div>
                <dt>{t("characters.species")}</dt>
                <dd>{t(`characters.species_.${slug(c.species)}`)}</dd>
              </div>
            )}
            {c.affiliation.length > 0 && (
              <div>
                <dt>{t("characters.affiliation")}</dt>
                <dd>
                  {/* "X-Men: Fox films" is a filter's label for one lineup; the
                      page already names the team. */}
                  {c.affiliation
                    .filter((a) => !a.includes(": "))
                    .map((a) => t(`characters.affiliation_.${slug(a)}`))
                    .join(ar ? "، " : ", ")}
                </dd>
              </div>
            )}
            {/* DISPLAY aliases only. The list doubles as the join key against
                TMDB credits, so it holds slash forms like
                "Peter Parker / Spider-Man" that exist to match a credit string
                and read as machinery on a page. */}
            {displayAliases.length > 0 && (
              <div>
                <dt>{t("characters.aliases")}</dt>
                <dd>
                  <bdi lang="en">
                    {displayAliases.slice(0, 4).join(ar ? "، " : ", ")}
                    {!version && c.spoilerNames.length > 0 && (
                      <RevealedNames id={c.id} separator={ar ? "، " : ", "} />
                    )}
                  </bdi>
                </dd>
              </div>
            )}
            {/* THE RANK, a row of the sheet like every other fact, and only
                for someone who has one. Marvel's own published scale, never a
                power score invented here. The whole scale as a thread of six
                named nodes, lowest first, with this one's node lit. */}
            {/* WHERE THIS ONE SITS in the site's power ranking, the same
                number the Strongest sort uses. A version shows the place
                that form would take. */}
            <div className="char-power-rank">
              <dt>{t("characters.powerRank")}</dt>
              <dd>
                <RankLink
                  locale={locale}
                  form={Boolean(version) || VERSION_ONLY.has(id)}
                  card={
                    version
                      ? `${id}/${version.slug}`
                      : VERSION_ONLY.has(id)
                        ? `${baseIdOf(id)}/${id}`
                        : id
                  }
                >
                  {t("characters.powerRankValue", { n: rank, total: RANKED_COUNT })}
                  {/* A version's number is a slot beside someone, and two
                      forms can share it: the neighbour says which side. */}
                  {version && anchor && (
                    <>
                      {" · "}
                      {t(
                        "above" in version.placement
                          ? "characters.versionAbove"
                          : "characters.versionBelow",
                        { name: ar ? anchor.nameAr : anchor.nameEn },
                      )}
                    </>
                  )}
                </RankLink>
              </dd>
            </div>
            {c.mutantClass && (
              <div className="char-rank" data-class={c.mutantClass}>
                <dt>{t("characters.mutantClass")}</dt>
                <dd>
                  {/* The word once, on its node. Screen readers get it here
                      instead of six names in a row. */}
                  <span className="sr-only">
                    {t(`characters.mutantClass_.${c.mutantClass}`)}
                  </span>
                  <ol className="rank-thread" aria-hidden="true">
                    {RANKS.map((r) => (
                      <li
                        key={r}
                        data-here={r === c.mutantClass ? "" : undefined}
                      >
                        {t(`characters.mutantClass_.${r}`)}
                      </li>
                    ))}
                  </ol>
                </dd>
              </div>
            )}
            {/* Symbiotes: Marvel's own word for how one came to exist. Words,
                not a ladder, so no scale. */}
            {c.symbioteClass && (
              <div className="char-rank">
                <dt>{t("characters.symbioteClass")}</dt>
                <dd>
                  <strong>
                    {t(`characters.symbioteClass_.${c.symbioteClass}`)}
                  </strong>
                </dd>
              </div>
            )}
          </dl>

          <section className="char-powers" aria-labelledby="powers-heading">
            <h2 id="powers-heading">{t("characters.powers")}</h2>
            {/* A LIST, NOT CHIPS. Bordered pills of whole sentences read as
                buttons nobody could press. Each ability is a line on the thread
                instead: a node, then the words. */}
            <ul className="power-list" role="list">
              {c.powers.map((p) => (
                <li key={p.en}>{ar ? p.ar : p.en}</li>
              ))}
            </ul>
          </section>
        </div>
      </header>

      {/**
       * THE REST, ONE TAB AT A TIME.
       *
       * Who this is lives in the hero. What is left is three lists, and as
       * one scroll they were three walls of pictures: Iron Man ran to six
       * thousand pixels on a phone. The same bar as a title's page holds
       * them, stuck under the header, so moving between a film and its
       * people works the same way. Every panel is still in the HTML.
       */}
      {tabs.length > 1 && (
        <PageJump
          tabs={tabs}
          items={[]}
          label={t("jump.label")}
        topLabel={t("jump.toTop")}
          views={groupViews.map((x) => x.id).filter((id) => id !== "rel-all")}
          defaultView={groupViews.length > 1 ? "rel-all" : ""}
          viewOptions={groupViews.length > 1 ? groupViews : undefined}
          viewLabel={t("characters.related")}
          viewsFor="panel-related"
          here={{
            name: ar ? c.nameAr : c.nameEn,
            lang: ar ? "ar" : "en",
            image: c.image ? imageSources(c.image, 92) : undefined,
          }}
        />
      )}

      <div {...panel("panel-appears")}>
        <section className="char-section" aria-labelledby="appears-heading">
          <h2 id="appears-heading">{t("characters.appearsIn")}</h2>
          {/**
           * NOT YET ON SCREEN is an answer, and an empty list is not.
           *
           * Twenty-one of these people have never been credited in any of the
           * 167 titles here — Eternity, the Living Tribunal, Mister Sinister,
           * the Beyonder. They have pages because a reader looking one up
           * deserves better than "no results", and this is the line that makes
           * the page honest rather than broken-looking: the count is zero
           * because they have not been cast, not because the data is missing.
           */}
          {c.appearances.length === 0 ? (
            <p className="char-offscreen">
              {/* "Not on screen yet" would be false for a character who is only
                ever a surprise, and the true reason would spoil it. */}
              {version
                ? t("characters.notInThisForm")
                : surprises.length > 0
                ? t("characters.notAnnounced")
                : t("characters.notOnScreen", { n: titles.length })}
            </p>
          ) : null}
          {/* Surprises are in the number and never named; see screenCountOf. */}
          {screenCount > 0 && (
            <p className="char-count tabular">
              {t("characters.appearanceCount", { n: screenCount })}
            </p>
          )}
          {/* An ORDERED list, because release order is the information. Two
            rows shown, the rest behind "Show all": the same cut as the cast
            and the trailers on a title page (.appearance-fold), and Iron Man
            is in twenty-eight. */}
          <Collapsible
            className="appearance-fold"
            hidden={c.appearances.length - 6}
            label={t("title.showAll", { n: c.appearances.length })}
            openLabel={t("title.showFewer")}
          >
            <ol className="appearance-grid" role="list">
              {c.appearances.map((titleId) => {
                const title = byId.get(titleId);
                if (!title) return null;
                const actors = playedIn.get(titleId) ?? [];
                return (
                  <li key={titleId}>
                    <Link
                      href={`/${locale}/path/${titleId}`}
                      className="appearance"
                    >
                      <Poster
                        title={title}
                        posterPath={posterOf(titleId)}
                        size="grid"
                        locale={locale}
                      />
                      <span className="appearance-title">
                        {ar ? (
                          <bdi lang="ar">{title.titleAr}</bdi>
                        ) : (
                          <bdi lang="en">{title.titleEn}</bdi>
                        )}
                      </span>
                      <span className="appearance-year tabular">
                        {title.releaseDate.slice(0, 4)}
                      </span>
                      {/* Several actors for one title is a variant, and it is the
                      reason this page exists rather than a list of titles. */}
                      {actors.map((a) => (
                        <span key={a.actor} className="appearance-actor">
                          {t(
                            a.voice
                              ? "characters.voicedBy"
                              : "characters.playedBy",
                            { actor: a.actor },
                          )}
                        </span>
                      ))}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </Collapsible>
          {/* Only the fact that there are some reaches the HTML. */}
          {surprises.length > 0 && (
            <Reveals
              id={version ? `${base.id}/${version.slug}` : c.id}
              locale={locale}
              variant="titles"
              labels={{
                show: t("characters.revealTitlesShow"),
                hint: t("characters.revealTitlesHint"),
                loading: t("shield.loading"),
                heading: t("characters.revealHeading"),
                line: t("characters.playedBy", { actor: "{actor}" }),
              }}
            />
          )}
          <p className="char-note">{t("characters.artNote")}</p>
        </section>
      </div>

      {/* THE OTHER PICTURES OF THIS CHARACTER.
          Not more artwork: the FACES. Every distinct actor who has played them,
          with the title where. For Spider-Man that is three men; for Wolverine
          it is a voice actor and Hugh Jackman. A single avatar cannot say that,
          and it is the most interesting thing on the page. */}
      {faces.length > 1 && (
        <div {...panel("panel-faces")}>
          <section className="char-section" aria-labelledby="faces-heading">
            <h2 id="faces-heading">{t("characters.playedByHeading")}</h2>
            {/* A face opens large, as it does in a title's cast. */}
            <CastViewer
              items={faces.map((f) => ({
                actor: f.actor,
                character: t("characters.appearanceCount", { n: f.count }),
                photo: f.photo,
                href: null,
              }))}
            >
              {/**
               * FACES, AND WHAT EACH OF THEM PLAYED IT IN.
               *
               * The grid stays a grid of faces, two rows then "Show all". The
               * count under a name is the way in: "10 titles" opens a sheet of
               * those ten posters, release order, each a link. A native
               * popover, so it works before hydration, dismisses on Escape or
               * a press outside, and needs no script under this CSP.
               */}
              <Collapsible
                className="portrayal-fold"
                hidden={faces.length - 8}
                label={t("title.showAll", { n: faces.length })}
                openLabel={t("title.showFewer")}
              >
                <ul className="portrayal-grid" role="list">
                  {faces.map((f, i) => {
                    const mode = faceMode(f.actor, f.titleIds);
                    const sheet = `face-titles-${i}`;
                    const list = [...new Set(f.titleIds)]
                      .map((id) => byId.get(id))
                      .filter((x): x is NonNullable<typeof x> => Boolean(x))
                      .sort((x, y) =>
                        x.releaseDate.localeCompare(y.releaseDate),
                      );
                    return (
                      <li key={f.actor}>
                        <div className="face-card">
                          <button
                            type="button"
                            className="cast-link"
                            data-cast={i}
                            aria-haspopup="dialog"
                          >
                            <Portrait src={f.photo} alt="" name={f.actor} />
                            <span className="portrayal-actor">
                              <bdi>{f.actor}</bdi>
                            </span>
                          </button>
                          <button
                            type="button"
                            className="face-titles-open tabular"
                            popoverTarget={sheet}
                          >
                            {t("characters.appearanceCount", {
                              n: list.length,
                            })}
                            <svg
                              viewBox="0 0 16 16"
                              width="12"
                              height="12"
                              aria-hidden="true"
                            >
                              <path
                                d="M4 6l4 4 4-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                          <div
                            id={sheet}
                            popover="auto"
                            className="face-sheet"
                            role="dialog"
                            aria-labelledby={`${sheet}-name`}
                          >
                            <div className="face-sheet-head">
                              <Portrait src={f.photo} alt="" name={f.actor} />
                              <div className="face-sheet-who">
                                <p
                                  id={`${sheet}-name`}
                                  className="face-sheet-name"
                                >
                                  <bdi>{f.actor}</bdi>
                                </p>
                                <p className="face-sheet-meta">
                                  <span >
                                    {t("characters.appearanceCount", {
                                      n: list.length,
                                    })}
                                  </span>
                                  <ModeTag
                                    mode={mode}
                                    label={t(`characters.mode_.${mode}`)}
                                  />
                                </p>
                              </div>
                              <button
                                type="button"
                                className="face-sheet-close"
                                popoverTarget={sheet}
                                popoverTargetAction="hide"
                                aria-label={t("title.closeGallery")}
                              >
                                <svg
                                  viewBox="0 0 24 24"
                                  width="18"
                                  height="18"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M6 6l12 12M18 6L6 18"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </button>
                            </div>
                            <ol className="face-sheet-grid" role="list">
                              {list.map((x) => (
                                <li key={x.id}>
                                  <Link
                                    href={`/${locale}/path/${x.id}`}
                                    className="face-title"
                                  >
                                    {mode === "both" &&
                                      voiced.has(`${f.actor}|${x.id}`) && (
                                        <span
                                          className="face-title-voice"
                                          role="img"
                                          aria-label={t(
                                            "characters.mode_.voice",
                                          )}
                                        >
                                          <MicIcon />
                                        </span>
                                      )}
                                    <Poster
                                      title={x}
                                      posterPath={posterOf(x.id)}
                                      size="panel"
                                      locale={locale}
                                    />
                                    <span className="face-title-name">
                                      <bdi lang={ar ? "ar" : "en"}>
                                        {ar ? x.titleAr : x.titleEn}
                                      </bdi>
                                    </span>
                                    <span className="face-title-year tabular">
                                      {x.releaseDate.slice(0, 4)}
                                    </span>
                                    {/* In a mixed list only the exceptions
                                      carry a label: the voice roles. */}
                                  </Link>
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Collapsible>
            </CastViewer>
          </section>
        </div>
      )}

      {grouped.length > 0 && (
        <div {...panel("panel-related")}>
          <section className="char-section" aria-labelledby="related-heading">
            <h2 id="related-heading">{t("characters.related")}</h2>
            {grouped.map((g) => (
              <div key={g.kind} id={`rel-${g.kind}`} className="relation-group">
                <h3>{t(`characters.kind.${g.kind}`)}</h3>
                {/* Two rows a group, the rest behind "Show all": Iron Man has
                  twenty-one allies, which was seven rows of faces on a phone. */}
                <Collapsible
                  className="relation-fold"
                  hidden={g.items.length - 8}
                  label={t("title.showAll", { n: g.items.length })}
                  openLabel={t("title.showFewer")}
                >
                  <ul className="relation-list" role="list">
                    {g.items.map((r) => (
                      <li key={r.id}>
                        <Link
                          href={r.href}
                          className="relation"
                        >
                          <Avatar
                            src={r.image}
                            name={ar ? r.nameAr : r.nameEn}
                          />
                          <span>{ar ? r.nameAr : r.nameEn}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Collapsible>
              </div>
            ))}
          </section>
        </div>
      )}
    </main>
  );
}

/* The large art for the viewer. The superhero-api set publishes `lg` beside
   the `md` the page shows; the smaller one stays as the fallback. */
function largeArt(src: string): string[] {
  const lg = src.replace("/api/images/md/", "/api/images/lg/");
  return imageSources(lg, 780, lg === src ? [] : [src]);
}

/* VOICE OR LIVE ACTION, as a mark and a word. A microphone for a voice
   role, a film camera for live action, both for someone who did both. The
   word is always there: an icon alone would be a puzzle. */
function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path
        d="M12 3.5a3 3 0 0 0-3 3V12a3 3 0 0 0 6 0V6.5a3 3 0 0 0-3-3ZM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path
        d="M3.5 7.5h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1ZM14.5 10.5l5-2.5v8l-5-2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ModeTag({
  mode,
  label,
}: {
  mode: "live" | "voice" | "both";
  label: string;
}) {
  return (
    <span className="mode-tag" data-mode={mode}>
      <span className="mode-tag-icons" aria-hidden="true">
        {mode !== "voice" && <CameraIcon />}
        {mode !== "live" && <MicIcon />}
      </span>
      {label}
    </span>
  );
}

export const generateMetadata = social(
  baseMetadata,
  (p) => `/characters/${p.id}`,
);

/* The mutant scale, lowest first: the order the thread under a class reads. */
const RANKS = ["epsilon", "delta", "gamma", "beta", "alpha", "omega"] as const;
