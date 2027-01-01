import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Which address the site says is its own. Canonical links, share cards, the
 * sitemap, robots.txt and the structured data are all built on it, and a wrong
 * one is invisible on the page.
 */

const VARS = ["NEXT_PUBLIC_SITE_URL", "VERCEL_PROJECT_PRODUCTION_URL", "VERCEL_URL"];

async function load(env: Record<string, string> = {}) {
  for (const k of VARS) vi.stubEnv(k, env[k]);
  return import("@/lib/site-url");
}

describe("the site's own address", () => {
  beforeEach(() => vi.resetModules());
  afterEach(() => vi.unstubAllEnvs());

  it("is the marvel address when Vercel offers the older, shorter one", async () => {
    const { SITE_URL, absolute } = await load({
      VERCEL_PROJECT_PRODUCTION_URL: "the-thread-eta.vercel.app",
      VERCEL_URL: "the-thread-abc123.vercel.app",
    });
    expect(SITE_URL).toBe("https://the-thread-marvel.vercel.app");
    expect(absolute("/")).toBe("https://the-thread-marvel.vercel.app/");
    expect(absolute("/en")).toBe("https://the-thread-marvel.vercel.app/en");
  });

  it("follows a custom domain added in Vercel", async () => {
    const { SITE_URL } = await load({ VERCEL_PROJECT_PRODUCTION_URL: "example.com" });
    expect(SITE_URL).toBe("https://example.com");
  });

  it("lets NEXT_PUBLIC_SITE_URL win, without its trailing slash", async () => {
    const { SITE_URL } = await load({
      NEXT_PUBLIC_SITE_URL: "https://example.org/",
      VERCEL_PROJECT_PRODUCTION_URL: "the-thread-eta.vercel.app",
    });
    expect(SITE_URL).toBe("https://example.org");
  });

  it("is localhost off Vercel", async () => {
    const { SITE_URL } = await load();
    expect(SITE_URL).toBe("http://localhost:3000");
  });
});
