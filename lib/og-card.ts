import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import {
  MARK_NODES,
  MARK_THREADS,
  MARK_RED,
  MARK_R,
  MARK_STROKE,
} from "@/app/components/thread-mark";

/**
 * SHARED PARTS OF THE SHARE CARDS (app/[locale]/opengraph-image.tsx and
 * app/[locale]/path/[slug]/opengraph-image.tsx).
 */

export const CARD = { width: 1200, height: 630 } as const;
export const INK = "#fafafa";
export const INK_SOFT = "#a1a1aa";
export const GROUND = "#0a0a0b";
export const RED = MARK_RED;

const FONT_DIR = join(process.cwd(), "app", "og-fonts");

/**
 * FONTS FOR THE RASTERISER. Static TTFs, not the site's WOFF2: `next/og`
 * cannot read WOFF2 or a variable font's `fvar` axis.
 */
export async function cardFonts() {
  const read = (f: string) => readFile(join(FONT_DIR, f));
  const [latin, latinBold, arabic, arabicBold] = await Promise.all([
    read("Archivo-400.ttf"),
    read("Archivo-700.ttf"),
    read("Cairo-400.ttf"),
    read("Cairo-700.ttf"),
  ]);
  return [
    {
      name: "Latin",
      data: latin,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Latin",
      data: latinBold,
      weight: 700 as const,
      style: "normal" as const,
    },
    {
      name: "Arabic",
      data: arabic,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Arabic",
      data: arabicBold,
      weight: 700 as const,
      style: "normal" as const,
    },
  ];
}

/** The mark, as a data URI. `currentColor` has no meaning here, so ink is literal. */
export function markDataUri(ink: string = INK): string {
  const threads = MARK_THREADS.map(
    (d) =>
      `<path d="${d}" stroke="${MARK_RED}" stroke-width="${MARK_STROKE}" stroke-linecap="round" fill="none"/>`,
  ).join("");
  const nodes = MARK_NODES.map(
    (n) =>
      `<circle cx="${n.cx}" cy="${n.cy}" r="${MARK_R}" stroke="${n.red ? MARK_RED : ink}" stroke-width="${MARK_STROKE}" fill="none"/>`,
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">${threads}${nodes}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/**
 * ARABIC IS SET BY PANGO, NOT BY THE CARD RASTERISER.
 *
 * `next/og` (Satori) shapes Arabic letters but measures each word with the
 * wrong widths and has no bidi: the tagline came out with words glued
 * together in one place and a wide hole in the next ("اعرف ماذا   تشاهد"),
 * and reversing the words by hand, which an older version did, only moved
 * the holes. Tested with Cairo and with spaces split into separate boxes:
 * the measurement is wrong either way.
 *
 * sharp (already a dependency) renders text through Pango and HarfBuzz,
 * which shape, measure and order Arabic correctly. So each Arabic line is
 * rendered to a transparent PNG and placed in the card as an image.
 *
 * Fontconfig is pointed at app/og-fonts and nothing else, so the face is
 * Cairo on every machine: on a Linux build host the system has no Arabic
 * font to fall back on, and on a Mac the fallback would be Apple's.
 */
let fontconfigReady: Promise<void> | null = null;
function ensureFontconfig(): Promise<void> {
  fontconfigReady ??= (async () => {
    const dir = join(tmpdir(), "the-thread-og");
    await mkdir(join(dir, "cache"), { recursive: true });
    const conf = join(dir, "fonts.conf");
    await writeFile(
      conf,
      `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${FONT_DIR}</dir><cachedir>${join(dir, "cache")}</cachedir></fontconfig>`,
    );
    process.env.FONTCONFIG_FILE = conf;
  })();
  return fontconfigReady;
}

const escapeMarkup = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export interface TextImage {
  src: string;
  width: number;
  height: number;
}

/**
 * One block of Arabic (or mixed) text as an image, right-aligned, wrapped at
 * `maxWidth`. Sizes are in card pixels.
 */
export async function arabicText(
  text: string,
  {
    size,
    bold = false,
    color = INK,
    maxWidth,
    lineHeight = 1.25,
  }: {
    size: number;
    bold?: boolean;
    color?: string;
    maxWidth: number;
    lineHeight?: number;
  },
): Promise<TextImage> {
  await ensureFontconfig();
  const { default: sharp } = await import("sharp");
  const markup = `<span foreground="${color}" line_height="${lineHeight}">${escapeMarkup(text)}</span>`;
  const { data, info } = await sharp({
    text: {
      text: markup,
      font: `Cairo ${bold ? "Bold " : ""}${size}`,
      width: maxWidth,
      align: "right",
      rgba: true,
      dpi: 72,
      wrap: "word",
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    src: `data:image/png;base64,${data.toString("base64")}`,
    width: info.width,
    height: info.height,
  };
}

/**
 * A remote picture as a data URI, or null. Fetched here rather than handed
 * to the rasteriser as a URL, so a dead host becomes a designed fallback
 * instead of a failed card.
 */
export async function fetchImage(
  urls: readonly string[],
): Promise<string | null> {
  for (const url of urls) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) continue;
      const type = res.headers.get("content-type") ?? "";
      if (!/^image\/(jpeg|png)/.test(type)) continue;
      const bytes = Buffer.from(await res.arrayBuffer());
      return `data:${type.split(";")[0]};base64,${bytes.toString("base64")}`;
    } catch {
      /* next rung */
    }
  }
  return null;
}

const svgUri = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** The bare host, for the card's footer ("the-thread.app"). */
export function siteHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/**
 * THE GROUND: near-black tinted toward the brand red (never #000, never
 * grey), a low warm vignette pulling toward `focus`, and a fine grain so the
 * dark reads as a surface rather than an absence. Grain is SVG turbulence at
 * 4% so it survives the clients' JPEG recompression without banding.
 */
export const GROUND_DEEP = "#0b0809";
export function groundStyle(focus: string, tint = "rgba(229,56,59,0.13)") {
  return {
    background: GROUND_DEEP,
    backgroundImage: `radial-gradient(circle at ${focus}, ${tint} 0%, rgba(0,0,0,0) 55%), linear-gradient(180deg, #151012 0%, #0b0809 70%)`,
  };
}
export function grainUri(width: number, height: number): string {
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.045 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
  );
}
