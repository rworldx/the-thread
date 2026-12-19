"use client";

import { useTranslations } from "next-intl";
import { resetVersions, useVersionChoices } from "@/lib/version-choice";

/**
 * RESET VERSIONS, in Settings: every character the reader turned into one of
 * its forms goes back to its base, on the grid, the Strongest order and the
 * tier board at once. Disabled, with the reason as its title, when nothing
 * has been picked, so it never looks like it did something it did not.
 */
export function VersionReset() {
  const t = useTranslations("nav");
  const picked = Object.keys(useVersionChoices()).length;
  return (
    <button
      type="button"
      className="shield-toggle version-reset"
      onClick={resetVersions}
      disabled={picked === 0}
      title={t(picked === 0 ? "resetVersionsNone" : "resetVersionsHint")}
    >
      {t("resetVersions")}
    </button>
  );
}
