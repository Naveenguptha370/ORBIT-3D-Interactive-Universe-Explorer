import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AsteroidDetailDrawer } from "@/components/astronomy/AsteroidDetailDrawer";

describe("AsteroidDetailDrawer", () => {
  it("renders asteroid telemetry and closes on button click", () => {
    const onClose = vi.fn();
    render(
      <AsteroidDetailDrawer
        onClose={onClose}
        asteroid={{
          neoReferenceId: "99942",
          name: "99942 Apophis",
          nasaJplUrl: "https://ssd.jpl.nasa.gov/",
          absoluteMagnitudeH: 19.7,
          estimatedDiameterMinKm: 0.31,
          estimatedDiameterMaxKm: 0.37,
          isPotentiallyHazardous: true,
          isSentryObject: false,
          closeApproachDate: "2029-04-13",
          relativeVelocityKmS: 30.73,
          relativeVelocityKmH: 110628,
          missDistanceKm: 38017,
          missDistanceLunar: 0.1,
          orbitingBody: "Earth",
          source: "NASA NeoWs",
          retrievedAt: "2026-12-14T00:00:00Z",
        }}
      />
    );

    expect(screen.getByText("99942 Apophis")).toBeInTheDocument();
    expect(
      screen.getByText("Potentially Hazardous (NASA)")
    ).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Close asteroid drawer"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
