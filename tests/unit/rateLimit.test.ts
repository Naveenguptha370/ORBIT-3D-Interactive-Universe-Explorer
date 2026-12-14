import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, clearRateLimitsForTesting } from "@/lib/api/rateLimit";

describe("API rate limiter", () => {
  beforeEach(() => {
    clearRateLimitsForTesting();
  });

  it("allows requests within limit and blocks once exceeded", () => {
    const r1 = checkRateLimit("login:1.2.3.4", 2, 60_000);
    const r2 = checkRateLimit("login:1.2.3.4", 2, 60_000);
    const r3 = checkRateLimit("login:1.2.3.4", 2, 60_000);

    expect(r1.allowed).toBe(true);
    expect(r1.remaining).toBe(1);
    expect(r2.allowed).toBe(true);
    expect(r2.remaining).toBe(0);
    expect(r3.allowed).toBe(false);
    expect(r3.remaining).toBe(0);
  });
});
