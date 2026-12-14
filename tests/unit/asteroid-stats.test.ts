import { describe, expect, it } from "vitest";
import { computeAsteroidStats } from "@/lib/astronomy/asteroidStats";
import { type AsteroidEventItem } from "@/lib/api/neows";

const SAMPLE: AsteroidEventItem[] = [
  {
    neoReferenceId: "1",
    name: "2026 AB",
    nasaJplUrl: null,
    absoluteMagnitudeH: 21,
    estimatedDiameterMinKm: 0.1,
    estimatedDiameterMaxKm: 0.25,
    isPotentiallyHazardous: false,
    isSentryObject: false,
    closeApproachDate: "2026-12-14",
    relativeVelocityKmS: 12.4,
    relativeVelocityKmH: 44640,
    missDistanceKm: 1_500_000,
    missDistanceLunar: 3.9,
    orbitingBody: "Earth",
    source: "NASA NeoWs",
    retrievedAt: "2026-12-14T00:00:00Z",
  },
  {
    neoReferenceId: "2",
    name: "2026 CD",
    nasaJplUrl: null,
    absoluteMagnitudeH: 19,
    estimatedDiameterMinKm: 0.4,
    estimatedDiameterMaxKm: 0.85,
    isPotentiallyHazardous: true,
    isSentryObject: false,
    closeApproachDate: "2026-12-15",
    relativeVelocityKmS: 20.1,
    relativeVelocityKmH: 72360,
    missDistanceKm: 900_000,
    missDistanceLunar: 2.34,
    orbitingBody: "Earth",
    source: "NASA NeoWs",
    retrievedAt: "2026-12-14T00:00:00Z",
  },
];

describe("computeAsteroidStats", () => {
  it("computes total, hazardous count, largest diameter, and closest approach", () => {
    const stats = computeAsteroidStats(SAMPLE);
    expect(stats.totalCount).toBe(2);
    expect(stats.hazardousCount).toBe(1);
    expect(stats.largestDiameterKm).toBe(0.85);
    expect(stats.closestApproach?.neoReferenceId).toBe("2");
  });

  it("handles empty list gracefully", () => {
    const stats = computeAsteroidStats([]);
    expect(stats.totalCount).toBe(0);
    expect(stats.closestApproach).toBeNull();
  });
});
