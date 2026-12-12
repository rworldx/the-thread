"use client";

import { useTranslations } from "next-intl";

/** The skeleton's one line for screen readers, in the page's language. */
export function LoadingStatus() {
  const t = useTranslations("site");
  return (
    <p className="sr-only" role="status">
      {t("loading")}
    </p>
  );
}
