import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";
import { isValidPostgresUrl } from "@/lib/validation/env";
import { slugSchema } from "@/lib/validation/common";
import { VERIFIED_PLANETS } from "@/data/planets";
import { VERIFIED_CELESTIAL_OBJECTS } from "@/data/moons";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) {
    return NextResponse.json({ error: "Invalid planet slug" }, { status: 400 });
  }

  if (isValidPostgresUrl(process.env.DATABASE_URL)) {
    try {
      const planet = await prisma.planet.findUnique({
        where: { slug: parsedSlug.data },
        include: { celestialObjects: true },
      });
      if (planet) {
        return NextResponse.json({ source: "postgresql", planet });
      }
    } catch {
      // Fall through to verified static catalog
    }
  }

  const planet = VERIFIED_PLANETS.find((p) => p.slug === parsedSlug.data);
  if (!planet) {
    return NextResponse.json({ error: "Planet not found" }, { status: 404 });
  }

  const moons = VERIFIED_CELESTIAL_OBJECTS.filter(
    (obj) => obj.parentPlanetSlug === planet.slug
  );

  return NextResponse.json({
    source: "verified-catalog",
    planet: { ...planet, celestialObjects: moons },
  });
}
