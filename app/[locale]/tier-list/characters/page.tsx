import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeParams } from "@/lib/locales";
import { social } from "@/lib/page-meta";
import { TierPage } from "../tier-page";

export function generateStaticParams() {
  return localeParams();
}

async function baseMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tiers" });
  return { title: t("metaTitleCharacters"), description: t("metaDescriptionCharacters") };
}

export default async function CharacterTierListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TierPage locale={locale} kind="characters" />;
}

export const generateMetadata = social(baseMetadata, () => "/tier-list/characters");
