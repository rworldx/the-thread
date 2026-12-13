import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { localeParams } from "@/lib/locales";
import { SITE_URL } from "@/lib/site-url";
import { titles, posterOf, tintOf } from "@/content/build";
import {
  arabicText,
  cardFonts,
  fetchImage,
  grainUri,
  groundStyle,
  markDataUri,
  siteHost,
  CARD,
  GROUND_DEEP,
  INK,
  INK_SOFT,
  RED,
} from "@/lib/og-card";

/**
 * THE CARD THAT APPEARS WHEN SOMEBODY PASTES THE LINK.
 *
 * THE IDEA IS THE SITE ITSELF, DRAWN. Half the card is a wall of real MCU
 * posters, tilted and dimmed: the whole catalogue, too much to start on.
 * The red thread runs in through that wall in metro style, straight runs
 * and 45° turns, and lights only four posters on its way: Iron Man, The
 * Avengers, Endgame, Doomsday. The last is where it ends. That is what the
 * site does (one line through everything) and nothing else looks like it.
 *
 * The other half is quiet: the mark, the name, the tagline, and the other
 * language underneath. The thread starts under the words and runs out into
 * the wall. Red stays the one accent: the mark, the thread, the outlines.
 *
 * Posters come from TMDB at build. A poster that fails to load is its own
 * tint colour (app/poster-tints.css), so the wall is never full of holes.
 * Arabic lines are pictures set by Pango (`arabicText` in lib/og-card.ts),
 * because this rasteriser mis-measures Arabic.
 */

export const size = CARD;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return localeParams();
}

const TMDB = "https://image.tmdb.org/t/p/w185";

/* The wall: 5 × 4 cells, tilted, bleeding off the card on three sides. */
const COLS = 5;
const ROWS = 4;
const W = 132;
const H = 198;
const GAP = 12;
const WALL_W = COLS * W + (COLS - 1) * GAP;
const WALL_H = ROWS * H + (ROWS - 1) * GAP;
const TILT = 8;

