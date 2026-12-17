"use client";

import { useTranslations } from "next-intl";
import { useHydrated, useWatched } from "@/lib/progress";
import { daysUntil } from "@/lib/release-day";
import { bucket, measure, type Measured } from "@/lib/measure";

/**
 * WHAT IS LEFT, AND WHAT THAT COSTS PER WEEK.
 *
 * The path page has always been able to say what a journey costs in total —
 * "93 titles · 371h" — and that number is honest and slightly paralysing. It is
 * the price of the whole thing, which is not the question somebody halfway
 * through is asking. They want to know what is LEFT, and whether they will
 * make it.
 *
 * So this is the same arithmetic, done against the watched set and against the
 * target's release date: hours remaining, and the pace that clears them before
 * the thing you are waiting for arrives. A viewer with 227 hours and 17 weeks
 * needs 13 hours a week, and being told that is the difference between a list
 * and a plan.
 *
 * IT GOES IN THE THREAD'S OWN `progress` SLOT, which has existed unused since
 * the component was written: "ties progress to the signature element rather
 * than bolting a separate bar onto the page". That was the right instinct and
 * nothing had ever filled it.
 *
 * RENDERS NOTHING UNTIL HYDRATED, and nothing at all until something is ticked.
 * The server does not know who you are, and a pace of "0 watched, 371 hours to
 * go" is not encouragement, it is an invoice.
 */
export function Pace({
  path,
  targetName,
  releaseDate,
}: {
  /** What comes BEFORE the target, in order, with runtimes in minutes. */
  path: Measured[];
  /** The target's name in the page's language, for "left before X". */
  targetName: string;
  /** The target's release date. Only a FUTURE one produces a deadline. */
  releaseDate: string;
}) {
  const t = useTranslations("pace");
  const watched = useWatched();
  const hydrated = useHydrated();

  if (!hydrated) return null;

  /* The same measure the thread's red fill uses (lib/measure): share of the
     running time watched, over what comes before the target. */
  const m = measure(path, watched);
  if (m.doneCount === 0) return null;

  /**
   * DONE SAYS DONE. It used to read "0 titles left · 0 hours left", which is
   * true and tells the reader nothing they want to hear.
   */
  if (m.complete) {
    return (
      <p className="pace pace-done" aria-live="polite">
        <span className="pace-bar" aria-hidden="true">
          <span className="pace-fill" data-pct={100} />
        </span>
        <span className="pace-figures">
          <span>{t("allDone", { target: targetName })}</span>
        </span>
      </p>
    );
  }

  /**
   * A DEADLINE ONLY IF THERE IS ONE. Most targets came out years ago, and
   * inventing urgency about Iron Man would be a lie the rest of the site does
   * not tell. Days are counted to LOCAL midnight of a full date (see
   * lib/release-day); a bare year gets no deadline. The target itself is not
   * in the hours: you watch it at the premiere, which is the deadline.
   *
   * PER DAY UNDER TWO WEEKS. A weekly rate rounded up from five days read
   * "35 hrs/week to finish in 1 week" when the reader had five evenings, so
   * close to the date the rate is per day, which is the real question.
   */
  const days = daysUntil(releaseDate);
  const hasDeadline = days !== null && days > 0 && m.leftMin > 0;
  const daily = hasDeadline && days < 14;
  const weeks = hasDeadline ? Math.ceil(days / 7) : 0;
  const rate = !hasDeadline
    ? 0
    : Math.ceil(m.leftMin / 60 / (daily ? days : weeks));
  /* Under an hour, minutes: forty minutes left rounded to "1 hour", and
     twenty to "0 hours" with a title still unwatched. */
  const underHour = m.leftMin < 60;
  const timeLeft = underHour ? m.leftMin : Math.round(m.leftMin / 60);
  const plus = m.leftUnknown ? "+" : "";

  return (
    <p className="pace" aria-live="polite">
      <span className="pace-bar" aria-hidden="true">
        <span className="pace-fill" data-pct={bucket(m.pct)} />
      </span>
      <span className="pace-figures">
        <span>
          <b className="tabular">{m.pct}%</b> {t("done")}
        </span>
        {(m.leftMin > 0 || m.leftUnknown) && (
          <span>
            <b className="tabular">
              {timeLeft}
              {plus}
            </b>{" "}
            {underHour
              ? t("minutesLeft", { n: timeLeft })
              : t("hoursLeft", { n: timeLeft })}
          </span>
        )}
        {/* Last: it carries the target's name and is the long one, so on a
            phone it takes its own line and the two short figures share one. */}
        <span>
          <b className="tabular">{m.leftCount}</b>{" "}
          {t("titlesLeftBefore", { n: m.leftCount, target: targetName })}
        </span>
        {hasDeadline && (
          <span className="pace-target">
            <b className="tabular">{rate}</b>{" "}
            {daily ? t("perDay", { days, rate }) : t("perWeek", { weeks, rate })}
          </span>
        )}
      </span>
    </p>
  );
}
