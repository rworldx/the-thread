import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { localeParams, directionOf } from "@/lib/locales";
import {
  arabicText,
  cardFonts,
  markDataUri,
  CARD,
  GROUND,
  INK,
  INK_SOFT,
  RED,
} from "@/lib/og-card";

/**
 * THE CARD THAT APPEARS WHEN SOMEBODY PASTES THE LINK.
 *
 * WhatsApp, Slack, iMessage, Discord and X all read Open Graph, and every one
 * of them shows a blank grey rectangle when there is nothing to read. A link to
 * this site was arriving as a bare URL with no picture and no name.
 *
 * SIZE AND FORMAT ARE NOT PREFERENCES. 1200×630 is the ratio every one of those
 * clients crops to, and PNG is what they all decode — an SVG card renders on
 * exactly none of them. That is why this is a rasteriser and not a page.
 *
 * ONE PER LOCALE, because the card is the first and often only thing a reader
 * sees: an Arabic link should preview in Arabic, right to left, in an Arabic
 * face. `generateStaticParams` renders both at build time, so nothing here
 * runs on a request.
 *
 * THE MARK IS THE SAME GEOMETRY the favicon and the header use, imported
 * rather than redrawn — inlined as a data URI because `ImageResponse` lays out
 * HTML and cannot take raw SVG children.
 *
 * ARABIC IS SET BY PANGO through sharp, not by this rasteriser, which
 * mis-measures Arabic words (see `arabicText` in lib/og-card.ts).
 *
 * FONTS ARE LOADED FROM DISK, and they are not quite the site's own.
 *
 * `next/font` hands back CSS rather than bytes and emits WOFF2, which this
 * rasteriser cannot read, so the files in `app/og-fonts` are Open Font Licence
 * TTFs committed for this one purpose. Archivo is the same face the site sets
 * its Latin in. The Arabic is CAIRO, not the site's Thmanyah — Thmanyah ships
 * as WOFF2, and both Noto Arabic families fail to parse here with
 * "lookupType: 5 - substFormat: 3 is not yet supported", which is a gap in the
 * rasteriser's shaping tables rather than a fault in the fonts. Cairo renders
 * correctly and sits close enough to the site's voice for a card.
 */

export const size = CARD;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams();
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  const ar = locale === "ar";
  const rtl = directionOf(locale) === "rtl";

  /* Arabic lines are pictures set by Pango (see lib/og-card.ts); Latin is
     plain text the rasteriser sets well. */
  const [nameImg, taglineImg] = ar
    ? await Promise.all([
        arabicText(t("name"), { size: 104, bold: true, maxWidth: 700 }),
        arabicText(t("tagline"), { size: 40, color: INK_SOFT, maxWidth: 680 }),
      ])
    : [null, null];
  const ink = INK;
  const inkSoft = INK_SOFT;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: GROUND,
        padding: "0 88px",
        /* The one accent, as a hairline along the top — the same rule the
             site uses for the active page. Under 5% of the card. */
        borderTop: `10px solid ${RED}`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: rtl ? "row-reverse" : "row",
          alignItems: "center",
          gap: 40,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markDataUri(ink)} width={190} height={190} alt="" />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: rtl ? "flex-end" : "flex-start",
          }}
        >
          {nameImg && taglineImg ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={nameImg.src}
                width={nameImg.width}
                height={nameImg.height}
                alt=""
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={taglineImg.src}
                width={taglineImg.width}
                height={taglineImg.height}
                alt=""
                style={{ marginTop: 12 }}
              />
            </div>
          ) : (
            <>
              <div
                style={{
                  fontFamily: "Latin",
                  fontWeight: 700,
                  fontSize: 104,
                  letterSpacing: "-0.035em",
                  color: ink,
                  lineHeight: 1.05,
                }}
              >
                {t("name")}
              </div>
              <div
                style={{
                  fontFamily: "Latin",
                  fontWeight: 400,
                  fontSize: 40,
                  color: inkSoft,
                  marginTop: 18,
                  maxWidth: 680,
                  lineHeight: 1.3,
                }}
              >
                {t("tagline")}
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    { ...size, fonts: await cardFonts() },
  );
}
