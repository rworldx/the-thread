"use client";

import { useTranslations } from "next-intl";
import { useHydrated, useWatched } from "@/lib/progress";
import { daysUntil } from "@/lib/release-day";
import { buildIcs, splitIntoDays, type PlanItem } from "@/lib/ics";

/**
 * "ADD THIS PLAN TO MY CALENDAR", for a title that is coming soon.
 *
 * Pace gives the rate; this gives the evenings. It plans what is still
 * unticked, from today to the day before release, and adds the release
 * itself. Shown only within two months of a full release date: further out,
 * a plan of one film every eleven days is not a plan anyone keeps.
 *
 * The file is made in the browser from the reader's own ticks, so nothing
 * about them is sent anywhere.
 */
const WINDOW_DAYS = 60;

export function CalendarPlan({
  targetId,
  targetName,
  releaseDate,
  items,
  locale,
}: {
  targetId: string;
  targetName: string;
  releaseDate: string;
  /** Titles before the target, in path order, names already in the page's language. */
  items: PlanItem[];
  locale: string;
}) {
  const t = useTranslations("calendar");
  const watched = useWatched();
  const hydrated = useHydrated();

  const days = daysUntil(releaseDate);
  if (!hydrated || days === null || days < 1 || days > WINDOW_DAYS) return null;

  const left = items.filter((x) => !watched.has(x.id));
  const evenings = splitIntoDays(left, days).filter((d) => d.length > 0).length;

  function download() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const ics = buildIcs({
      targetId,
      releaseDate,
      items: left,
      today,
      text: {
        day: (names) => t("event", { names }),
        release: t("release", { title: targetName }),
        footer: t("footer"),
        name: t("name", { title: targetName }),
      },
      url: (id) => `${window.location.origin}/${locale}/path/${id}`,
      now,
    });
    const href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = href;
    a.download = `${targetId}-watch-plan.ics`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  return (
    <div className="progress-link">
      <button type="button" className="progress-link-button" onClick={download}>
        {t("add")}
      </button>
      <p className="progress-link-note">
        {left.length === 0 ? t("onlyRelease") : t("note", { n: left.length, evenings })}
      </p>
    </div>
  );
}
