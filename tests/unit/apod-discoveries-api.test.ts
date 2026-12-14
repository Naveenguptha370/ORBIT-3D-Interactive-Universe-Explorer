import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/nasa", () => ({
  fetchNasaApod: vi.fn().mockResolvedValue({
    cached: false,
    item: {
      id: "apod-2026-12-14",
      externalId: "apod-2026-12-14",
      title: "Orion Nebula",
      description: "Star forming region",
      imageUrl: "https://apod.nasa.gov/apod/image/orion.jpg",
      captureDate: "2026-12-14",
      attribution: "NASA",
      mediaType: "image",
      source: "NASA APOD",
      retrievedAt: "2026-12-14T00:00:00Z",
    },
  }),
  searchNasaImages: vi.fn().mockResolvedValue({
    items: [
      {
        id: "PIA01",
        externalId: "PIA01",
        title: "Saturn Rings",
        description: "Cassini view",
        imageUrl: "https://images-assets.nasa.gov/image/PIA01/PIA01.jpg",
        captureDate: "2020-01-01",
        attribution: "NASA JPL",
        mediaType: "image",
        source: "NASA Image and Video Library",
        retrievedAt: "2026-12-14T00:00:00Z",
      },
    ],
  }),
}));

import { GET as getApod } from "@/app/api/apod/route";
import { GET as getDiscoveries } from "@/app/api/discoveries/route";

describe("APOD and Discoveries API routes", () => {
  it("returns APOD item from GET /api/apod", async () => {
    const res = await getApod();
    expect(res.status).toBe(200);
    const body = (await res.json()) as { item: { title: string } };
    expect(body.item.title).toBe("Orion Nebula");
  });

  it("returns search results from GET /api/discoveries", async () => {
    const res = await getDiscoveries(
      new Request("http://localhost/api/discoveries?q=Saturn")
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { items: unknown[] };
    expect(body.items).toHaveLength(1);
  });
});
