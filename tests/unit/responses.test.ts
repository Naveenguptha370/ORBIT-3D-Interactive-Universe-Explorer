import { describe, expect, it } from "vitest";
import { apiError, apiSuccess } from "@/lib/api/responses";

describe("API response helpers", () => {
  it("builds success responses with default 200 status", async () => {
    const res = apiSuccess({ ok: true });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("builds structured error responses with status and timestamp", async () => {
    const res = apiError("Not found", 404);
    const body = (await res.json()) as {
      error: string;
      status: number;
      timestamp: string;
    };
    expect(res.status).toBe(404);
    expect(body.error).toBe("Not found");
    expect(body.status).toBe(404);
    expect(typeof body.timestamp).toBe("string");
  });
});
