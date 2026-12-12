"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowIcon } from "@/app/components/icons";

/**
 * THE SITE'S OWN 404.
 *
 * Every bad slug and every unmatched URL under a locale used to fall through
 * to Next's stock page: unstyled, in English only, with no way back except the
 * browser's. This renders inside the locale layout, so the header, the theme
 * and the reading direction are all the reader's own.
 *
 * A client component because `not-found` receives no params, and the locale
 * the layout already resolved is what `useLocale` reads.
 */
export default function NotFound() {
  const t = useTranslations("notFound");
  const locale = useLocale();
  return (
    <main id="main" tabIndex={-1} className="not-found">
      <header className="page-head">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>{t("title")}</h1>
        <p className="page-lede">{t("body")}</p>
      </header>
      <p className="not-found-actions">
        <Link className="cta" href={`/${locale}`}>
          {t("home")}
          <ArrowIcon />
        </Link>
        <Link className="section-link" href={`/${locale}/universes/mcu`}>
          {t("mcu")}
          <ArrowIcon />
        </Link>
      </p>
    </main>
  );
}
