import { describe, expect, it } from "vitest";
import { isValidDatabaseUrl, validateServerEnv } from "@/lib/validation/env";

describe("SQLite environment validation", () => {
  it("accepts valid file: SQLite URLs", () => {
    expect(isValidDatabaseUrl("file:./dev.db")).toBe(true);
    expect(isValidDatabaseUrl("file:./test.db")).toBe(true);
  });

  it("rejects empty or non-SQLite connection strings", () => {
    expect(isValidDatabaseUrl("postgresql://localhost:5432/orbit")).toBe(false);
    expect(isValidDatabaseUrl("mysql://localhost:3306/orbit")).toBe(false);
    expect(isValidDatabaseUrl(undefined)).toBe(false);
    expect(isValidDatabaseUrl("")).toBe(false);
  });

  it("validates complete server env with SQLite DATABASE_URL", () => {
    const result = validateServerEnv({
      NODE_ENV: "test",
      DATABASE_URL: "file:./test.db",
      NASA_API_KEY: "DEMO_KEY",
    });

    expect(result.success).toBe(true);
  });
});
