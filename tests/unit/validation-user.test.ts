import { describe, expect, it } from "vitest";
import {
  historyEntrySchema,
  loginSchema,
  preferencesSchema,
  profileUpdateSchema,
  registerSchema,
} from "@/lib/validation/user";

describe("User validation schemas", () => {
  it("validates registration payloads and rejects short passwords", () => {
    expect(
      registerSchema.safeParse({
        name: "Astra",
        email: "astra@orbit.space",
        password: "StrongPassword123",
      }).success
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        name: "A",
        email: "invalid",
        password: "short",
      }).success
    ).toBe(false);
  });

  it("validates login, profile, preferences, and history schemas", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "pw" }).success
    ).toBe(true);
    expect(profileUpdateSchema.safeParse({ name: "Nova" }).success).toBe(true);
    expect(
      preferencesSchema.safeParse({ soundEnabled: false, defaultSimSpeed: 1.5 })
        .success
    ).toBe(true);
    expect(
      historyEntrySchema.safeParse({
        targetType: "planet",
        targetSlug: "mars",
        targetName: "Mars",
      }).success
    ).toBe(true);
  });
});
