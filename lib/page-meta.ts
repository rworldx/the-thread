import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

/**
 * EVERY PAGE ITS OWN SHARE CARD.
 *
 * The layout sets `openGraph` and `twitter` with the site name and tagline,
 * and Next merges those objects SHALLOWLY: a page that sets only `title` and
 * `description` keeps the layout's whole `openGraph`. So every link shared to
 * WhatsApp or X read "The Thread", tagline, whatever the page. This wraps a
 * page's own metadata and copies its title and description into both cards,
 * and adds the canonical URL and the en/ar alternates search engines use to
 * pair the two languages.
 *
 * `path` is the route after the locale ("/path/iron-man"), from the params.
 */
export function social<P extends { locale: string }>(
  base: (a: { params: Promise<P> }) => Promise<Metadata>,
  path: (p: P) => string,
  /** The page's own card, where it has one; the locale's site card if not. */
  image?: (p: P) => string,
) {
  return async (a: { params: Promise<P> }): Promise<Metadata> => {
    const [m, p] = await Promise.all([base(a), a.params]);
    const t = await getTranslations({ locale: p.locale, namespace: "site" });
    const name = t("name");
    const own = typeof m.title === "string" ? m.title : null;
    const title = own ? `${own} · ${name}` : name;
    const description = m.description ?? t("tagline");
    const rest = path(p);
    const url = `/${p.locale}${rest}`;
    /* THE PICTURE, NAMED. Setting `openGraph` here replaced the layout's
       whole object, and the locale card from opengraph-image.tsx went with
       it: every page but the home page shared as text only. */
    const card = {
      url: image ? image(p) : `/${p.locale}/opengraph-image`,
      width: 1200,
      height: 630,
      type: "image/png",
      alt: name,
    };
    return {
      ...m,
      openGraph: {
        type: "website",
        siteName: name,
        title,
        description,
        url,
        locale: p.locale === "ar" ? "ar_SA" : "en_US",
        images: [card],
      },
      twitter: { card: "summary_large_image", title, description, images: [card] },
      alternates: {
        canonical: url,
        languages: { en: `/en${rest}`, ar: `/ar${rest}`, "x-default": `/en${rest}` },
      },
    };
  };
}
