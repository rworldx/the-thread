"use client";

import Link from "next/link";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { imageSources } from "@/image-loader";
import { SafeImage } from "./safe-image";
import index from "@/content/search-index.json";
import { search, suggestion, type SearchItem } from "@/lib/search";
import { OPEN_SEARCH_EVENT } from "./search";

/**
 * Door two's call to action: an INLINE search input, not a link to a search page.
 *
 * Same ranking and the same cost line as the header search — a returning viewer
 * should get the answer from the homepage without navigating anywhere first.
 *
 * No autofocus. On a phone that yanks the keyboard up the moment the page loads
 * and shoves the second door off-screen, which is the opposite of a choice.
 */

const ITEMS = index as SearchItem[];

/**
 * TITLES ONLY, HERE — and that is a decision, not an oversight.
 *
 * Characters joined the shared index so the TOP BAR can answer for the whole
 * site. This box is a different question: it sits under "what to watch before
 * the thing you want to watch" and its hint says "type a title and see what
 * comes before it". A character has no path, so it has no answer to give here.
 *
 * Filtered at the source rather than in the render, so the result count, the
 * keyboard selection and the empty state all agree about what is in the list.
 */
const TITLE_ITEMS = ITEMS.filter((i) => i.kind !== "character");

export function HomeSearch({ locale }: { locale: string }) {
  const t = useTranslations("search");
  const [query, setQuery] = useState("");
  const results = useMemo(() => search(query, TITLE_ITEMS, 5), [query]);
  const top = results[0]?.item;
  const didYouMean = useMemo(
    () => (query.trim() && results.length === 0 ? suggestion(query, TITLE_ITEMS) : null),
    [query, results.length],
  );

  return (
    <div className="home-search">
      <label className="home-search-label" htmlFor="home-search-input">
        {t("label")}
      </label>
      {/* ITS OWN PLACEHOLDER KEY, because the two searches share a namespace
          and no longer share a scope. `placeholder` became "Title or
          character…" for the top bar, which answers for the whole site — and
          this box takes titles only, so it was promising something it cannot
          do. Shared namespaces make a change here silently land there. */}
      <input
        id="home-search-input"
        className="search-input"
        type="search"
        /* "auto" only once there is text: an empty field resolves to LTR, which
           set the Arabic placeholder left-aligned and backwards. Empty, it
           inherits the page direction. */
        dir={query ? "auto" : undefined}
        enterKeyHint="search"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder={t("placeholderTitleOnly")}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={(e) => {
          /* ON A PHONE THIS BOX HANDS OVER TO THE FULL-SCREEN SHEET. It sits
             at the bottom of the first screen, so its results opened exactly
             where the keyboard goes, inside a list that scrolled inside the
             page. The sheet keeps the input at the top and the results above
             the keyboard. Same index, same ranking; only the place changes. */
          if (!window.matchMedia("(max-width: 47.99rem)").matches) return;
          e.currentTarget.blur();
          window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT, { detail: query }));
        }}
        autoComplete="off"
      />

      {top && (
        <div className="search-results-panel">
        {/* THE RED LINE, drawn to the top match: one station for every title
            that comes first, ending on its poster. Keyed on the id so it
            redraws when the best match changes. Decorative; the cost line in
            the row below says the same thing in words. */}
        <RoutePreview
          key={top.id}
          item={top}
          label={
            stopsOf(top) === 0
              ? t("routeStart", { title: top.titleEn })
              : t("routeStops", {
                  n: stopsOf(top),
                  title: top.titleEn,
                })
          }
        />
        <ul className="search-results" role="list">
          {results.map(({ item }) => (
            <li key={item.id} className="search-result">
              <Link href={`/${locale}/path/${item.id}`}>
                {item.image && (
                  <SafeImage
                    className="search-result-thumb"
                    sources={imageSources(item.image, 92)}
                    alt=""
                    width={40}
                    height={60}
                    sizes="40px"
                    loading="lazy"
                  />
                )}
                <span className="search-result-text">
                <span className="search-result-title">
                  <bdi lang="en">{item.titleEn}</bdi>
                </span>
                <bdi className="search-result-cost">
                  <span className="tabular">{item.year}</span>
                  {" · "}
                  {item.pathLength === 0
                    ? t("startHere")
                    : item.essentials
                      ? t("costEssentials", { n: item.essentials })
                      : t("cost", { n: item.pathLength })}
                </bdi>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      )}

      {query.trim() && results.length === 0 && (
        <p className="search-empty">
          {t("empty", { query })}{" "}
          {didYouMean && (
            <Link href={`/${locale}/path/${didYouMean.id}`}>
              {t("didYouMean", { title: didYouMean.titleEn })}
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

/** The stops a reader is asked to watch first: the essentials when the path
 *  has a short version, otherwise the whole path. */
function stopsOf(item: SearchItem): number {
  return item.essentials || item.pathLength || 0;
}

/** Past this many the dots would shrink to dust; the label carries the number. */
const MAX_DOTS = 8;

function RoutePreview({ item, label }: { item: SearchItem; label: string }) {
  const stops = stopsOf(item);
  const dots = Math.min(stops, MAX_DOTS);
  return (
    <div className="route-preview">
      <div className="route-line" aria-hidden="true">
        <span className="route-track" />
        <span className="route-stops">
          {Array.from({ length: dots }, (_, i) => (
            <span key={i} className="route-stop" />
          ))}
          {stops > MAX_DOTS && <bdi className="route-more" dir="ltr">+{stops - MAX_DOTS}</bdi>}
        </span>
        <span className="route-end">
          {item.image ? (
            <SafeImage
              className="route-poster"
              sources={imageSources(item.image, 92)}
              alt=""
              width={36}
              height={54}
              sizes="36px"
            />
          ) : (
            <span className="route-interchange" />
          )}
        </span>
      </div>
      <p className="route-label">
        <bdi>{label}</bdi>
      </p>
    </div>
  );
}
