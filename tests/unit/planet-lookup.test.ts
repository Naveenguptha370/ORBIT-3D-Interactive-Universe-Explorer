import { describe, expect, it } from "vitest";
import {
  getMoonsForPlanet,
  getPlanetBySlug,
  getPlanetsByCategory,
} from "@/lib/astronomy/planetLookup";

describe("planetLookup helpers", () => {
  it("finds planets by slug and category", () => {
    expect(getPlanetBySlug("jupiter")?.name).toBe("Jupiter");
    expect(getPlanetBySlug("pluto")).toBeUndefined();
    expect(getPlanetsByCategory("All")).toHaveLength(8);
    expect(getPlanetsByCategory("Terrestrial")).toHaveLength(4);
    expect(getPlanetsByCategory("Gas Giant")).toHaveLength(2);
    expect(getPlanetsByCategory("Ice Giant")).toHaveLength(2);
  });

  it("returns verified moons for parent planets", () => {
    const saturnMoons = getMoonsForPlanet("saturn");
    expect(saturnMoons.some((m) => m.slug === "titan")).toBe(true);
    expect(getMoonsForPlanet("mercury")).toHaveLength(0);
  });
});
