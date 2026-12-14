import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DashboardApodWidget } from "@/components/dashboard/DashboardApodWidget";
import { DashboardAsteroidsWidget } from "@/components/dashboard/DashboardAsteroidsWidget";

describe("Dashboard live widgets", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders APOD and Asteroid summary counts", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation((url: string) => {
        if (url.includes("/api/apod")) {
          return Promise.resolve({
            ok: true,
            json: async () => ({
              item: { title: "Veil Nebula", description: "Supernova remnant" },
            }),
          });
        }
        return Promise.resolve({
          ok: true,
          json: async () => ({ count: 14 }),
        });
      })
    );

    render(
      <>
        <DashboardApodWidget />
        <DashboardAsteroidsWidget />
      </>
    );

    await waitFor(() => {
      expect(screen.getByText("Veil Nebula")).toBeInTheDocument();
      expect(
        screen.getByText("14 Near-Earth approaches indexed")
      ).toBeInTheDocument();
    });
  });
});
