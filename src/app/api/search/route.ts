import { NextResponse } from "next/server";
import { searchQuerySchema } from "@/lib/validation/common";
import { VERIFIED_PLANETS } from "@/data/planets";
import { VERIFIED_CELESTIAL_OBJECTS } from "@/data/moons";
import { prisma } from "@/lib/database/prisma";
import { getSessionUser } from "@/lib/auth/session";
import { isValidPostgresUrl } from "@/lib/validation/env";

export interface GlobalSearchResult {
  id: string;
  type: "planet" | "celestial_object" | "asteroid" | "image";
  title: string;
  subtitle: string;
  href: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = searchQuerySchema.safeParse({
    q: searchParams.get("q") ?? "",
    type: searchParams.get("type") ?? "all",
    page: searchParams.get("page") ?? "1",
    limit: searchParams.get("limit") ?? "20",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid search query" },
      { status: 400 }
    );
  }

  const qLower = parsed.data.q.toLowerCase();
  const filterType = parsed.data.type;
  const results: GlobalSearchResult[] = [];

  if (filterType === "all" || filterType === "planet") {
    for (const planet of VERIFIED_PLANETS) {
      if (
        planet.name.toLowerCase().includes(qLower) ||
        planet.category.toLowerCase().includes(qLower) ||
        planet.tagline.toLowerCase().includes(qLower)
      ) {
        results.push({
          id: `planet-${planet.slug}`,
          type: "planet",
          title: planet.name,
          subtitle: `${planet.category} · ${planet.distanceFromSunAU} AU`,
          href: `/planets/${planet.slug}`,
        });
      }
    }
  }

  if (filterType === "all" || filterType === "celestial_object") {
    for (const obj of VERIFIED_CELESTIAL_OBJECTS) {
      if (
        obj.name.toLowerCase().includes(qLower) ||
        obj.objectType.toLowerCase().includes(qLower)
      ) {
        results.push({
          id: `obj-${obj.slug}`,
          type: "celestial_object",
          title: obj.name,
          subtitle: obj.objectType,
          href: obj.parentPlanetSlug
            ? `/planets/${obj.parentPlanetSlug}`
            : "/explore",
        });
      }
    }
  }

  if (isValidPostgresUrl(process.env.DATABASE_URL)) {
    try {
      if (filterType === "all" || filterType === "asteroid") {
        const asteroids = await prisma.asteroidEvent.findMany({
          where: { name: { contains: parsed.data.q, mode: "insensitive" } },
          take: 5,
        });
        for (const neo of asteroids) {
          results.push({
            id: `neo-${neo.neoReferenceId}`,
            type: "asteroid",
            title: neo.name,
            subtitle: `Close approach: ${neo.closeApproachDate.toISOString().slice(0, 10)}`,
            href: "/asteroids",
          });
        }
      }

      if (filterType === "all" || filterType === "image") {
        const images = await prisma.astronomyImage.findMany({
          where: { title: { contains: parsed.data.q, mode: "insensitive" } },
          take: 5,
        });
        for (const img of images) {
          results.push({
            id: `img-${img.externalId}`,
            type: "image",
            title: img.title,
            subtitle: img.source,
            href: `/discoveries/${encodeURIComponent(img.externalId)}`,
          });
        }
      }

      const user = await getSessionUser();
      if (user) {
        await prisma.searchHistory.create({
          data: {
            userId: user.userId,
            query: parsed.data.q,
            filterType,
            resultCount: results.length,
          },
        });
      }
    } catch {
      // Non-fatal if DB is not yet migrated
    }
  }

  return NextResponse.json({
    query: parsed.data.q,
    type: filterType,
    count: results.length,
    results: results.slice(0, parsed.data.limit),
  });
}
