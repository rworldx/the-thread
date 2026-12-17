import { imageSources } from "@/image-loader";
import { SafeImage } from "./safe-image";

/**
 * An actor still from TMDB, or the gap designed as a gap.
 *
 * Explicit width/height rather than `fill`, for the same reason the poster does
 * it: `fill` emits a load-bearing inline style, and a CSP without
 * `unsafe-inline` blocks style ATTRIBUTES, which would leave every portrait
 * unpositioned with nothing thrown and nothing logged.
 *
 * `w185` everywhere. These render at 96 to 160px and nothing on this site shows
 * a face large enough to want more.
 */

const TMDB = "https://image.tmdb.org/t/p/w185";

export function Portrait({
  src,
  alt,
  priority = false,
  name,
}: {
  src: string | null;
  alt: string;
  priority?: boolean;
  /** Shown as initials on the empty plate, so a missing photo still says who. */
  name?: string;
}) {
  if (!src) {
    // Not a broken image and not a grey box: a deliberate empty plate, the same
    // treatment the missing posters get. With a name it carries the initials,
    // which a row of blank plates beside real faces otherwise lacked.
    return (
      <span className="portrait portrait-empty" aria-hidden="true">
        {name && <span className="portrait-initials">{initials(name)}</span>}
      </span>
    );
  }
  return (
    <span className="portrait">
      <SafeImage
        /* Pre-sized and unoptimized: TMDB publishes this width already, so
           transforming it pays for a resize their CDN did for free. If every
           route to the photo fails, the same empty plate fills the frame. */
        sources={imageSources(`${TMDB}${src}`, 185)}
        fallback={<span className="image-gap" aria-hidden="true" />}
        alt={alt}
        width={185}
        height={278}
        sizes="(max-width: 48rem) 30vw, 160px"
        priority={priority}
        {...(priority
          ? {}
          : { loading: "lazy" as const, fetchPriority: "low" as const })}
      />
    </span>
  );
}

/** "Robert Downey Jr." -> "RD"; "Raza" -> "R". Suffixes are not names. */
export function initials(name: string): string {
  const parts = name
    .split(/\s+/)
    .filter((w) => w && !/^(jr|sr|ii|iii|iv)\.?$/i.test(w));
  const pick = parts.length > 1 ? [parts[0]!, parts[parts.length - 1]!] : parts;
  return pick.map((w) => Array.from(w)[0]!.toUpperCase()).join("");
}
