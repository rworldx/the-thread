"use client";

import { useTranslations } from "next-intl";
import { useHydrated } from "@/lib/progress";
import { daysUntil } from "@/lib/release-day";

/**
 * "OUT IN 5 DAYS", THEN "OUT TOMORROW", THEN "OUT TODAY".
 *
 * Client-only, because the page is cached for an hour and prerendered: a day
 * count baked in at build time would be wrong by the next morning. It renders
 * nothing on the server and fills in on hydration, counting to LOCAL midnight
 * of the opening day. Within 60 days only: a countdown to a film two years out
 * is noise. After the day it disappears; "upcoming" logic elsewhere takes over.
 */
export function Countdown({ releaseDate }: { releaseDate: string }) {
  const t = useTranslations("countdown");
  const hydrated = useHydrated();
  if (!hydrated) return null;
  const days = daysUntil(releaseDate);
  if (days === null || days < 0 || days > 60) return null;
  return (
    <span className="countdown" data-today={days === 0 ? "true" : undefined}>
      {days === 0 ? t("today") : t("days", { days })}
    </span>
  );
}
