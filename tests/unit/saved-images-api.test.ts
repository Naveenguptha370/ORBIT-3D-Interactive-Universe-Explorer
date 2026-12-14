import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  getSessionUser: vi.fn().mockResolvedValue(null),
}));

import { GET, POST, DELETE } from "@/app/api/saved-images/route";

describe("/api/saved-images authorization guard", () => {
  it("returns 401 when unauthenticated", async () => {
    expect((await GET()).status).toBe(401);
    expect(
      (
        await POST(
          new Request("http://localhost/api/saved-images", {
            method: "POST",
            body: JSON.stringify({
              externalId: "PIA01",
              title: "Nebula",
              imageUrl: "https://images-assets.nasa.gov/image/PIA01/PIA01.jpg",
            }),
          })
        )
      ).status
    ).toBe(401);
    expect(
      (
        await DELETE(
          new Request("http://localhost/api/saved-images?id=1", {
            method: "DELETE",
          })
        )
      ).status
    ).toBe(401);
  });
});
