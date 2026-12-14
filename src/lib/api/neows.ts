import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { isValidPostgresUrl } from "@/lib/validation/env";

const neoCloseApproachSchema = z.object({
  close_approach_date: z.string(),
  relative_velocity: z.object({
    kilometers_per_second: z.string(),
    kilometers_per_hour: z.string(),
  }),
  miss_distance: z.object({
    kilometers: z.string(),
    lunar: z.string(),
  }),
  orbiting_body: z.string().default("Earth"),
});

const neoItemSchema = z.object({
  id: z.string(),
  neo_reference_id: z.string(),
  name: z.string(),
  nasa_jpl_url: z.string().optional(),
  absolute_magnitude_h: z.number().optional(),
  is_potentially_hazardous_asteroid: z.boolean(),
  is_sentry_object: z.boolean().optional(),
  estimated_diameter: z.object({
    kilometers: z.object({
      estimated_diameter_min: z.number(),
      estimated_diameter_max: z.number(),
    }),
  }),
  close_approach_data: z.array(neoCloseApproachSchema),
});

const neoFeedResponseSchema = z.object({
  element_count: z.number(),
  near_earth_objects: z.record(z.string(), z.array(neoItemSchema)),
});

export interface AsteroidEventItem {
  neoReferenceId: string;
  name: string;
  nasaJplUrl: string | null;
  absoluteMagnitudeH: number | null;
  estimatedDiameterMinKm: number;
  estimatedDiameterMaxKm: number;
  isPotentiallyHazardous: boolean;
  isSentryObject: boolean;
  closeApproachDate: string;
  relativeVelocityKmS: number;
  relativeVelocityKmH: number;
  missDistanceKm: number;
  missDistanceLunar: number;
  orbitingBody: string;
  source: string;
  retrievedAt: string;
}

export async function fetchNearEarthAsteroids(
  startDate: string,
  endDate: string
): Promise<{
  asteroids: AsteroidEventItem[];
  source: "NASA NeoWs" | "PostgreSQL Cache";
  error?: string;
}> {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";

  try {
    const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${encodeURIComponent(
      startDate
    )}&end_date=${encodeURIComponent(endDate)}&api_key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) {
      throw new Error(`NASA NeoWs returned status ${res.status}`);
    }

    const raw = (await res.json()) as unknown;
    const parsed = neoFeedResponseSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error("Unexpected NASA NeoWs payload structure");
    }

    const retrievedAt = new Date();
    const asteroids: AsteroidEventItem[] = [];

    for (const dateGroup of Object.values(parsed.data.near_earth_objects)) {
      for (const neo of dateGroup) {
        const approach = neo.close_approach_data[0];
        if (!approach) continue;

        const item: AsteroidEventItem = {
          neoReferenceId: neo.neo_reference_id,
          name: neo.name,
          nasaJplUrl: neo.nasa_jpl_url ?? null,
          absoluteMagnitudeH: neo.absolute_magnitude_h ?? null,
          estimatedDiameterMinKm:
            neo.estimated_diameter.kilometers.estimated_diameter_min,
          estimatedDiameterMaxKm:
            neo.estimated_diameter.kilometers.estimated_diameter_max,
          isPotentiallyHazardous: neo.is_potentially_hazardous_asteroid,
          isSentryObject: Boolean(neo.is_sentry_object),
          closeApproachDate: approach.close_approach_date,
          relativeVelocityKmS: Number(
            approach.relative_velocity.kilometers_per_second
          ),
          relativeVelocityKmH: Number(
            approach.relative_velocity.kilometers_per_hour
          ),
          missDistanceKm: Number(approach.miss_distance.kilometers),
          missDistanceLunar: Number(approach.miss_distance.lunar),
          orbitingBody: approach.orbiting_body,
          source: "NASA NeoWs",
          retrievedAt: retrievedAt.toISOString(),
        };

        asteroids.push(item);

        if (isValidPostgresUrl(process.env.DATABASE_URL)) {
          try {
            await prisma.asteroidEvent.upsert({
              where: { neoReferenceId: item.neoReferenceId },
              update: {
                name: item.name,
                closeApproachDate: new Date(item.closeApproachDate),
                relativeVelocityKmS: item.relativeVelocityKmS,
                relativeVelocityKmH: item.relativeVelocityKmH,
                missDistanceKm: item.missDistanceKm,
                missDistanceLunar: item.missDistanceLunar,
                isPotentiallyHazardous: item.isPotentiallyHazardous,
                retrievedAt,
              },
              create: {
                neoReferenceId: item.neoReferenceId,
                name: item.name,
                nasaJplUrl: item.nasaJplUrl,
                absoluteMagnitudeH: item.absoluteMagnitudeH,
                estimatedDiameterMinKm: item.estimatedDiameterMinKm,
                estimatedDiameterMaxKm: item.estimatedDiameterMaxKm,
                isPotentiallyHazardous: item.isPotentiallyHazardous,
                isSentryObject: item.isSentryObject,
                closeApproachDate: new Date(item.closeApproachDate),
                relativeVelocityKmS: item.relativeVelocityKmS,
                relativeVelocityKmH: item.relativeVelocityKmH,
                missDistanceKm: item.missDistanceKm,
                missDistanceLunar: item.missDistanceLunar,
                orbitingBody: item.orbitingBody,
                source: "NASA NeoWs",
                retrievedAt,
              },
            });
          } catch {
            // Non-fatal if DB is not yet migrated
          }
        }
      }
    }

    asteroids.sort(
      (a, b) =>
        a.closeApproachDate.localeCompare(b.closeApproachDate) ||
        a.missDistanceKm - b.missDistanceKm
    );

    return { asteroids, source: "NASA NeoWs" };
  } catch (err) {
    if (isValidPostgresUrl(process.env.DATABASE_URL)) {
      try {
        const cached = await prisma.asteroidEvent.findMany({
          orderBy: { closeApproachDate: "asc" },
          take: 50,
        });
        if (cached.length > 0) {
          return {
            source: "PostgreSQL Cache",
            asteroids: cached.map((c) => ({
              neoReferenceId: c.neoReferenceId,
              name: c.name,
              nasaJplUrl: c.nasaJplUrl,
              absoluteMagnitudeH: c.absoluteMagnitudeH,
              estimatedDiameterMinKm: c.estimatedDiameterMinKm,
              estimatedDiameterMaxKm: c.estimatedDiameterMaxKm,
              isPotentiallyHazardous: c.isPotentiallyHazardous,
              isSentryObject: c.isSentryObject,
              closeApproachDate: c.closeApproachDate.toISOString().slice(0, 10),
              relativeVelocityKmS: c.relativeVelocityKmS,
              relativeVelocityKmH: c.relativeVelocityKmH,
              missDistanceKm: c.missDistanceKm,
              missDistanceLunar: c.missDistanceLunar,
              orbitingBody: c.orbitingBody,
              source: c.source,
              retrievedAt: c.retrievedAt.toISOString(),
            })),
          };
        }
      } catch {
        // Fall through
      }
    }

    return {
      asteroids: [],
      source: "NASA NeoWs",
      error:
        err instanceof Error
          ? err.message
          : "Unable to load NASA NeoWs asteroid feed",
    };
  }
}
