import { describe, expect, it } from "vitest";
import { POST as loginPost } from "@/app/api/auth/login/route";
import { POST as registerPost } from "@/app/api/auth/register/route";

describe("Auth route input validation", () => {
  it("rejects invalid login payloads with 400", async () => {
    const res = await loginPost(
      new Request("http://localhost/api/auth/login", {
        method: "POST",
        headers: { "x-forwarded-for": "10.0.0.1" },
        body: JSON.stringify({ email: "not-an-email", password: "" }),
      })
    );
    expect(res.status).toBe(400);
  });

  it("rejects weak registration passwords with 400", async () => {
    const res = await registerPost(
      new Request("http://localhost/api/auth/register", {
        method: "POST",
        headers: { "x-forwarded-for": "10.0.0.2" },
        body: JSON.stringify({
          name: "Nova",
          email: "nova@orbit.space",
          password: "123",
        }),
      })
    );
    expect(res.status).toBe(400);
  });
});
