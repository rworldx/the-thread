/**
 * THE SITE'S OWN ADDRESS, in one place.
 *
 * The layout's `metadataBase`, the sitemap, robots.txt and the JSON-LD all
 * need absolute URLs, and four copies of this fallback chain would drift.
 * NEXT_PUBLIC_SITE_URL wins (a custom domain); then Vercel's production
 * domain; then the deployment URL (previews); then localhost, so dev never
 * pretends to be production.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")
).replace(/\/$/, "");

/** An absolute URL for a site path ("/en/path/iron-man"). */
export function absolute(path: string): string {
  return `${SITE_URL}${path}`;
}
