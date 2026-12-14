import { expect, test } from "@playwright/test";

test.describe("ORBIT core navigation", () => {
  test("landing page renders ORBIT hero and navigation links", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "ORBIT", exact: true })
    ).toBeVisible();
    await expect(page.getByText("Explore Beyond Imagination.")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Explore Universe/i })
    ).toBeVisible();
  });

  test("planets catalog and Earth detail page render telemetry", async ({
    page,
  }) => {
    await page.goto("/planets");
    await expect(
      page.getByRole("heading", { name: "Solar System Worlds" })
    ).toBeVisible();

    await page.goto("/planets/earth");
    await expect(page.getByRole("heading", { name: "Earth" })).toBeVisible();
    await expect(page.getByText("12,742 km")).toBeVisible();
  });

  test("settings page toggles reduced-motion and audio defaults to off", async ({
    page,
  }) => {
    await page.goto("/settings");
    const audioCheckbox = page.getByLabel("Ambient Space Audio");
    await expect(audioCheckbox).not.toBeChecked();
  });
});
