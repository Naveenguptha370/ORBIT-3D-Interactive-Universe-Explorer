import { create } from "zustand";

export interface OrbitSimulationState {
  isPlaying: boolean;
  simulationSpeed: number;
  selectedPlanetSlug: string | null;
  focusMode: boolean;
  showLabels: boolean;
  showOrbitPaths: boolean;
  lowPerformanceMode: boolean;
  reducedMotion: boolean;
  soundEnabled: boolean; // Disabled by default per ORBIT specification
  togglePlaying: () => void;
  setSimulationSpeed: (speed: number) => void;
  selectPlanet: (slug: string | null) => void;
  setFocusMode: (enabled: boolean) => void;
  toggleLabels: () => void;
  toggleOrbitPaths: () => void;
  setLowPerformanceMode: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  resetSimulation: () => void;
}

export const useOrbitStore = create<OrbitSimulationState>((set) => ({
  isPlaying: true,
  simulationSpeed: 1,
  selectedPlanetSlug: null,
  focusMode: false,
  showLabels: true,
  showOrbitPaths: true,
  lowPerformanceMode: false,
  reducedMotion: false,
  soundEnabled: false,
  togglePlaying: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setSimulationSpeed: (speed) =>
    set({ simulationSpeed: Math.max(0.1, Math.min(10, speed)) }),
  selectPlanet: (slug) =>
    set({ selectedPlanetSlug: slug, focusMode: slug !== null }),
  setFocusMode: (enabled) => set({ focusMode: enabled }),
  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),
  toggleOrbitPaths: () =>
    set((state) => ({ showOrbitPaths: !state.showOrbitPaths })),
  setLowPerformanceMode: (enabled) => set({ lowPerformanceMode: enabled }),
  setReducedMotion: (enabled) => set({ reducedMotion: enabled }),
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
  resetSimulation: () =>
    set({
      isPlaying: true,
      simulationSpeed: 1,
      selectedPlanetSlug: null,
      focusMode: false,
      showLabels: true,
      showOrbitPaths: true,
    }),
}));
