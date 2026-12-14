import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";
import { isValidPostgresUrl } from "@/lib/validation/env";
import { VERIFIED_PLANETS } from "@/data/planets";

export async function GET() {
  if (isValidPostgresUrl(process.env.DATABASE_URL)) {
    try {
      const planets = await prisma.planet.findMany({
        orderBy: { orderFromSun: "asc" },
      });
      if (planets.length > 0) {
        return NextResponse.json({
          source: "postgresql",
          count: planets.length,
          planets,
        });
      }
    } catch {
      // Fall through to verified static catalog if DB is not yet migrated/seeded
    }
  }

  return NextResponse.json({
    source: "verified-catalog",
    count: VERIFIED_PLANETS.length,
    planets: VERIFIED_PLANETS,
  });
}
