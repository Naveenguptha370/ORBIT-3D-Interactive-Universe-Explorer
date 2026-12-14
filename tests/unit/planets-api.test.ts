import { describe, expect, it } from "vitest";
import { GET as getPlanets } from "@/app/api/planets/route";
import { GET as getPlanetBySlug } from "@/app/api/planets/[slug]/route";

describe("Planets API routes", () => {
  it("returns all 8 planets from GET /api/planets", async () => {
    const res = await getPlanets();
    const body = (await res.json()) as { count: number; planets: unknown[] };
    expect(res.status).toBe(200);
    expect(body.count).toBe(8);
    expect(body.planets).toHaveLength(8);
  });

  it("returns planet detail and 404 for unknown slug", async () => {
    const okRes = await getPlanetBySlug(new Request("http://localhost"), {
      params: Promise.resolve({ slug: "saturn" }),
    });
    expect(okRes.status).toBe(200);

    const notFoundRes = await getPlanetBySlug(new Request("http://localhost"), {
      params: Promise.resolve({ slug: "krypton" }),
    });
    expect(notFoundRes.status).toBe(404);
  });
});
