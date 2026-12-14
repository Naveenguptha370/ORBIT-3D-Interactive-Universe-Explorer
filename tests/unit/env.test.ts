import { describe, expect, it } from "vitest";
import { isValidPostgresUrl, validateServerEnv } from "@/lib/validation/env";

describe("PostgreSQL environment validation", () => {
  it("accepts valid postgresql:// and postgres:// URLs", () => {
    expect(
      isValidPostgresUrl(
        "postgresql://postgres:secret@localhost:5432/orbit_dev"
      )
    ).toBe(true);
    expect(
      isValidPostgresUrl("postgres://user:pass@db.example.com:5432/orbit")
    ).toBe(true);
  });

  it("strictly rejects SQLite and non-PostgreSQL connection strings", () => {
    expect(isValidPostgresUrl("file:./dev.db")).toBe(false);
    expect(isValidPostgresUrl("sqlite://./dev.db")).toBe(false);
    expect(isValidPostgresUrl("mysql://localhost:3306/orbit")).toBe(false);
    expect(isValidPostgresUrl(undefined)).toBe(false);
    expect(isValidPostgresUrl("")).toBe(false);
  });

  it("validates complete server env with PostgreSQL DATABASE_URL", () => {
    const result = validateServerEnv({
      NODE_ENV: "test",
      DATABASE_URL: "postgresql://postgres:pass@localhost:5432/orbit_test",
      NASA_API_KEY: "DEMO_KEY",
    });

    expect(result.success).toBe(true);
  });
});
