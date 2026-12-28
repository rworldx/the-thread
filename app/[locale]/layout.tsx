import { HeadAutoHide } from "@/app/components/head-autohide";
import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site-url";
import { notFound } from "next/navigation";
import { directionOf, isLocale, localeParams } from "@/lib/locales";
import { arReviewed } from "@/content/copy";
import { Search } from "@/app/components/search";
import Link from "next/link";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fontVariables } from "../fonts";
import { OverflowGuard } from "../overflow-guard";
import "../globals.css";
// Generated per-title dominant colours (§14.4). A stylesheet rather than inline
// styles, because a CSP without `unsafe-inline` blocks style attributes.
import "../poster-tints.css";
import { SiteNav } from "@/app/components/site-nav";
import { HeadSettings } from "@/app/components/head-settings";
import { ThreadMark } from "@/app/components/thread-mark";
import { LocaleSwitch } from "@/app/components/locale-switch";
import { SettingsDismiss } from "@/app/components/settings-dismiss";
import { SamePageTop } from "@/app/components/same-page-top";
import { ProgressIsland, ProgressRestore } from "@/app/components/progress-link";

/**
 * One export, not two — Next forbids `metadata` and `generateMetadata` in the
 * same segment.
 *
 * `/ar` renders so the RTL layout can be looked at, but must not be INDEXED
 * while its copy is 130 unreviewed drafts. Rendering and publishing are
 * different questions; `scripts/check-publishable.ts` is the other half of the
 * gate.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return {
    /**
     * `metadataBase` IS WHAT MAKES THE CARD WORK AT ALL.
     *
     * Open Graph requires ABSOLUTE urls. Without a base, Next emits
     * `/en/opengraph-image.png` and every client that reads it — WhatsApp,
     * iMessage, Slack, Discord — resolves it against nothing and shows a grey
     * rectangle. Vercel supplies the deployment host in `VERCEL_URL`; the
     * localhost fallback keeps dev honest rather than pretending to be
     * production.
     */
    metadataBase: new URL(SITE_URL),
    title: { default: t("name"), template: `%s · ${t("name")}` },
    description: t("tagline"),
    /* The image itself is NOT listed here. `app/[locale]/opengraph-image.tsx`
       is a file convention: Next attaches it, with its real dimensions and
       type, to every page under this segment. Repeating it by hand would be a
       second source of truth for one fact. */
    openGraph: {
      type: "website",
      siteName: t("name"),
      title: t("name"),
      description: t("tagline"),
      locale: locale === "ar" ? "ar_SA" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("name"),
      description: t("tagline"),
    },
    /* The home page's pair; every other page sets its own in lib/page-meta. */
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    ...(locale === "ar" && !arReviewed
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Never `maximumScale` or `userScalable: false` — both break WCAG 1.4.4 and
  // strand anyone who zooms.
  colorScheme: "light dark",
  /* THE KEYBOARD SHRINKS THE PAGE instead of covering it (Chrome on Android;
     Safari ignores it and already scrolls the focused field into view). The
     full-screen search then ends above the keyboard, so its last results are
     reachable instead of sitting under the keys. */
  interactiveWidget: "resizes-content",
};

/**
 * This IS the root layout — there is no `app/layout.tsx`. Every route lives
 * under `[locale]`, so the topmost layout is the one that knows the locale, and
 * `lang`/`dir` are read from the segment rather than hardcoded.
 *
 * `LOCALES` currently holds only `en`. Step 7 adds `ar` there; nothing in this
 * file changes, because the stylesheet already keys off `:lang(ar)` and
 * `[dir="rtl"]`, and `directionOf` already knows Arabic is RTL.
 */
export function generateStaticParams() {
  return localeParams();
}

const FOOTER_LISTS = [
  {
    title: "footerWatch",
    links: [
      ["mcu", "universes/mcu"],
      ["universes", "universes"],
      ["projects", "projects"],
    ],
  },
  {
    title: "footerExplore",
    links: [
      ["characters", "characters"],
      ["tierList", "tier-list"],
      ["whatIsMarvel", "what-is-marvel"],
    ],
  },
] as const;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  // Keeps all 264 pages statically rendered. Without it, reading a translation
  // opts the whole tree into dynamic rendering.
  setRequestLocale(locale);
  const t = await getTranslations("site");
  const tn = await getTranslations("nav");

  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        {/* Saves 100–200ms on the first poster once sync has run (§14.2). */}
        <link rel="preconnect" href="https://image.tmdb.org" crossOrigin="" />
      </head>
      <body>
        <NextIntlClientProvider>
          <a className="skip-link" href="#main">
            {tn("skipToContent")}
          </a>
          <OverflowGuard />
          <SettingsDismiss />
          <SamePageTop />
          <HeadAutoHide />
          <header className="site-head">
            {/* The mark leads the wordmark, and it is `aria-hidden` — the
                link's accessible name is the words beside it, and hearing
                "The Thread" twice is noise. */}
            <Link href={`/${locale}`} className="site-name">
              <ThreadMark size={26} />
              <span>{t("name")}</span>
            </Link>
            {/* FIVE DOORS, and they are peers rather than one primary and
                four secondaries. The MCU by itself, everything else by
                universe, every project by filter, characters by person, and
                the history. Every one of them ends in the same place: a title,
                and what to watch before it.

                UNIVERSES WAS MISSING from this bar. The page existed, the
                footer linked to it, and the one row a reader actually uses to
                get around did not — which made "where is the universes page?"
                a question about the nav rather than about the page. */}
            <SiteNav locale={locale} />
            {/* The controls cluster, hairlined off the navigation, so the bar
                reads as "where you can go" and then "how you see it". */}
            {/* Search stays in the open — it is the control people reach for
                most. Everything you set once lives in the disclosure. */}
            <div className="head-tools">
              <Search locale={locale} />
              <HeadSettings locale={locale} />
            </div>
          </header>
          <ProgressRestore />
          <ProgressIsland />
          {children}
          <footer>
            {/* The mark, then two even lists of three: what to watch, and what
                there is to look around in. Every main page is here once. */}
            <div className="footer-grid">
              <div>
                <p className="footer-mark">
                  <Link href={`/${locale}`} translate="no">
                    <ThreadMark size={30} />
                    <span>{t("name")}</span>
                  </Link>
                </p>
                <p className="footer-line">{t("tagline")}</p>
              </div>
              {FOOTER_LISTS.map((list) => (
                <nav key={list.title} className="footer-col" aria-labelledby={`footer-${list.title}`}>
                  <h2 id={`footer-${list.title}`}>{tn(list.title)}</h2>
                  <ul>
                    {list.links.map(([key, path]) => (
                      <li key={key}>
                        <Link href={`/${locale}/${path}`}>{tn(key)}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
            <div className="footer-base">
              <p className="footer-legal">
                {t("copyright", { year: new Date().getFullYear() })} {t("disclaimer")}
              </p>

              {/**
               * THE ONE FIRST-PERSON LINE on the whole site.
               *
               * Everything above it is a record written in the third person. This
               * says a person made it, so it is set in a hand rather than in a
               * weight of the same grotesk as the disclaimer above it — the only
               * script face in the type system, used once.
               */}
              <div className="footer-end">
                <p className="signature">
                  <span className="signature-lead">{t("designedByLead")}</span>
                  <span className="signature-name">Rashid</span>
                </p>
                {/* The other language, spelled out in itself, where people look
                    for it: the bottom of the page. */}
                <LocaleSwitch locale={locale} full />
              </div>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
