import { expect, test } from "@playwright/test";

test.describe("ORBIT core modules E2E", () => {
  test("solar system explorer renders scale disclaimer and controls", async ({
    page,
  }) => {
    await page.goto("/explore");
    await expect(page.getByText("Illustrative Simulation")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Pause simulation/i })
    ).toBeVisible();
  });

  test("earth explorer renders telemetry and toggle controls", async ({
    page,
  }) => {
    await page.goto("/earth");
    await expect(
      page.getByRole("heading", { name: "Earth Explorer" })
    ).toBeVisible();
    await expect(page.getByText("12,742 km")).toBeVisible();
  });

  test("discoveries and asteroids pages render headings", async ({ page }) => {
    await page.goto("/discoveries");
    await expect(
      page.getByRole("heading", { name: "Astronomy Discovery Center" })
    ).toBeVisible();

    await page.goto("/asteroids");
    await expect(
      page.getByRole("heading", { name: "Asteroid Tracker" })
    ).toBeVisible();
  });
});
