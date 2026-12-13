import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { titles, byId, posterOf, postersOf, tintOf } from "@/content/build";
import { pathTo } from "@/lib/graph";
import { totalRuntime } from "@/lib/describe";
import { uiMessages } from "@/lib/ui-messages";
import { SITE_URL } from "@/lib/site-url";
import {
  arabicText,
  cardFonts,
  fetchImage,
  grainUri,
  GROUND_DEEP,
  groundStyle,
  markDataUri,
  siteHost,
  CARD,
  INK,
  INK_SOFT,
  RED,
  type TextImage,
} from "@/lib/og-card";

/**
 * THE CARD FOR ONE PATH: what a pasted link to /path/iron-man shows.
 *
 * The site card says what the site is. This one answers the question the
 * link was sent to answer, before anyone taps it: the poster, "What to watch
 * before Iron Man", the verdict ("Watch these 5 essentials first", and how
 * long that takes), and the line itself as a row of stations ending in the
 * title. Same ground, hairline and mark as the site card.
 *
 * MADE ON FIRST SHARE, NOT AT BUILD. There are two cards per title and each
 * needs its poster from TMDB; rendering all of them on every deploy would put
 * hundreds of downloads in the build for cards most people never request.
 * `generateStaticParams` returns nothing, so the first request renders the
 * card and the result is cached for a day (the verdict's runtime counts only
 * released titles, so it can change on a release date).
 */

export const size = CARD;
export const contentType = "image/png";
export const revalidate = 86400;

export function generateStaticParams() {
  return [];
}

