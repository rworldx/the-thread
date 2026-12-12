import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site-url";

/**
 * Everything is public. The one thing to keep out is a preview deployment:
 * its pages duplicate production's, so only the production domain (or a
 * custom NEXT_PUBLIC_SITE_URL) invites crawlers at all.
 */
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";
  return {
    rules: preview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
