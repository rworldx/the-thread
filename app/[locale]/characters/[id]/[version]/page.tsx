import { LOCALES } from "@/lib/locales";
import { characterOf } from "@/lib/characters";
import { social } from "@/lib/page-meta";
import { versionOf, versionParams } from "@/lib/versions";
import { renderCharacter } from "../page";

/**
 * A VERSION OF A CHARACTER: World Breaker Hulk at /characters/hulk/world-breaker.
 * The same page as the character's, turned into that form. See
 * content/character-versions.ts.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => versionParams().map((p) => ({ locale, ...p })));
}

type Params = { params: Promise<{ locale: string; id: string; version: string }> };

async function baseMetadata({ params }: Params) {
  const { locale, id, version } = await params;
  const v = versionOf(id, version);
  if (!characterOf(id) || !v) return { title: "Not found" };
  const ar = locale === "ar";
  return {
    title: ar ? v.nameAr : v.nameEn,
    description: ar ? v.origin.ar : v.origin.en,
  };
}

export default async function VersionPage({ params }: Params) {
  const { locale, id, version } = await params;
  return renderCharacter(locale, id, version);
}

export const generateMetadata = social(
  baseMetadata,
  (p) => `/characters/${p.id}/${p.version}`,
);
