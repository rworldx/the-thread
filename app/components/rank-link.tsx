"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useVersionChoices } from "@/lib/version-choice";

/** The card the characters grid should land on when it next opens. Per tab. */
export const RETURN_KEY = "chars:return";

/**
 * THE POWER RANK, AS A WAY TO THE CARD ITSELF. "#198 of 716" opened the
 * Strongest list at the top, 197 cards above the one the reader asked about.
 * It leaves the same note a clicked card does, so the grid scrolls to it.
 *
 * A form only has a card while versions are shown. So does a base whose card
 * wears another form: with Thanos set to the Heart of the Universe, his own
 * card is in the full list only.
 */
export function RankLink({
  locale,
  card,
  form,
  children,
}: {
  locale: string;
  /** The card's id in the grid: "thanos", or "thanos/infinity-gauntlet". */
  card: string;
  form: boolean;
  children: ReactNode;
}) {
  const choices = useVersionChoices();
  const all = form || Boolean(choices[card]);
  return (
    <Link
      href={`/${locale}/characters?sort=power${all ? "&show=all" : ""}`}
      /* Not onClick: that also runs for a new tab, which has its own storage,
         and the note would wait in this one. */
      onNavigate={() => {
        try {
          sessionStorage.setItem(RETURN_KEY, card);
        } catch {
          /* Storage refused: the list still opens, at the top. */
        }
      }}
    >
      {children}
    </Link>
  );
}
