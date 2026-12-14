import { PrismaClient } from "@prisma/client";
import { VERIFIED_PLANETS } from "../src/data/planets";
import { VERIFIED_CELESTIAL_OBJECTS } from "../src/data/moons";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding ORBIT PostgreSQL database...");

  const planetIdBySlug = new Map<string, string>();

  for (const planet of VERIFIED_PLANETS) {
    const upserted = await prisma.planet.upsert({
      where: { slug: planet.slug },
      update: {
        name: planet.name,
        orderFromSun: planet.orderFromSun,
        category: planet.category,
        tagline: planet.tagline,
        description: planet.description,
        diameterKm: planet.diameterKm,
        massKg: planet.massKg,
        gravityMs2: planet.gravityMs2,
        orbitalPeriodDays: planet.orbitalPeriodDays,
        rotationPeriodHours: planet.rotationPeriodHours,
        meanTempCelsius: planet.meanTempCelsius,
        minTempCelsius: planet.minTempCelsius,
        maxTempCelsius: planet.maxTempCelsius,
        distanceFromSunAU: planet.distanceFromSunAU,
        distanceFromSunKm: planet.distanceFromSunKm,
        axialTiltDeg: planet.axialTiltDeg,
        eccentricity: planet.eccentricity,
        knownMoonsCount: planet.knownMoonsCount,
        hasRings: planet.hasRings,
        atmosphere: planet.atmosphere,
        notableDiscoveries: planet.notableDiscoveries,
        accentColor: planet.accentColor,
        texturePath: planet.texturePath,
        dataSource: planet.dataSource,
        sourceUrl: planet.sourceUrl,
      },
      create: {
        slug: planet.slug,
        name: planet.name,
        orderFromSun: planet.orderFromSun,
        category: planet.category,
        tagline: planet.tagline,
        description: planet.description,
        diameterKm: planet.diameterKm,
        massKg: planet.massKg,
        gravityMs2: planet.gravityMs2,
        orbitalPeriodDays: planet.orbitalPeriodDays,
        rotationPeriodHours: planet.rotationPeriodHours,
        meanTempCelsius: planet.meanTempCelsius,
        minTempCelsius: planet.minTempCelsius,
        maxTempCelsius: planet.maxTempCelsius,
        distanceFromSunAU: planet.distanceFromSunAU,
        distanceFromSunKm: planet.distanceFromSunKm,
        axialTiltDeg: planet.axialTiltDeg,
        eccentricity: planet.eccentricity,
        knownMoonsCount: planet.knownMoonsCount,
        hasRings: planet.hasRings,
        atmosphere: planet.atmosphere,
        notableDiscoveries: planet.notableDiscoveries,
        accentColor: planet.accentColor,
        texturePath: planet.texturePath,
        dataSource: planet.dataSource,
        sourceUrl: planet.sourceUrl,
      },
    });
    planetIdBySlug.set(upserted.slug, upserted.id);
  }

  for (const obj of VERIFIED_CELESTIAL_OBJECTS) {
    const parentPlanetId = obj.parentPlanetSlug
      ? (planetIdBySlug.get(obj.parentPlanetSlug) ?? null)
      : null;

    await prisma.celestialObject.upsert({
      where: { slug: obj.slug },
      update: {
        name: obj.name,
        objectType: obj.objectType,
        parentPlanetId,
        description: obj.description,
        diameterKm: obj.diameterKm,
        orbitalPeriodDays: obj.orbitalPeriodDays,
        distanceFromParentKm: obj.distanceFromParentKm,
        discoveredYear: obj.discoveredYear,
        dataSource: obj.dataSource,
        sourceUrl: obj.sourceUrl,
      },
      create: {
        slug: obj.slug,
        name: obj.name,
        objectType: obj.objectType,
        parentPlanetId,
        description: obj.description,
        diameterKm: obj.diameterKm,
        orbitalPeriodDays: obj.orbitalPeriodDays,
        distanceFromParentKm: obj.distanceFromParentKm,
        discoveredYear: obj.discoveredYear,
        dataSource: obj.dataSource,
        sourceUrl: obj.sourceUrl,
      },
    });
  }

  console.log(
    `Seeded ${VERIFIED_PLANETS.length} planets and ${VERIFIED_CELESTIAL_OBJECTS.length} celestial objects.`
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed ORBIT database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
