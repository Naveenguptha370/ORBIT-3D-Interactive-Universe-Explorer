import { afterAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

describe("SQLite user & favorites integration", () => {
  const email = `integration-${Date.now()}@orbit.space`;

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email } });
    await prisma.$disconnect();
  });

  it("creates user, preference, favorite planet, and exploration history", async () => {
    const mars = await prisma.planet.findUnique({ where: { slug: "mars" } });
    expect(mars).not.toBeNull();

    const user = await prisma.user.create({
      data: {
        email,
        name: "Integration Explorer",
        preference: { create: { soundEnabled: false } },
      },
      include: { preference: true },
    });

    expect(user.preference?.soundEnabled).toBe(false);

    const fav = await prisma.favorite.create({
      data: {
        userId: user.id,
        planetId: mars!.id,
      },
    });
    expect(fav.planetId).toBe(mars!.id);

    const history = await prisma.explorationHistory.create({
      data: {
        userId: user.id,
        targetType: "planet",
        targetSlug: "mars",
        targetName: "Mars",
        planetId: mars!.id,
      },
    });
    expect(history.targetSlug).toBe("mars");
  });
});
