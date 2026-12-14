import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/database/prisma", () => ({
  prisma: {
    $queryRaw: vi.fn().mockResolvedValue([{ "?column?": 1 }]),
  },
}));

import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  it("returns ok status and postgresql provider metadata", async () => {
    const response = await GET();
    const data = (await response.json()) as {
      status: string;
      service: string;
      database: { provider: string; configured: boolean; status: string };
    };

    expect(response.status).toBe(200);
    expect(data.status).toBe("ok");
    expect(data.service).toBe("orbit");
    expect(data.database.provider).toBe("postgresql");
  });
});
