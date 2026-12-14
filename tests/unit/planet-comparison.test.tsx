import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VERIFIED_PLANETS } from "@/data/planets";
import { PlanetComparison } from "@/components/planets/PlanetComparison";
import { AtmosphereChart } from "@/components/planets/AtmosphereChart";

describe("Planet comparison & atmosphere components", () => {
  it("renders relative metrics against Earth", () => {
    const mars = VERIFIED_PLANETS.find((p) => p.slug === "mars")!;
    const earth = VERIFIED_PLANETS.find((p) => p.slug === "earth")!;
    render(<PlanetComparison planet={mars} earth={earth} />);
    expect(screen.getByText("Mars vs. Earth Comparison")).toBeInTheDocument();
  });

  it("renders atmospheric composition bars", () => {
    render(
      <AtmosphereChart
        items={[
          { gas: "Nitrogen", percentage: "78%" },
          { gas: "Oxygen", percentage: "21%" },
        ]}
      />
    );
    expect(screen.getByText("Nitrogen")).toBeInTheDocument();
    expect(screen.getByText("78%")).toBeInTheDocument();
  });
});
