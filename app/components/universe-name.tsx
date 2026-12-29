import type { useTranslations } from "next-intl";
import type { Collection } from "@/lib/collections";

/** The universes that were one studio's, and only that studio's. */
export const STUDIO_OF = ["x-men", "fantastic-four", "spider-verse", "defenders"] as const;

export const studioOf = (id: Collection) => STUDIO_OF.find((s) => s === id);

/**
 * A UNIVERSE'S NAME, AND WHOSE IT WAS. "X-Men" alone promised every X-Men
 * title, and these pages hold Fox's. The studio is the smaller word: a reader
 * looks for the X-Men first and for Fox second.
 */
export function UniverseName({
  id,
  t,
}: {
  id: Collection;
  t: ReturnType<typeof useTranslations<never>>;
}) {
  const studio = studioOf(id);
  return (
    <>
      {t(`universes.name.${id}`)}
      {studio && <> <span className="universe-studio">{t(`universes.studio.${studio}`)}</span></>}
    </>
  );
}
