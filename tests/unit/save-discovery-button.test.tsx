import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SaveDiscoveryButton } from "@/components/astronomy/SaveDiscoveryButton";

describe("SaveDiscoveryButton", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("saves discovery image when authenticated", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({ ok: true, status: 201 })
    );

    render(
      <SaveDiscoveryButton
        externalId="PIA01"
        title="Saturn"
        description="Rings"
        imageUrl="https://images-assets.nasa.gov/image/PIA01/PIA01.jpg"
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /Save Image/i }));

    await waitFor(() => {
      expect(screen.getByText("Saved to Favorites!")).toBeInTheDocument();
    });
  });
});
