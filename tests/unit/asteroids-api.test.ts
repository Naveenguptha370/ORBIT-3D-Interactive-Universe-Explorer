import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/neows", () => ({
  fetchNearEarthAsteroids: vi.fn().mockResolvedValue({
    source: "NASA NeoWs",
    asteroids: [
      {
        neoReferenceId: "101",
        name: "Apophis",
        nasaJplUrl: null,
        absoluteMagnitudeH: 19.7,
        estimatedDiameterMinKm: 0.3,
        estimatedDiameterMaxKm: 0.37,
        isPotentiallyHazardous: true,
        isSentryObject: false,
        closeApproachDate: "2026-12-14",
        relativeVelocityKmS: 10,
        relativeVelocityKmH: 36000,
        missDistanceKm: 500000,
        missDistanceLunar: 1.3,
        orbitingBody: "Earth",
        source: "NASA NeoWs",
        retrievedAt: "2026-12-14T00:00:00Z",
      },
    ],
  }),
}));

import { GET } from "@/app/api/asteroids/route";

describe("GET /api/asteroids", () => {
  it("validates query params and filters hazardous objects", async () => {
    const badRes = await GET(
      new Request("http://localhost/api/asteroids?start_date=invalid")
    );
    expect(badRes.status).toBe(400);

    const okRes = await GET(
      new Request("http://localhost/api/asteroids?hazardous=true&q=Apophis")
    );
    const body = (await okRes.json()) as { count: number };
    expect(okRes.status).toBe(200);
    expect(body.count).toBe(1);
  });
});
