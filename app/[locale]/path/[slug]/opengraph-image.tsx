import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { titles, byId, posterOf, postersOf, tintOf } from "@/content/build";
import { pathTo } from "@/lib/graph";
import { totalRuntime } from "@/lib/describe";
import { uiMessages } from "@/lib/ui-messages";
import {
  arabicText,
  cardFonts,
  fetchImage,
  markDataUri,
  CARD,
  GROUND,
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

/** At most this many stations drawn; the rest is a "+n". */
const MAX_STATIONS = 9;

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
  const titleSize = name.length <= 16 ? 84 : name.length <= 28 ? 68 : 54;

  const posterPath = posterOf(slug);
  const [poster, fonts, arabic] = await Promise.all([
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
          arabicText(kicker, { size: 32, color: INK_SOFT, maxWidth: 700 }),
          arabicText(name, {
            size: titleSize,
            bold: true,
            maxWidth: 700,
            lineHeight: 1.1,
          }),
          arabicText(verdict, { size: 34, bold: true, maxWidth: 700 }),
          runtime
            ? arabicText(runtime, { size: 30, color: INK_SOFT, maxWidth: 700 })
            : null,
          arabicText(t("site.name"), { size: 30, bold: true, maxWidth: 400 }),
        ])
      : Promise.resolve(null),
  ]);

  const tint = tintOf(slug) ?? "#1c1c1f";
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

  const shown = list.length > MAX_STATIONS ? MAX_STATIONS - 1 : list.length;
  const more = list.length - shown;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: row,
        alignItems: "center",
        gap: 64,
        padding: "0 80px",
        background: GROUND,
        borderTop: `10px solid ${RED}`,
      }}
    >
      {/* The poster, on its own tint so a missing picture is still a colour. */}
      <div
        style={{
          display: "flex",
          width: 316,
          height: 474,
          flexShrink: 0,
          borderRadius: 20,
          overflow: "hidden",
          background: tint,
          alignItems: "flex-end",
        }}
      >
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            width={316}
            height={474}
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
          height: 474,
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: align,
            gap: 14,
          }}
        >
          {line(kicker, arabic?.[0], { fontSize: 32, color: INK_SOFT })}
          {line(name, arabic?.[1], {
            fontSize: titleSize,
            fontWeight: 700,
            color: INK,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: 700,
          })}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: align,
            gap: 26,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: align,
              gap: 6,
            }}
          >
            {line(verdict, arabic?.[2], {
              fontSize: 34,
              fontWeight: 700,
              color: INK,
            })}
            {runtime
              ? line(runtime, arabic?.[3], { fontSize: 30, color: INK_SOFT })
              : null}
          </div>

          {/* THE LINE: a station per title, ending in this one. */}
          <div
            style={{
              display: "flex",
              flexDirection: row,
              alignItems: "center",
              position: "relative",
              width: 700,
              height: 44,
            }}
          >
            {/* No rail when nothing comes first: the title stands alone. */}
            {list.length > 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 20,
                  height: 5,
                  borderRadius: 3,
                  background: RED,
                }}
              />
            ) : null}
            <div
              style={{
                display: "flex",
                flexDirection: row,
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              {Array.from({ length: shown }, (_, i) => (
                <div
                  key={i}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    border: `5px solid ${RED}`,
                    background: GROUND,
                  }}
                />
              ))}
              {more > 0 ? (
                <div
                  style={{
                    display: "flex",
                    fontFamily: "Latin",
                    fontWeight: 700,
                    fontSize: 24,
                    color: INK,
                    background: GROUND,
                    padding: "0 10px",
                  }}
                >
                  {`+${more}`}
                </div>
              ) : null}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  border: `6px solid ${RED}`,
                  background: RED,
                  boxShadow: `0 0 0 6px ${GROUND}`,
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: row,
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markDataUri(INK)} width={44} height={44} alt="" />
            {line(t("site.name"), arabic?.[4], {
              fontSize: 30,
              fontWeight: 700,
              color: INK,
              letterSpacing: "-0.02em",
            })}
          </div>
        </div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
