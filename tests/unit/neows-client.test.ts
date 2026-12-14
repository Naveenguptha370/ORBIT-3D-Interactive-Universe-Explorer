import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchNearEarthAsteroids } from "@/lib/api/neows";

describe("NASA NeoWs client", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("parses NeoWs feed and preserves source-provided hazard classification", async () => {
    const mockPayload = {
      element_count: 1,
      near_earth_objects: {
        "2026-12-14": [
          {
            id: "12345",
            neo_reference_id: "12345",
            name: "(2026 ORB)",
            nasa_jpl_url: "https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html",
            absolute_magnitude_h: 20.5,
            is_potentially_hazardous_asteroid: true,
            is_sentry_object: false,
            estimated_diameter: {
              kilometers: {
                estimated_diameter_min: 0.2,
                estimated_diameter_max: 0.45,
              },
            },
            close_approach_data: [
              {
                close_approach_date: "2026-12-14",
                relative_velocity: {
                  kilometers_per_second: "14.5",
                  kilometers_per_hour: "52200",
                },
                miss_distance: {
                  kilometers: "2500000",
                  lunar: "6.5",
                },
                orbiting_body: "Earth",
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
        json: async () => mockPayload,
      })
    );

    const res = await fetchNearEarthAsteroids("2026-12-14", "2026-12-15");
    expect(res.asteroids).toHaveLength(1);
    expect(res.asteroids[0]?.isPotentiallyHazardous).toBe(true);
    expect(res.asteroids[0]?.source).toBe("NASA NeoWs");
  });
});
