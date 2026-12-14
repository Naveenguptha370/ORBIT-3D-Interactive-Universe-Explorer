import { beforeEach, describe, expect, it } from "vitest";
import { useOrbitStore } from "@/store/useOrbitStore";

describe("useOrbitStore", () => {
  beforeEach(() => {
    useOrbitStore.getState().resetSimulation();
    useOrbitStore.getState().setSoundEnabled(false);
    useOrbitStore.getState().setLowPerformanceMode(false);
    useOrbitStore.getState().setReducedMotion(false);
  });

  it("keeps sound disabled by default and clamps simulation speed", () => {
    expect(useOrbitStore.getState().soundEnabled).toBe(false);
    useOrbitStore.getState().setSimulationSpeed(99);
    expect(useOrbitStore.getState().simulationSpeed).toBe(10);
    useOrbitStore.getState().setSimulationSpeed(0);
    expect(useOrbitStore.getState().simulationSpeed).toBe(0.1);
  });

  it("toggles playing, focus mode, and resets cleanly", () => {
    useOrbitStore.getState().togglePlaying();
    expect(useOrbitStore.getState().isPlaying).toBe(false);

    useOrbitStore.getState().selectPlanet("saturn");
    expect(useOrbitStore.getState().selectedPlanetSlug).toBe("saturn");
    expect(useOrbitStore.getState().focusMode).toBe(true);

    useOrbitStore.getState().resetSimulation();
    expect(useOrbitStore.getState().isPlaying).toBe(true);
    expect(useOrbitStore.getState().selectedPlanetSlug).toBeNull();
    expect(useOrbitStore.getState().focusMode).toBe(false);
  });
});
