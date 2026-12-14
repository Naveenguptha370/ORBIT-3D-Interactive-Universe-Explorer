import { afterAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

describe("SQLite Prisma integration", () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("queries the 8 seeded planets in order from the Sun", async () => {
    const planets = await prisma.planet.findMany({
      orderBy: { orderFromSun: "asc" },
    });
    expect(planets).toHaveLength(8);
    expect(planets[0]?.slug).toBe("mercury");
    expect(planets[2]?.slug).toBe("earth");
    expect(planets[7]?.slug).toBe("neptune");
  });

  it("queries celestial objects linked to parent planets", async () => {
    const moon = await prisma.celestialObject.findUnique({
      where: { slug: "moon" },
      include: { parentPlanet: true },
    });
    expect(moon).not.toBeNull();
    expect(moon?.parentPlanet?.slug).toBe("earth");
  });
});
