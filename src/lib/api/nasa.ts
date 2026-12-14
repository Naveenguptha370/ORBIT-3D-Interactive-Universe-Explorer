import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { isValidPostgresUrl } from "@/lib/validation/env";

export const nasaApodSchema = z.object({
  date: z.string(),
  title: z.string(),
  explanation: z.string(),
  url: z.string().url(),
  hdurl: z.string().url().optional(),
  media_type: z.enum(["image", "video"]).default("image"),
  copyright: z.string().optional(),
});

export type NasaApodItem = z.infer<typeof nasaApodSchema>;

export interface DiscoveryImageItem {
  id: string;
  externalId: string;
  title: string;
  description: string;
  imageUrl: string;
  hdImageUrl?: string | null;
  captureDate: string;
  attribution: string;
  mediaType: string;
  source: string;
  retrievedAt: string;
}

const nasaImageSearchSchema = z.object({
  collection: z.object({
    items: z.array(
      z.object({
        data: z.array(
          z.object({
            nasa_id: z.string(),
            title: z.string(),
            description: z.string().optional(),
            date_created: z.string(),
            center: z.string().optional(),
            photographer: z.string().optional(),
            media_type: z.string().default("image"),
          })
        ),
        links: z
          .array(
            z.object({
              href: z.string(),
              rel: z.string().optional(),
            })
          )
          .optional(),
      })
    ),
  }),
});

export async function fetchNasaApod(): Promise<{
  item: DiscoveryImageItem | null;
  error?: string;
  cached: boolean;
}> {
  const apiKey = process.env.NASA_API_KEY || "DEMO_KEY";
  const today = new Date().toISOString().slice(0, 10);

  if (isValidPostgresUrl(process.env.DATABASE_URL)) {
    try {
      const existing = await prisma.astronomyImage.findUnique({
        where: { externalId: `apod-${today}` },
      });
      if (existing) {
        return {
          cached: true,
          item: {
            id: existing.id,
            externalId: existing.externalId,
            title: existing.title,
            description: existing.description,
            imageUrl: existing.imageUrl,
            hdImageUrl: existing.hdImageUrl,
            captureDate: existing.captureDate.toISOString().slice(0, 10),
            attribution: existing.attribution ?? "NASA APOD",
            mediaType: existing.mediaType,
            source: existing.source,
            retrievedAt: existing.retrievedAt.toISOString(),
          },
        };
      }
    } catch {
      // Continue to live NASA API fetch
    }
  }

  try {
    const res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(apiKey)}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return {
        item: null,
        cached: false,
        error: `NASA APOD returned status ${res.status}`,
      };
    }

    const raw = (await res.json()) as unknown;
    const parsed = nasaApodSchema.safeParse(raw);
    if (!parsed.success) {
      return {
        item: null,
        cached: false,
        error: "Invalid APOD payload received from NASA API",
      };
    }

    const apod = parsed.data;
    const externalId = `apod-${apod.date}`;
    const retrievedAt = new Date();

    if (isValidPostgresUrl(process.env.DATABASE_URL)) {
      try {
        await prisma.astronomyImage.upsert({
          where: { externalId },
          update: {
            title: apod.title,
            description: apod.explanation,
            imageUrl: apod.url,
            hdImageUrl: apod.hdurl ?? null,
            attribution: apod.copyright ?? "NASA / APOD",
            mediaType: apod.media_type,
            retrievedAt,
          },
          create: {
            externalId,
            title: apod.title,
            description: apod.explanation,
            imageUrl: apod.url,
            hdImageUrl: apod.hdurl ?? null,
            captureDate: new Date(apod.date),
            attribution: apod.copyright ?? "NASA / APOD",
            mediaType: apod.media_type,
            source: "NASA APOD",
            sourceUrl: "https://apod.nasa.gov/",
            retrievedAt,
          },
        });
      } catch {
        // Non-fatal if DB is not migrated yet
      }
    }

    return {
      cached: false,
      item: {
        id: externalId,
        externalId,
        title: apod.title,
        description: apod.explanation,
        imageUrl: apod.url,
        hdImageUrl: apod.hdurl ?? null,
        captureDate: apod.date,
        attribution: apod.copyright ?? "NASA / APOD",
        mediaType: apod.media_type,
        source: "NASA APOD",
        retrievedAt: retrievedAt.toISOString(),
      },
    };
  } catch (err) {
    return {
      item: null,
      cached: false,
      error: err instanceof Error ? err.message : "Failed to reach NASA APOD",
    };
  }
}

export async function searchNasaImages(
  query: string,
  page = 1
): Promise<{ items: DiscoveryImageItem[]; error?: string }> {
  try {
    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(
      query
    )}&media_type=image&page=${page}`;
    const res = await fetch(url, { next: { revalidate: 1800 } });

    if (!res.ok) {
      return {
        items: [],
        error: `NASA Image Library returned status ${res.status}`,
      };
    }

    const raw = (await res.json()) as unknown;
    const parsed = nasaImageSearchSchema.safeParse(raw);
    if (!parsed.success) {
      return { items: [], error: "Unexpected NASA Image Library format" };
    }

    const retrievedAt = new Date().toISOString();
    const items: DiscoveryImageItem[] = [];

    for (const entry of parsed.data.collection.items.slice(0, 18)) {
      const meta = entry.data[0];
      const thumb =
        entry.links?.find((l) => l.rel === "preview") ?? entry.links?.[0];
      if (!meta || !thumb) continue;

      items.push({
        id: meta.nasa_id,
        externalId: meta.nasa_id,
        title: meta.title,
        description: meta.description ?? "No description provided by NASA.",
        imageUrl: thumb.href,
        captureDate: meta.date_created.slice(0, 10),
        attribution:
          meta.photographer ??
          (meta.center ? `NASA ${meta.center}` : "NASA Image Archive"),
        mediaType: meta.media_type,
        source: "NASA Image and Video Library",
        retrievedAt,
      });
    }

    return { items };
  } catch (err) {
    return {
      items: [],
      error:
        err instanceof Error
          ? err.message
          : "Failed to query NASA Image Library",
    };
  }
}
