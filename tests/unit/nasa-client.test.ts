import { afterEach, describe, expect, it, vi } from "vitest";
import { searchNasaImages } from "@/lib/api/nasa";

describe("NASA Image & Video Library client", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("maps NASA Image Library response into DiscoveryImageItem array", async () => {
    const mockResponse = {
      collection: {
        items: [
          {
            data: [
              {
                nasa_id: "PIA01234",
                title: "Carina Nebula Cliffs",
                description: "JWST infrared view",
                date_created: "2022-07-12T00:00:00Z",
                center: "GSFC",
                media_type: "image",
              },
            ],
            links: [
              {
                href: "https://images-assets.nasa.gov/image/PIA01234/PIA01234~thumb.jpg",
                rel: "preview",
              },
            ],
          },
        ],
      },
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      })
    );

    const result = await searchNasaImages("Carina Nebula", 1);
    expect(result.items).toHaveLength(1);
    expect(result.items[0]?.externalId).toBe("PIA01234");
    expect(result.items[0]?.source).toBe("NASA Image and Video Library");
  });
});
