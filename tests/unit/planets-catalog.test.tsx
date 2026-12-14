import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VERIFIED_PLANETS } from "@/data/planets";
import { PlanetsCatalogClient } from "@/components/planets/PlanetsCatalogClient";

describe("PlanetsCatalogClient", () => {
  it("filters planets by category and search query", () => {
    render(<PlanetsCatalogClient planets={VERIFIED_PLANETS} />);

    expect(screen.getByText("Mercury")).toBeInTheDocument();
    expect(screen.getByText("Jupiter")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ice Giant" }));
    expect(screen.queryByText("Mercury")).not.toBeInTheDocument();
    expect(screen.getByText("Uranus")).toBeInTheDocument();
    expect(screen.getByText("Neptune")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Filter planets"), {
      target: { value: "Neptune" },
    });
    expect(screen.queryByText("Uranus")).not.toBeInTheDocument();
    expect(screen.getByText("Neptune")).toBeInTheDocument();
  });
});
