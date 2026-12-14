import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  getSessionUser: vi.fn().mockResolvedValue(null),
}));

import { GET, POST } from "@/app/api/history/route";

describe("/api/history authorization guard", () => {
  it("returns 401 when unauthenticated", async () => {
    expect((await GET()).status).toBe(401);
    expect(
      (
        await POST(
          new Request("http://localhost/api/history", {
            method: "POST",
            body: JSON.stringify({
              targetType: "planet",
              targetSlug: "earth",
              targetName: "Earth",
            }),
          })
        )
      ).status
    ).toBe(401);
  });
});
