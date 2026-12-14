import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  getSessionUser: vi.fn().mockResolvedValue(null),
}));

import { GET, PATCH } from "@/app/api/profile/route";

describe("/api/profile authorization guard", () => {
  it("returns 401 when unauthenticated", async () => {
    expect((await GET()).status).toBe(401);
    expect(
      (
        await PATCH(
          new Request("http://localhost/api/profile", {
            method: "PATCH",
            body: JSON.stringify({ name: "Nova" }),
          })
        )
      ).status
    ).toBe(401);
  });
});
