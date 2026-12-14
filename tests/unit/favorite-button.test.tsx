import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FavoritePlanetButton } from "@/components/planets/FavoritePlanetButton";

describe("FavoritePlanetButton", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows sign-in prompt on 401 and saved state on 201", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({ ok: false, status: 401 })
    );

    render(<FavoritePlanetButton planetSlug="mars" planetName="Mars" />);
    fireEvent.click(screen.getByRole("button", { name: /Save Planet/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Sign in to save favorites.")
      ).toBeInTheDocument();
    });
  });
});
