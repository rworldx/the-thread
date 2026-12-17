"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useHydrated, useWatched } from "@/lib/progress";
import { fitBudget } from "@/lib/budget";
import { onRadioKeys, tabStop } from "./radio-keys";

/**
 * "SHORT ON TIME?" Pick the hours you have; get the titles that matter most
 * for this one, in watch order. The ranking is done on the server (see
 * lib/budget); this only fills it, and leaves out what you've ticked, since
 * a film you've seen costs no time.
 */
const HOURS = [3, 6, 10, 20] as const;

export type BudgetItem = { id: string; name: string; runtimeMin: number | null; label: string };

export function BudgetPlanner({
  items,
  ranked,
  locale,
}: {
  /** The essentials, in path order. */
  items: BudgetItem[];
  /** The same ids, most important first. */
  ranked: string[];
  locale: string;
}) {
  const t = useTranslations("budget");
  const watched = useWatched();
  const hydrated = useHydrated();
  const [hours, setHours] = useState<number | null>(null);

  const open = hydrated ? items.filter((x) => !watched.has(x.id)) : items;
  const result = hours === null ? null : fitBudget(open, ranked, hours * 60);
  const used = result?.used ?? 0;

  return (
    <div className="budget">
      <h3 className="budget-heading">{t("heading")}</h3>
      {/* Read out with the question; on screen the chips explain
          themselves, and a paragraph here made a box out of one row. */}
      <p className="budget-lead sr-only">{t("lead")}</p>
      <div
        role="radiogroup"
        aria-label={t("heading")}
        className="budget-chips"
        onKeyDown={onRadioKeys}
      >
        {HOURS.map((h, i) => (
          <button
            key={h}
            type="button"
            role="radio"
            aria-checked={hours === h}
            tabIndex={tabStop(hours === h, i === 0, hours !== null)}
            className="chip"
            onClick={() => setHours(h)}
          >
            {t("option", { n: h })}
          </button>
        ))}
      </div>

      {result && (
        <div className="budget-result" role="status" aria-live="polite">
          {open.length === 0 ? (
            <p>{t("allWatched")}</p>
          ) : result.picked.length === 0 ? (
            <p>{t("nothingFits", { n: hours! })}</p>
          ) : (
            <>
              <p className="budget-summary">
                <bdi>
                  {t("summary", {
                    n: result.picked.length,
                    h: Math.floor(used / 60),
                    m: used % 60,
                  })}
                </bdi>
              </p>
              {open.length > result.picked.length && (
                <p className="budget-left">
                  {t("leftOut", { n: open.length - result.picked.length })}
                </p>
              )}
              <ol className="budget-list">
                {result.picked.map((x) => (
                  <li key={x.id}>
                    <Link href={`/${locale}/path/${x.id}`}>
                      <bdi>{x.name}</bdi>
                    </Link>{" "}
                    <span className="budget-runtime">
                      <bdi>{x.label}</bdi>
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}
    </div>
  );
}
