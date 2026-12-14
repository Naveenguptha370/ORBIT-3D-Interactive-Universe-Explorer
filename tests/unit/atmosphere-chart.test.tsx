import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AtmosphereChart } from "@/components/planets/AtmosphereChart";

describe("AtmosphereChart", () => {
  it("renders gas labels, percentages, and clamped bar widths", () => {
    const { container } = render(
      <AtmosphereChart
        items={[
          { gas: "Nitrogen", percentage: "78%" },
          { gas: "Oxygen", percentage: "21%" },
          { gas: "Trace", percentage: "<1%" },
        ]}
      />
    );

    expect(screen.getByText("Nitrogen")).toBeInTheDocument();
    expect(screen.getByText("78%")).toBeInTheDocument();
    expect(screen.getByText("Oxygen")).toBeInTheDocument();
    expect(screen.getByText("21%")).toBeInTheDocument();
    expect(screen.getByText("Trace")).toBeInTheDocument();

    const bars = container.querySelectorAll("[style*='width']");
    expect(bars).toHaveLength(3);
    expect(bars[0]).toHaveStyle({ width: "78%" });
    expect(bars[1]).toHaveStyle({ width: "21%" });
    expect(bars[2]).toHaveStyle({ width: "2%" });
  });
});
