import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/search/route";

describe("GET /api/search", () => {
  it("returns matching planets and moons for a valid query", async () => {
    const req = new Request("http://localhost:3000/api/search?q=saturn");
    const res = await GET(req);
    const data = (await res.json()) as {
      count: number;
      results: Array<{ title: string; type: string }>;
    };

    expect(res.status).toBe(200);
    expect(data.count).toBeGreaterThan(0);
    expect(data.results.some((r) => r.title === "Saturn")).toBe(true);
  });

  it("rejects empty search queries with 400", async () => {
    const req = new Request("http://localhost:3000/api/search?q=");
    const res = await GET(req);
    expect(res.status).toBe(400);
  });
});
