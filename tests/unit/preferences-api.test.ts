import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  getSessionUser: vi.fn().mockResolvedValue(null),
}));

import { GET, PUT } from "@/app/api/preferences/route";

describe("/api/preferences", () => {
  it("returns default preferences with soundEnabled=false when unauthenticated", async () => {
    const res = await GET();
    const body = (await res.json()) as {
      preference: { soundEnabled: boolean; theme: string };
    };
    expect(res.status).toBe(200);
    expect(body.preference.soundEnabled).toBe(false);
    expect(body.preference.theme).toBe("deep-space");
  });

  it("returns 401 on PUT when unauthenticated", async () => {
    const res = await PUT(
      new Request("http://localhost/api/preferences", {
        method: "PUT",
        body: JSON.stringify({ soundEnabled: true }),
      })
    );
    expect(res.status).toBe(401);
  });
});
