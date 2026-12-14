import { describe, expect, it } from "vitest";
import {
  auToKilometers,
  celsiusToKelvin,
  formatOrbitalPeriod,
  kmToLunarDistances,
} from "@/lib/astronomy/formatters";

describe("Astronomy formatters", () => {
  it("converts AU to kilometers and km to lunar distances", () => {
    expect(auToKilometers(1)).toBeCloseTo(149_597_870.7, 1);
    expect(kmToLunarDistances(384_400)).toBeCloseTo(1, 5);
  });

  it("converts Celsius to Kelvin and formats orbital periods", () => {
    expect(celsiusToKelvin(0)).toBe(273.15);
    expect(formatOrbitalPeriod(88)).toBe("88.0 Earth days");
    expect(formatOrbitalPeriod(687)).toBe("1.88 Earth years");
  });
});
