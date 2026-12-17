"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { SafeImage } from "./safe-image";

/**
 * THE HERO PICTURE, LARGE.
 *
 * The art at the top of a character's page and the poster at the top of a
 * title's page were the biggest pictures on the site and the only ones that
 * did nothing when pressed. Now a press opens them full screen, in the same
 * frame as the poster gallery and the cast viewer.
 *
 * The large file is asked for on open, never on page load. The frame is a
 * native `<dialog>`: focus trap, Escape and the inert page come for free.
 */
export function ImageViewer({
  sources,
  alt,
  width,
  height,
  className,
  children,
}: {
  /** The large image's sources, best first. */
  sources: string[];
  alt: string;
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  const t = useTranslations("title");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <>
      <button
        ref={opener}
        type="button"
        className={`image-viewer-open${className ? ` ${className}` : ""}`}
        aria-haspopup="dialog"
        aria-label={t("viewLarger", { name: alt })}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>

      <dialog
        ref={ref}
        className="lightbox"
        aria-label={alt}
        onClose={() => {
          setOpen(false);
          opener.current?.focus({ preventScroll: true });
        }}
        /* A press on the dark area around the picture closes it. */
        onClick={(e) => {
          const el = e.target as HTMLElement;
          if (el === ref.current || el.classList.contains("lightbox-stage")) setOpen(false);
        }}
      >
        {open && (
          <>
            <div className="lightbox-bar">
              <p className="lightbox-count">{alt}</p>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setOpen(false)}
                aria-label={t("closeGallery")}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="lightbox-stage">
              <SafeImage
                className="lightbox-img"
                sources={sources}
                alt={alt}
                width={width}
                height={height}
                sizes="(max-width: 48rem) 92vw, 640px"
                draggable={false}
              />
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