/** The lit stations, in watch order, and the cells they sit in. */
const STOPS: { id: string; col: number; row: number }[] = [
  { id: "iron-man", col: 0, row: 2 },
  { id: "the-avengers", col: 1, row: 2 },
  { id: "avengers-endgame", col: 2, row: 1 },
  { id: "avengers-doomsday", col: 3, row: 1 },
];

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const ar = locale === "ar";
  const [en, arT] = await Promise.all([
    getTranslations({ locale: "en", namespace: "site" }),
    getTranslations({ locale: "ar", namespace: "site" }),
  ]);

  /* The rest of the wall: MCU films with posters, in release order, skipping
     the four stops. */
  const stopIds = new Set(STOPS.map((s) => s.id));
  const filler = titles
    .filter(
      (t) =>
        t.universe === "mcu" &&
        t.type === "film" &&
        !stopIds.has(t.id) &&
        posterOf(t.id),
    )
    .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
  const cells: { id: string; col: number; row: number; stop: number }[] = [];
  let f = 0;
  for (let row = 0; row < ROWS; row++)
    for (let col = 0; col < COLS; col++) {
      const stop = STOPS.findIndex((s) => s.col === col && s.row === row);
      const id =
        stop >= 0 ? STOPS[stop]!.id : filler[(f++ * 3) % filler.length]!.id;
      cells.push({ id, col, row, stop });
    }

  const [fonts, posters, arName, arTagline, arLabel] = await Promise.all([
    cardFonts(),
    Promise.all(
      cells.map((c) => {
        const p = posterOf(c.id);
        return p
          ? fetchImage([p.startsWith("http") ? p : `${TMDB}${p}`])
          : Promise.resolve(null);
      }),
    ),
    arabicText(arT("name"), {
      size: ar ? 100 : 46,
      bold: true,
      maxWidth: 520,
      color: ar ? INK : INK_SOFT,
    }),
    arabicText(arT("tagline"), {
      size: ar ? 30 : 28,
      maxWidth: 560,
      color: INK_SOFT,
    }),
    ar
      ? arabicText(arT("ogLabel"), {
          size: 40,
          bold: true,
          maxWidth: 560,
          color: INK,
        })
      : null,
  ]);

  /* Mirror the wall for Arabic: it sits on the left, the thread runs leftward. */
  const x = (col: number) => (ar ? COLS - 1 - col : col) * (W + GAP);
  const y = (row: number) => row * (H + GAP);
  const centre = (col: number, row: number) =>
    [x(col) + W / 2, y(row) + H / 2] as const;

  /* The thread: in from the wall's inner edge, through each stop's centre. */
  const pts = STOPS.map((s) => centre(s.col, s.row));
  const entry = [ar ? WALL_W + 80 : -80, pts[0]![1]] as const;
  const d = [entry, ...pts]
    .map(([px, py], i) => `${i ? "L" : "M"} ${px} ${py}`)
    .join(" ");
  const threadSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WALL_W}" height="${WALL_H}" viewBox="0 0 ${WALL_W} ${WALL_H}"><path d="${d}" stroke="${RED}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  const thread = `data:image/svg+xml;base64,${Buffer.from(threadSvg).toString("base64")}`;

  const wallLeft = ar ? 1200 - 596 - WALL_W : 596;
  const row = ar ? "row-reverse" : "row";
  const align = ar ? "flex-end" : "flex-start";

  const poster = (i: number, extra: Record<string, string | number> = {}) => {
    const c = cells[i]!;
    const src = posters[i];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x(c.col),
          top: y(c.row),
          width: W,
          height: H,
          display: "flex",
          borderRadius: 10,
          overflow: "hidden",
          background: tintOf(c.id) ?? "#2a2023",
          ...extra,
        }}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            width={W}
            height={H}
            alt=""
            style={{ objectFit: "cover" }}
          />
        ) : null}
      </div>
    );
  };

  const last = STOPS.length - 1;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        ...groundStyle(ar ? "30% 40%" : "70% 40%", "rgba(229,56,59,0.10)"),
      }}
    >
      {/* THE WALL, tilted, with the thread through it. */}
      <div
        style={{
          position: "absolute",
          left: wallLeft,
          top: (630 - WALL_H) / 2 + 40,
          width: WALL_W,
          height: WALL_H,
          display: "flex",
          transform: `rotate(${ar ? TILT : -TILT}deg)`,
        }}
      >
        {cells.map((c, i) =>
          c.stop < 0 ? poster(i, { opacity: 0.22 }) : null,
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thread}
          width={WALL_W}
          height={WALL_H}
          alt=""
          style={{ position: "absolute", left: 0, top: 0 }}
        />
        {cells.map((c, i) =>
          c.stop >= 0
            ? poster(i, {
                border: `${c.stop === last ? 6 : 4}px solid ${RED}`,
                boxShadow:
                  c.stop === last
                    ? `0 0 0 8px rgba(229,56,59,0.18), 0 24px 50px rgba(8,4,5,0.7)`
                    : `0 18px 40px rgba(8,4,5,0.6)`,
              })
            : null,
        )}
      </div>

      {/* Fade the wall into the ground under the words. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: ar ? 420 : 0,
          width: 780,
          display: "flex",
          backgroundImage: `linear-gradient(${ar ? 270 : 90}deg, ${GROUND_DEEP} 0%, ${GROUND_DEEP} 62%, rgba(11,8,9,0) 100%)`,
        }}
      />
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
          position: "absolute",
          top: 0,
          bottom: 0,
          left: ar ? 640 : 72,
          width: 488,
          display: "flex",
          flexDirection: "column",
          alignItems: align,
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={markDataUri(INK)}
          width={92}
          height={92}
          alt=""
          style={{ marginBottom: 30 }}
        />
        {ar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={arName.src}
            width={arName.width}
            height={arName.height}
            alt=""
          />
        ) : (
          <div
            style={{
              display: "flex",
              fontFamily: "Latin",
              fontWeight: 700,
              fontSize: 92,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: INK,
            }}
          >
            {en("name")}
          </div>
        )}
        {/* WHAT IT IS, said plainly: a Marvel site. The posters say it too. */}
        <div
          style={{
            display: "flex",
            flexDirection: row,
            alignItems: "center",
            gap: 14,
            marginTop: 26,
          }}
        >
          <div
            style={{ width: 28, height: 6, borderRadius: 3, background: RED }}
          />
          {arLabel ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={arLabel.src}
              width={arLabel.width}
              height={arLabel.height}
              alt=""
            />
          ) : (
            <div
              style={{
                display: "flex",
                fontFamily: "Latin",
                fontWeight: 700,
                fontSize: 40,
                letterSpacing: "-0.02em",
                color: INK,
              }}
            >
              {en("ogLabel")}
            </div>
          )}
        </div>
        <div style={{ display: "flex", marginTop: 12 }}>
          {ar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={arTagline.src}
              width={arTagline.width}
              height={arTagline.height}
              alt=""
            />
          ) : (
            <div
              style={{
                display: "flex",
                fontFamily: "Latin",
                fontSize: 28,
                lineHeight: 1.25,
                letterSpacing: "0.005em",
                color: INK_SOFT,
              }}
            >
              {en("tagline")}
            </div>
          )}
        </div>
        {/* The other language, quietly, under a hairline. */}
        <div
          style={{
            display: "flex",
            flexDirection: row,
            alignItems: "center",
            gap: 16,
            marginTop: 34,
            paddingTop: 22,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            width: 420,
          }}
        >
          {ar ? (
            <div
              style={{
                display: "flex",
                fontFamily: "Latin",
                fontWeight: 700,
                fontSize: 26,
                color: INK_SOFT,
              }}
            >
              {en("name")}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={arName.src}
              width={arName.width}
              height={arName.height}
              alt=""
            />
          )}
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
    </div>,
    { ...size, fonts },
  );
}
