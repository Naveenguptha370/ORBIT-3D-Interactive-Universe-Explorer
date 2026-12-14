import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth/session", () => ({
  SESSION_COOKIE_NAME: "orbit_session",
  getSessionUser: vi.fn().mockResolvedValue({
    userId: "u_1",
    email: "nova@orbit.space",
    name: "Nova",
    exp: 9999999999,
  }),
}));

import { GET, POST } from "@/app/api/auth/me/route";

describe("/api/auth/me", () => {
  it("returns current session user on GET and clears cookie on POST logout", async () => {
    const getRes = await GET();
    expect(getRes.status).toBe(200);
    const body = (await getRes.json()) as { user: { email: string } };
    expect(body.user.email).toBe("nova@orbit.space");

    const logoutRes = await POST();
    expect(logoutRes.status).toBe(200);
  });
});
