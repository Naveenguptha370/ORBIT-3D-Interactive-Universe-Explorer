import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScaleNoticeBanner } from "@/components/solar-system/ScaleNoticeBanner";
import { TelemetryGrid } from "@/components/planets/TelemetryGrid";

describe("ScaleNoticeBanner and TelemetryGrid", () => {
  it("renders illustrative scale notice and telemetry metrics", () => {
    render(
      <>
        <ScaleNoticeBanner />
        <TelemetryGrid metrics={[{ label: "Gravity", value: "9.8 m/s²" }]} />
      </>
    );

    expect(screen.getByText("Illustrative Simulation")).toBeInTheDocument();
    expect(screen.getByText("Gravity")).toBeInTheDocument();
    expect(screen.getByText("9.8 m/s²")).toBeInTheDocument();
  });
});
