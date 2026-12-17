"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { imageSources } from "@/image-loader";
import { SafeImage } from "./safe-image";
import { initials } from "./portrait";

/**
 * A CAST PHOTO, LARGE.
 *
 * Pressing a face in the cast rail opens that actor's photo full screen, in
 * the same frame as the poster viewer, with their name and role under it and
 * a way on to the character when the page has one. Previous and next move
 * through the whole cast, arrow keys and swipe included.
 *
 * The rail's photos are `w185`; this one is `h632`, TMDB's large profile
 * size, fetched only when somebody opens it. The faces either side are
 * fetched quietly once the viewer is open.
 */

export type CastItem = {
  actor: string;
  character: string;
  photo: string | null;
  href: string | null;
};

const LARGE = "https://image.tmdb.org/t/p/h632";
/* `exact`: the loader maps sizes onto TMDB's published WIDTHS, and h632 is a
   height. Rewritten, it became a w632 that TMDB does not publish. */
const large = (p: string) => imageSources(`${LARGE}${p}`, 632, [], { exact: true });

export function CastViewer({ items, children }: { items: CastItem[]; children: ReactNode }) {
  const t = useTranslations("title");
  const rtl = useLocale() === "ar";
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const total = items.length;

  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + total) % total)),
    [total],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open !== null && !el.open) el.showModal();
    if (open === null && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    for (const d of [1, -1]) {
      const p = items[(open + d + total) % total]?.photo;
      const src = p ? large(p)[0] : null;
      if (src) new Image().src = src;
    }
  }, [open, items, total]);

  const onListClick = (e: React.MouseEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-cast]");
    if (!card) return;
    const i = Number(card.dataset.cast);
    if (!Number.isInteger(i) || !items[i]) return;
    opener.current = card;
    setOpen(i);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    step((e.key === "ArrowRight") !== rtl ? 1 : -1);
  };

  const c = open === null ? null : items[open];

  return (
    <>
      <div onClick={onListClick}>{children}</div>

      <dialog
        ref={ref}
        className="lightbox player cast-viewer"
        aria-label={c?.actor}
        onKeyDown={onKey}
        onClose={() => {
          setOpen(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          const el = e.target as HTMLElement;
          if (el === ref.current || el.classList.contains("lightbox-stage")) setOpen(null);
        }}
      >
        {c && (
          <>
            <div className="lightbox-bar">
              <p className="lightbox-count" aria-live="polite">
                {t("posterOf", { n: (open ?? 0) + 1, total })}
              </p>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setOpen(null)}
                aria-label={t("closeGallery")}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div
              className="lightbox-stage"
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                const s = swipe.current;
                swipe.current = null;
                if (!s) return;
                const dx = e.clientX - s.x;
                const dy = e.clientY - s.y;
                if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
                step((dx < 0) !== rtl ? 1 : -1);
              }}
              onPointerCancel={() => (swipe.current = null)}
            >
              {c.photo ? (
                <SafeImage
                  key={c.photo}
                  className="lightbox-img"
                  sources={large(c.photo)}
                  fallback={<span className="cast-viewer-gap" aria-hidden="true">
                    {initials(c.actor)}
                  </span>}
                  alt={c.actor}
                  width={421}
                  height={632}
                  sizes="(max-width: 48rem) 80vw, 420px"
                  draggable={false}
                />
              ) : (
                <span className="cast-viewer-gap" aria-hidden="true">
                    {initials(c.actor)}
                  </span>
              )}
            </div>

            <div className="lightbox-nav player-nav">
              <button
                type="button"
                className="lightbox-step"
                data-dir="prev"
                onClick={() => step(-1)}
                aria-label={t("prevItem")}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="player-meta">
                <span className="cast-viewer-actor">
                  <bdi>{c.actor}</bdi>
                </span>
                <span className="cast-viewer-role">
                  <bdi>{c.character}</bdi>
                </span>
                {c.href && (
                  <Link className="player-out" href={c.href}>
                    {t("characterPage")}
                  </Link>
                )}
              </div>
              <button
                type="button"
                className="lightbox-step"
                data-dir="next"
                onClick={() => step(1)}
                aria-label={t("nextItem")}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
