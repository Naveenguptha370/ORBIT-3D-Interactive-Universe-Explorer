import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { VERIFIED_PLANETS } from "@/data/planets";

describe("SEO metadata routes", () => {
  it("generates robots rules disallowing API endpoints and pointing to sitemap", () => {
    const config = robots();
    expect(config.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    });
    expect(config.sitemap).toMatch(/\/sitemap\.xml$/);
  });

  it("includes static routes and every verified planet detail route in sitemap", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.some((url) => url.endsWith("/explore"))).toBe(true);
    expect(urls.some((url) => url.endsWith("/asteroids"))).toBe(true);
    for (const planet of VERIFIED_PLANETS) {
      expect(urls.some((url) => url.endsWith(`/planets/${planet.slug}`))).toBe(
        true
      );
    }
  });
});
