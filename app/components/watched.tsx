"use client";

import { useTranslations } from "next-intl";
import { toggleWatched, useHydrated, useWatched } from "@/lib/progress";

/**
 * A watched checkbox per row, and the counter that tracks them.
 *
 * Both read through `useSyncExternalStore` with a server snapshot, so the server
 * renders "nothing watched" and the client adopts the stored set in one commit.
 * Reading localStorage during render would mismatch and make React discard and
 * rebuild the DOM — 130 panels flashing on the order page, announced only by a
 * console warning nobody reads.
 */

/**
 * `showLabel` is for the title hero, where this is the only checkbox on the
 * screen. In a 130-row list the row IS the label and a repeated word beside
 * every tick would be noise; standing alone under a poster, an unlabelled 20px
 * box is a control with nothing to say what it does. The accessible name is
 * the full "Mark X as watched" either way.
 */
export function WatchedCheck({
  id,
  title,
  showLabel = false,
}: {
  id: string;
  title: string;
  showLabel?: boolean;
}) {
  const t = useTranslations("progress");
  const watched = useWatched();
  const on = watched.has(id);

  return (
    <label className={showLabel ? "watched watched-labelled" : "watched"}>
      <input
        type="checkbox"
        checked={on}
        onChange={() => toggleWatched(id)}
        aria-label={t("markWatched", { title })}
      />
      <span aria-hidden="true">{on ? "✓" : ""}</span>
      {showLabel && <span className="watched-label">{t("watchedShort")}</span>}
    </label>
  );
}

/**
 * The progress counter, as three columns rather than one dotted string.
 *
 * It read "0 of 130 watched · ~0h done · ~747h left": three middle dots on one
 * line, with the dot doing the work a column should do. The separator is now a
 * hairline between fields, the same one the panel meta row uses, so the two
 * places numbers appear on this page are separated the same way.
 *
 * Renders the neutral state until hydrated, so the number never jumps from a
 * server-rendered guess to a different client one.
 */
export function WatchedCounter({
  ids,
  minutes,
}: {
  ids: string[];
  minutes: Record<string, number | null>;
}) {
  const t = useTranslations("progress");
  const watched = useWatched();
  const hydrated = useHydrated();

  if (!hydrated) return <span className="watched-counter" aria-hidden="true" />;

  const done = ids.filter((id) => watched.has(id));
  const mins = (list: string[]) =>
    list.reduce((n, id) => n + (minutes[id] ?? 0), 0);
  const hours = (n: number) => Math.round(n / 60);

  return (
    <span className="watched-counter" role="status" aria-live="polite">
      <bdi>{t("countWatched", { done: done.length, total: ids.length })}</bdi>
      <bdi>{t("countDone", { watchedHours: hours(mins(done)) })}</bdi>
      <bdi>
        {t("countLeft", {
          leftHours: hours(mins(ids.filter((id) => !watched.has(id)))),
        })}
      </bdi>
    </span>
  );
}

/**
 * The thread's red progress fill tracks watched state rather than a separate
 * bar — progress ties to the signature element instead of bolting onto it.
 */
export function ThreadProgress({ ids }: { ids: string[] }) {
  const watched = useWatched();
  const hydrated = useHydrated();
  if (!hydrated || ids.length === 0) return null;

  // The furthest watched item, so the fill reads as "how far along the thread"
  // rather than "how many ticked", which is what a viewer actually means.
  let furthest = -1;
  ids.forEach((id, i) => {
    if (watched.has(id)) furthest = i;
  });
  if (furthest < 0) return null;

  /**
   * Bucketed to 5% and expressed as a data attribute, NOT an inline style.
   * A per-item value in `style` is exactly what the CSP blocks — the same trap
   * as the poster tints and the old grid-row. Twenty buckets is one CSS rule
   * each and indistinguishable at any real thread length.
   */
  /**
   * ANY progress shows at least one bucket.
   *
   * `Math.round` alone meant that on the 72-title MCU timeline, ticking the
   * first film gave 1/72 = 1.4%, which rounds to 0 and rendered a fill of zero
   * height. The reader ticks a box, the line does not move, and the only
   * conclusion available to them is that it is broken. It was invisible on the
   * 22-title spine this was written against, where one tick is already 5%.
   */
  const raw = ((furthest + 1) / ids.length) * 20;
  const pct = Math.max(1, Math.round(raw)) * 5;
  return <div className="thread-fill" data-pct={pct} aria-hidden="true" />;
}
