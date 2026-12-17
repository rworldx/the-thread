import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeParams } from "@/lib/locales";
import { social } from "@/lib/page-meta";
import { TierPage } from "./tier-page";

export function generateStaticParams() {
  return localeParams();
}

async function baseMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tiers" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function TierListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TierPage locale={locale} kind="projects" />;
}

export const generateMetadata = social(baseMetadata, () => "/tier-list");
