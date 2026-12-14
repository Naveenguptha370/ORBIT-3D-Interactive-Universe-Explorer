import type { MetadataRoute } from "next";
import { VERIFIED_PLANETS } from "@/data/planets";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const staticRoutes = [
    "",
    "/explore",
    "/planets",
    "/earth",
    "/discoveries",
    "/asteroids",
    "/dashboard",
    "/favorites",
    "/settings",
  ];

  const planetRoutes = VERIFIED_PLANETS.map((p) => `/planets/${p.slug}`);

  return [...staticRoutes, ...planetRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "/asteroids" || route === "/discoveries" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/explore" ? 0.9 : 0.8,
  }));
}
