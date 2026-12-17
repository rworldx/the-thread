"use client";

import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { LOCALES, isLocale, type Locale } from "@/lib/locales";

/**
 * EN / ع, on the current page.
 *
 * This was simply MISSING. The header carried a theme switch and a spoiler
 * toggle and no way to change language at all, on a site whose entire
 * differentiator is that it is bilingual. Someone landing on `/en` had to edit
 * the URL by hand to reach the Arabic they came for.
 *
 * A LINK, not a button with a router call. Every route is prerendered in both
 * locales, so the Arabic twin of the current page is a real URL that already
 * exists: `/en/characters/wolverine` swaps to `/ar/characters/wolverine`. A
 * link gets middle-click, open-in-new-tab, copy-link-address and the browser's
 * own prefetch for free, and it still works with no JavaScript.
 *
 * `usePathname` is the only reason this is a client component. It cannot be
 * done on the server because the layout does not know which route rendered it.
 */
export function LocaleSwitch({
  locale,
  full = false,
}: {
  locale: string;
  /** The footer spells the language out; the header uses one letter. */
  full?: boolean;
}) {
  const t = useTranslations("locale");
  const pathname = usePathname();
  const router = useRouter();

  const other: Locale = LOCALES.find((l) => l !== locale) ?? "en";

  /**
   * Swap the FIRST segment only. Replacing every occurrence would rewrite an id
   * that happens to contain the locale, and `/en/path/agent-carter` is exactly
   * the shape where that bites.
   */
  const segments = (pathname ?? `/${locale}`).split("/");
  if (isLocale(segments[1] ?? "")) segments[1] = other;
  const href = segments.join("/") || `/${other}`;

  return (
    <Link
      className={full ? "footer-lang" : "locale-switch"}
      href={href}
      lang={other}
      hrefLang={other}
      aria-label={t("switchTo")}
      onClick={(e) => switchWithTransition(e, href, other, router)}
    >
      {/* The label is the language you would GET, written in that language.
          "AR" set in Latin on an English page tells an Arabic reader nothing;
          "ع" is legible to exactly the person who wants it. */}
      {full ? (other === "ar" ? "العربية" : "English") : other === "ar" ? "ع" : "EN"}
    </Link>
  );
}

type Transition = { finished: Promise<void> };
type DocWithVT = Document & {
  startViewTransition?: (
    arg: { update: () => Promise<void>; types: string[] } | (() => Promise<void>),
  ) => Transition;
};

/**
 * THE SWITCH ANIMATES, the way StudyNest does it: the old page fades out and
 * the new one fades in, each sliding a little along the reading direction
 * being switched to (CSS in globals.css, keyed on the transition type).
 *
 * Changing EN and AR rebuilds the whole tree, <html lang dir> included, and
 * React does not animate that, so the browser's view transition is started
 * here. Its update resolves when the new language is actually on <html>, so
 * the snapshot is taken of the finished page; a 1.5s cap means a slow
 * network never leaves the screen frozen (the browser aborts at 4s).
 *
 * Plain clicks only. Cmd-click, middle-click and the rest keep the link's own
 * behaviour, and so do browsers without view transitions or readers who asked
 * for reduced motion.
 */
function switchWithTransition(
  e: MouseEvent<HTMLAnchorElement>,
  href: string,
  to: Locale,
  router: ReturnType<typeof useRouter>,
) {
  const doc = document as DocWithVT;
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    !doc.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  e.preventDefault();
  const root = document.documentElement;
  const update = () =>
    new Promise<void>((resolve) => {
      const done = () => {
        observer.disconnect();
        clearTimeout(cap);
        // NOT requestAnimationFrame: the browser holds frames while a view
        // transition waits for its update, so a frame-wait never returns and
        // the transition times out. The DOM is already updated here.
        resolve();
      };
      const observer = new MutationObserver(() => {
        if (document.documentElement.lang === to) done();
      });
      observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
      observer.observe(document, { childList: true, subtree: false });
      const cap = setTimeout(done, 1500);
      router.push(href);
    });
  try {
    doc.startViewTransition({ update, types: [to === "ar" ? "lang-rtl" : "lang-ltr"] });
  } catch {
    // Older engines take only a callback and no types: animate without the
    // direction rather than not at all.
    doc.startViewTransition(update);
  }
}
