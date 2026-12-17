import { getLocale, getTranslations } from "next-intl/server";
import type { Ratings as RatingSet } from "@/content/build";

/**
 * THREE SCORES, EACH WEARING ITS OWN NAME.
 *
 * IMDb is the audience number and comes from IMDb's own daily dump, not from a
 * third party's copy of it. The Tomatometer and Metacritic are critic scores
 * and come from OMDb's `Ratings` array. They measure different populations, so
 * each card says which one it is rather than presenting a blended average that
 * would mean nothing.
 *
 * Metacritic is here because Letterboxd could not be. Letterboxd publishes no
 * API, and a scraped rating would be the only unverifiable number on the page.
 * Metacritic is a real third critic score from a real source.
 *
 * THE ROW COLLAPSES, and it has to. 80 of 156 titles have a Tomatometer and 78
 * have a Metacritic; almost none of the sixty-odd series have either, because
 * critics aggregate films far more than seasons. That is a real state, not a
 * gap to paper over, so a title with one score renders one card at full size
 * rather than one card and two empty slots.
 *
 * ONE STRIP, NOT THREE CARDS. Three boxes of different widths wrapped 2 + 1
 * and left Metacritic alone on a line. They are now equal cells of one
 * strip, split by hairlines, so two or three scores always make one row.
 * Every score is the same ink: IMDb's in red read as a warning, not as the
 * headline. The vote count is compact ("851K votes"), because the full
 * number pushed the cell wider than its neighbours.
 *
 * EVERY SCORE CARRIES ITS SCALE, BESIDE IT. "8.1" said nothing about what it
 * was out of while Metacritic spelled "out of 100" on a line of its own, so
 * the three read on three different rules. The scale now sits next to each
 * number, small and soft, and the line under it is kept only where it adds
 * something: IMDb's vote count. "Critics" under the Tomatometer only repeated
 * its name. Number and scale are two boxes in a row that follows the page,
 * so in Arabic the number stays on the reading edge under its name and the
 * scale follows it in words ("8.1 من 10"): a "/10" beside it in a
 * right-to-left row read as "/108.1". Screen readers hear "out of 10".
 */
export async function Ratings({ ratings }: { ratings: RatingSet }) {
  const t = await getTranslations("title");
  const locale = await getLocale();
  const { imdb, rt, metacritic } = ratings;
  if (!imdb && rt === null && metacritic === null) return null;
  const compact = new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : "en", {
    notation: "compact",
    maximumFractionDigits: 0,
  });

  return (
    <div className="ratings" role="list" aria-label={t("ratingsLabel")}>
      {imdb && (
        <div className="rating" role="listitem" data-source="imdb">
          <span className="rating-source">IMDb</span>
          <span className="rating-score">
            <bdi className="rating-num">{imdb.score.toFixed(1)}</bdi>
            <span className="rating-scale" aria-hidden="true">
              {t("scale", { n: 10 })}
            </span>
          </span>
          <span className="sr-only">{t("outOf", { n: 10 })}</span>
          <span className="rating-votes">
            {t("votes", { n: compact.format(imdb.votes) })}
          </span>
        </div>
      )}

      {rt !== null && (
        <div className="rating" role="listitem" data-source="rt">
          <span className="rating-source">{t("tomatometer")}</span>
          {/* The number is stored as a number and the unit is added here, so
              the shape of OMDb's "85%" never leaks past the sync. */}
          <span className="rating-score">
            <bdi className="rating-num">{rt}</bdi>
            <span className="rating-scale">%</span>
          </span>
        </div>
      )}

      {metacritic !== null && (
        <div className="rating" role="listitem" data-source="metacritic">
          <span className="rating-source">Metacritic</span>
          <span className="rating-score">
            <bdi className="rating-num">{metacritic}</bdi>
            <span className="rating-scale" aria-hidden="true">
              {t("scale", { n: 100 })}
            </span>
          </span>
          <span className="sr-only">{t("outOf", { n: 100 })}</span>
        </div>
      )}
    </div>
  );
}
