import { describe, expect, it } from "vitest";
import { VERIFIED_PLANETS, planetRecordSchema } from "@/data/planets";
import { VERIFIED_CELESTIAL_OBJECTS } from "@/data/moons";

describe("Verified solar system seed dataset", () => {
  it("contains all 8 planets in ascending order from the Sun", () => {
    expect(VERIFIED_PLANETS).toHaveLength(8);
    const orders = VERIFIED_PLANETS.map((p) => p.orderFromSun);
    expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("validates every planet record against planetRecordSchema", () => {
    for (const planet of VERIFIED_PLANETS) {
      const parsed = planetRecordSchema.safeParse(planet);
      expect(parsed.success, `Failed validation for ${planet.name}`).toBe(true);
    }
  });

  it("links moons to valid parent planet slugs", () => {
    const planetSlugs = new Set(VERIFIED_PLANETS.map((p) => p.slug));
    for (const obj of VERIFIED_CELESTIAL_OBJECTS) {
      if (obj.parentPlanetSlug) {
        expect(planetSlugs.has(obj.parentPlanetSlug)).toBe(true);
      }
    }
  });
});
