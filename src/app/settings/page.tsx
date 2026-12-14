"use client";

import { useOrbitStore } from "@/store/useOrbitStore";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { ProfileSettingsCard } from "@/components/dashboard/ProfileSettingsCard";

export default function SettingsPage() {
  const lowPerformanceMode = useOrbitStore((s) => s.lowPerformanceMode);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const soundEnabled = useOrbitStore((s) => s.soundEnabled);
  const showLabels = useOrbitStore((s) => s.showLabels);
  const simulationSpeed = useOrbitStore((s) => s.simulationSpeed);

  const setLowPerformanceMode = useOrbitStore((s) => s.setLowPerformanceMode);
  const setReducedMotion = useOrbitStore((s) => s.setReducedMotion);
  const setSoundEnabled = useOrbitStore((s) => s.setSoundEnabled);
  const toggleLabels = useOrbitStore((s) => s.toggleLabels);
  const setSimulationSpeed = useOrbitStore((s) => s.setSimulationSpeed);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Badge variant="cyan">System Preferences</Badge>
      <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white">
        ORBIT Settings
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        Customize 3D rendering performance, motion accessibility, and audio
        behavior.
      </p>

      <div className="mt-8 space-y-4">
        <ProfileSettingsCard />
        <GlassPanel className="flex items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Reduced Motion Mode
            </h2>
            <p className="text-xs text-slate-400">
              Pauses orbital &amp; starfield animations for motion sensitivity.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Reduced Motion Mode"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
            className="h-5 w-5 accent-cyan-400"
          />
        </GlassPanel>

        <GlassPanel className="flex items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Low-Performance 3D Mode
            </h2>
            <p className="text-xs text-slate-400">
              Reduces star count, pixel ratio, and antialiasing for smoother
              battery/GPU usage.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Low-Performance 3D Mode"
            checked={lowPerformanceMode}
            onChange={(e) => setLowPerformanceMode(e.target.checked)}
            className="h-5 w-5 accent-cyan-400"
          />
        </GlassPanel>

        <GlassPanel className="flex items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Ambient Space Audio (Disabled by Default)
            </h2>
            <p className="text-xs text-slate-400">
              Optional subtle UI feedback. Off by default.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Ambient Space Audio"
            checked={soundEnabled}
            onChange={(e) => setSoundEnabled(e.target.checked)}
            className="h-5 w-5 accent-cyan-400"
          />
        </GlassPanel>

        <GlassPanel className="flex items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Show 3D Planet Labels
            </h2>
            <p className="text-xs text-slate-400">
              Display floating planet nameplates in the Solar System Explorer.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Show 3D Planet Labels"
            checked={showLabels}
            onChange={toggleLabels}
            className="h-5 w-5 accent-cyan-400"
          />
        </GlassPanel>

        <GlassPanel className="flex items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Default Simulation Speed ({simulationSpeed.toFixed(1)}x)
            </h2>
            <p className="text-xs text-slate-400">
              Adjust orbital velocity multiplier for the 3D Solar System.
            </p>
          </div>
          <input
            type="range"
            aria-label="Default Simulation Speed"
            min={0.1}
            max={5}
            step={0.1}
            value={simulationSpeed}
            onChange={(e) => setSimulationSpeed(Number(e.target.value))}
            className="w-32 accent-cyan-400"
          />
        </GlassPanel>
      </div>
    </div>
  );
}