const TMDB = "https://image.tmdb.org/t/p/w500";
const abs = (p: string) => (p.startsWith("http") ? p : `${TMDB}${p}`);

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const node = byId.get(slug);
  if (!node) notFound();
  const ar = locale === "ar";
  const t = await getTranslations({ locale });
  const msg = uiMessages(t);

  /* The same verdict the page leads with (app/[locale]/path/[slug]/page.tsx). */
  const minimum = pathTo(titles, slug, "minimum");
  const full = pathTo(titles, slug, "full");
  const before = minimum.slice(0, -1);
  const picked = new Set(node.essentials);
  const essentials = full.filter((x) => picked.has(x.id) && x.id !== slug);
  const hasEssentials =
    essentials.length > 0 && essentials.length < before.length;
  const list = hasEssentials ? essentials : before;
  const verdict =
    before.length === 0
      ? t("title.watchFirstNone")
      : hasEssentials
        ? t("title.watchEssentials", { n: essentials.length })
        : t("title.watchFirst", { n: before.length });
  const runtime = list.length > 0 ? totalRuntime(list, msg) : null;

  const name = ar ? node.titleAr : node.titleEn;
  const kicker = t("path.metaTitle", { title: "" }).trim();
  /* Arabic sets wider than Archivo at the same size, so it steps down sooner. */
  const titleSize = ar
    ? name.length <= 12
      ? 80
      : name.length <= 24
        ? 64
        : 52
    : name.length <= 16
      ? 88
      : name.length <= 28
        ? 72
        : 58;

  /* THE STATIONS ARE THE TITLES: up to MINI small posters of what comes
     first, in order, then a count of the rest. */
  const MINI = 6;
  const minis = list.length > MINI ? list.slice(0, MINI - 1) : list;
  const rest = list.length - minis.length;
  const footer = `${t("site.name")} · ${t("site.ogLabel")}`;

  const posterPath = posterOf(slug);
  const [poster, fonts, arabic, miniPosters] = await Promise.all([
    posterPath
      ? fetchImage([
          abs(posterPath),
          ...postersOf(slug)
            .filter((p) => p !== posterPath)
            .map(abs),
        ])
      : Promise.resolve(null),
    cardFonts(),
    ar
      ? Promise.all([
          arabicText(kicker, { size: 30, color: INK_SOFT, maxWidth: 640 }),
          arabicText(name, {
            size: titleSize,
            bold: true,
            maxWidth: 640,
            lineHeight: 1.1,
          }),
          arabicText(verdict, { size: 34, bold: true, maxWidth: 640 }),
          runtime
            ? arabicText(runtime, { size: 26, color: INK, maxWidth: 400 })
            : null,
          arabicText(footer, { size: 26, bold: true, maxWidth: 500 }),
        ])
      : Promise.resolve(null),
    Promise.all(
      minis.map((m) => {
        const p = posterOf(m.id);
        return p
          ? fetchImage([
              p.startsWith("http") ? p : `https://image.tmdb.org/t/p/w92${p}`,
            ])
          : Promise.resolve(null);
      }),
    ),
  ]);

  const tint = tintOf(slug) ?? "#3a2a2d";
  /* The poster's own colour, as light behind it. */
  const hex = tint.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const glow = `rgba(${r},${g},${b},0.42)`;
  const row = ar ? "row-reverse" : "row";
  const align = ar ? "flex-end" : "flex-start";

  /** Latin text, or the Pango picture of the Arabic. */
  const line = (
    text: string,
    img: TextImage | null | undefined,
    style: Record<string, string | number>,
  ) =>
    img ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={img.src} width={img.width} height={img.height} alt="" />
    ) : (
      <div style={{ fontFamily: "Latin", display: "flex", ...style }}>
        {text}
      </div>
    );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        ...groundStyle(ar ? "80% 50%" : "20% 50%", glow),
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={grainUri(1200, 630)}
        width={1200}
        height={630}
        alt=""
        style={{ position: "absolute", left: 0, top: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: row,
          alignItems: "center",
          gap: 64,
          width: "100%",
          height: "100%",
          padding: "0 72px",
        }}
      >
        {/* The poster, on its own tint so a missing picture is still a colour. */}
        <div
          style={{
            display: "flex",
            width: 324,
            height: 486,
            flexShrink: 0,
            borderRadius: 18,
            overflow: "hidden",
            background: tint,
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: `0 30px 60px -20px ${glow}, 0 18px 40px rgba(8,4,5,0.6)`,
          }}
        >
          {poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              width={324}
              height={486}
              alt=""
              style={{ objectFit: "cover" }}
            />
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: align,
            flex: 1,
            height: 486,
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: align,
              gap: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: row,
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  background: RED,
                }}
              />
              {line(kicker, arabic?.[0], {
                fontSize: 28,
                color: INK_SOFT,
                letterSpacing: "0.01em",
              })}
            </div>
            {line(name, arabic?.[1], {
              fontSize: titleSize,
              fontWeight: 700,
              color: INK,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              maxWidth: 640,
            })}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: align,
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: row,
                alignItems: "center",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              {line(verdict, arabic?.[2], {
                fontSize: 34,
                fontWeight: 700,
                color: INK,
                letterSpacing: "-0.01em",
              })}
              {runtime ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: arabic ? "2px 14px" : "6px 16px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  {line(runtime, arabic?.[3], {
                    fontSize: 26,
                    color: INK,
                    letterSpacing: "0.01em",
                  })}
                </div>
              ) : null}
            </div>

            {/* THE LINE: each station is the title itself, ending in this one, lit. */}
            <div
              style={{
                display: "flex",
                flexDirection: row,
                alignItems: "center",
                gap: 18,
                position: "relative",
                width: 660,
                height: 92,
              }}
            >
              {list.length > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 44,
                    height: 4,
                    borderRadius: 2,
                    background: RED,
                  }}
                />
              ) : null}
              {minis.map((m, i) => (
                <div
                  key={m.id}
                  style={{
                    display: "flex",
                    width: 60,
                    height: 90,
                    flexShrink: 0,
                    borderRadius: 7,
                    overflow: "hidden",
                    border: `3px solid ${RED}`,
                    background: tintOf(m.id) ?? "#2a2023",
                  }}
                >
                  {miniPosters[i] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={miniPosters[i]!}
                      width={54}
                      height={84}
                      alt=""
                      style={{ objectFit: "cover" }}
                    />
                  ) : null}
                </div>
              ))}
              {rest > 0 ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    height: 40,
                    padding: "0 14px",
                    borderRadius: 20,
                    border: `3px solid ${RED}`,
                    background: GROUND_DEEP,
                    fontFamily: "Latin",
                    fontWeight: 700,
                    fontSize: 22,
                    color: INK,
                  }}
                >
                  {`+${rest}`}
                </div>
              ) : null}
              <div style={{ display: "flex", flex: 1 }} />
              {/* This title: the lit end of the line. */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  background: RED,
                  boxShadow: "0 0 0 8px rgba(229,56,59,0.22)",
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    background: INK,
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: row,
                alignItems: "center",
                justifyContent: "space-between",
                width: 660,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: row,
                  alignItems: "center",
                  gap: 12,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={markDataUri(INK)} width={38} height={38} alt="" />
                {line(footer, arabic?.[4], {
                  fontSize: 26,
                  fontWeight: 700,
                  color: INK,
                  letterSpacing: "-0.015em",
                })}
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Latin",
                  fontSize: 22,
                  color: "#8a8386",
                }}
              >
                {siteHost(SITE_URL)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
