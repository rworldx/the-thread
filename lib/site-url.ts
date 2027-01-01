/**
 * THE SITE'S OWN ADDRESS, in one place.
 *
 * The layout's `metadataBase`, the sitemap, robots.txt and the JSON-LD all
 * need absolute URLs, and four copies of this fallback chain would drift.
 * NEXT_PUBLIC_SITE_URL wins (a custom domain); then Vercel's production
 * domain; then the deployment URL (previews); then localhost, so dev never
 * pretends to be production.
 *
 * THE PRODUCTION DOMAIN IS NAMED HERE WHEN IT IS A vercel.app ONE. The project
 * has two, and VERCEL_PROJECT_PRODUCTION_URL is whichever is shorter: the old
 * the-thread-eta. So every canonical link, share picture and sitemap entry
 * named that one to Google while the site is shared by the other. A custom
 * domain added in Vercel is still picked up by itself.
 */
const VERCEL_APP_HOST = "the-thread-marvel.vercel.app";

const productionHost = (host: string) =>
  host.endsWith(".vercel.app") ? VERCEL_APP_HOST : host;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${productionHost(process.env.VERCEL_PROJECT_PRODUCTION_URL)}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")
).replace(/\/$/, "");

/** An absolute URL for a site path ("/en/path/iron-man"). */
export function absolute(path: string): string {
  return `${SITE_URL}${path}`;
}
