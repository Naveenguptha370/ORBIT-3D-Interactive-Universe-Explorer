import { VERIFIED_PLANETS, type PlanetRecord } from "@/data/planets";
import {
  VERIFIED_CELESTIAL_OBJECTS,
  type CelestialObjectSeed,
} from "@/data/moons";

export function getPlanetBySlug(slug: string): PlanetRecord | undefined {
  return VERIFIED_PLANETS.find((p) => p.slug === slug);
}

export function getPlanetsByCategory(
  category: PlanetRecord["category"] | "All"
): PlanetRecord[] {
  if (category === "All") return VERIFIED_PLANETS;
  return VERIFIED_PLANETS.filter((p) => p.category === category);
}

export function getMoonsForPlanet(planetSlug: string): CelestialObjectSeed[] {
  return VERIFIED_CELESTIAL_OBJECTS.filter(
    (obj) => obj.parentPlanetSlug === planetSlug
  );
}
