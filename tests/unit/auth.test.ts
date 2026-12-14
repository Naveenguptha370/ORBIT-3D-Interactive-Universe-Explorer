import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { signSessionToken, verifySessionToken } from "@/lib/auth/session";

describe("Authentication helpers", () => {
  it("hashes and verifies passwords securely with scrypt", async () => {
    const hash = await hashPassword("OrbitExplorer2026!");
    expect(hash).toContain(":");
    expect(await verifyPassword("OrbitExplorer2026!", hash)).toBe(true);
    expect(await verifyPassword("WrongPassword", hash)).toBe(false);
  });

  it("signs and verifies HMAC session tokens", () => {
    const token = signSessionToken({
      userId: "user_123",
      email: "explorer@orbit.space",
      name: "Nova",
    });
    const decoded = verifySessionToken(token);
    expect(decoded?.userId).toBe("user_123");
    expect(decoded?.email).toBe("explorer@orbit.space");
    expect(verifySessionToken(`${token}tampered`)).toBeNull();
  });
});
