import { getTranslations } from "next-intl/server";

/**
 * WHERE TO WATCH — GLOBAL, not regional.
 *
 * The region selector is gone, and its removal is a correction rather than a
 * simplification. Per-country JustWatch coverage is thin, and gating on it made
 * the site look emptier than the world is: it told a reader in Oman that a
 * Marvel film was "not streaming in OM" when it is on Disney+ there. A false
 * negative on the one question the page exists to answer is worse than a
 * slightly vague true one.
 *
 * So: every provider TMDB knows of anywhere, deduplicated, with one line saying
 * availability varies by country, and a link to TMDB's own page for the title,
 * which IS per-country, for the reader who wants their own answer.
 *
 * We link OUT and never embed or host video (§10). A site that streams is a
 * takedown; one that routes people to legal streamers is one the studios are
 * happy about.
 */

/**
 * THE TEN SERVICES THE SYNC CAN NAME, with the logo TMDB serves for each and
 * the service's own front door. A logo is how a service is recognised at a
 * glance — nobody reads "Prime Video", they see the smile — and the old grey
 * text chips were the same width as each other and said nothing until read.
 *
 * Hand-kept because the sync stores canonical names, not TMDB provider ids
 * (see `PROVIDERS` in scripts/sync-tmdb.ts, which is this list's other half).
 * A name with no row here still renders, as a text-only tile.
 */
const SERVICES: Record<string, { logo: string; href: string }> = {
  "Disney+": { logo: "/5eZ872CghnHFLB1j8grszbrx0dx.png", href: "https://www.disneyplus.com" },
  Netflix: { logo: "/rK1KljqmbvO9HQa1PBFLILWah72.png", href: "https://www.netflix.com" },
  "Prime Video": { logo: "/gMZdpavHmxFNnLpMHwVxfqeux2g.png", href: "https://www.primevideo.com" },
  "HBO Max": { logo: "/skypuy7SXuugIQeYg0IglmzoKaS.png", href: "https://www.hbomax.com" },
  Hulu: { logo: "/44uAnmSqvA4yBOdbPWN8YgQHjWm.png", href: "https://www.hulu.com" },
  "Apple TV": { logo: "/v9SnyvYt0U3KGgBH3Sbh3z4yODe.png", href: "https://tv.apple.com" },
  "OSN+": { logo: "/3Gfphgh5Uvcvb3IgbwUn79CT8Un.png", href: "https://www.osnplus.com" },
  Shahid: { logo: "/vmBE15FtFOa5RDcH5LEy5TftBLI.png", href: "https://shahid.mbc.net" },
  StarzPlay: { logo: "/vnpp3n6DAIh2sKXfMbehKZAWJMC.png", href: "https://starzplay.com" },
  TOD: { logo: "/a97LDSIw6uH6e9f3q27pzjvqAJS.png", href: "https://www.tod.tv" },
};

/** Disney+ first: it is Marvel's own home, and the answer for nearly every title. */
const FIRST = "Disney+";

export async function WhereToWatch({
  providers,
  tmdb,
}: {
  providers: string[];
  /** TMDB's own per-country watch page for this title, when we know its id. */
  tmdb: { id: number; type: "movie" | "tv" } | null;
}) {
  const t = await getTranslations("watch");
  const ordered = [...providers].sort((a, b) => Number(b === FIRST) - Number(a === FIRST));
  const countryHref = tmdb ? `https://www.themoviedb.org/${tmdb.type}/${tmdb.id}/watch` : null;

  return (
    <section className="where-to-watch" aria-labelledby="wtw-heading">
      <h2 id="wtw-heading">{t("heading")}</h2>

      {ordered.length > 0 ? (
        <ul className="wtw-list" role="list">
          {ordered.map((name) => {
            const s = SERVICES[name];
            const body = (
              <>
                {s ? (
                  // eslint-disable-next-line @next/next/no-img-element -- a 92px logo from TMDB's own CDN; the optimiser would only re-encode it.
                  <img
                    className="wtw-logo"
                    src={`https://image.tmdb.org/t/p/w92${s.logo}`}
                    srcSet={`https://image.tmdb.org/t/p/w92${s.logo} 1x, https://image.tmdb.org/t/p/w185${s.logo} 2x`}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <span className="wtw-text">
                  {/* Isolated, or "Disney+" prints as "+Disney" in Arabic. */}
                  <bdi lang="en" className="wtw-name">
                    {name}
                  </bdi>
                  {name === FIRST ? <span className="wtw-sub">{t("home")}</span> : null}
                </span>
                {s ? (
                  <svg className="wtw-out" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </>
            );
            return (
              <li key={name}>
                {s ? (
                  <a
                    className="wtw-provider"
                    data-first={name === FIRST || undefined}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {body}
                    <span className="sr-only">{t("newTab")}</span>
                  </a>
                ) : (
                  <span className="wtw-provider">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="wtw-none">{t("nowhere")}</p>
      )}

      <p className="wtw-note">
        {t("varies")}{" "}
        {countryHref ? (
          <a href={countryHref} target="_blank" rel="noopener noreferrer">
            {t("checkCountry")}
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only">{t("newTab")}</span>
          </a>
        ) : null}
      </p>
    </section>
  );
}
