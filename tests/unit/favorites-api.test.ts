import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  getSessionUser: vi.fn().mockResolvedValue(null),
}));

import { GET, POST, DELETE } from "@/app/api/favorites/route";

describe("/api/favorites authorization guard", () => {
  it("returns 401 when unauthenticated", async () => {
    expect((await GET()).status).toBe(401);
    expect(
      (
        await POST(
          new Request("http://localhost/api/favorites", {
            method: "POST",
            body: JSON.stringify({ planetSlug: "mars" }),
          })
        )
      ).status
    ).toBe(401);
    expect(
      (
        await DELETE(
          new Request("http://localhost/api/favorites?id=1", {
            method: "DELETE",
          })
        )
      ).status
    ).toBe(401);
  });
});
