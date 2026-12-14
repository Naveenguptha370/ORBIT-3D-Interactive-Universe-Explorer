"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Info,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { VERIFIED_PLANETS } from "@/data/planets";
import { useOrbitStore } from "@/store/useOrbitStore";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

const SpaceCanvas = dynamic(
  () => import("./SpaceCanvas").then((mod) => mod.SpaceCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#020612] text-sm text-cyan-300">
        Initializing 3D Solar System...
      </div>
    ),
  }
);

const SolarSystemScene = dynamic(
  () => import("./SolarSystemScene").then((mod) => mod.SolarSystemScene),
  { ssr: false }
);

export function SolarSystemExplorer() {
  const isPlaying = useOrbitStore((s) => s.isPlaying);
  const simulationSpeed = useOrbitStore((s) => s.simulationSpeed);
  const selectedPlanetSlug = useOrbitStore((s) => s.selectedPlanetSlug);
  const showLabels = useOrbitStore((s) => s.showLabels);
  const showOrbitPaths = useOrbitStore((s) => s.showOrbitPaths);
  const togglePlaying = useOrbitStore((s) => s.togglePlaying);
  const setSimulationSpeed = useOrbitStore((s) => s.setSimulationSpeed);
  const selectPlanet = useOrbitStore((s) => s.selectPlanet);
  const toggleLabels = useOrbitStore((s) => s.toggleLabels);
  const toggleOrbitPaths = useOrbitStore((s) => s.toggleOrbitPaths);
  const resetSimulation = useOrbitStore((s) => s.resetSimulation);

  const selectedPlanet = VERIFIED_PLANETS.find(
    (p) => p.slug === selectedPlanetSlug
  );

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#020612]">
      <SpaceCanvas cameraPosition={[0, 22, 52]} fov={48}>
        <SolarSystemScene interactive />
      </SpaceCanvas>

      {/* Top Left Scale Disclaimer & Planet Quick Selector */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex flex-wrap items-start justify-between gap-3">
        <GlassPanel className="pointer-events-auto max-w-md px-4 py-3">
          <div className="flex items-center gap-2">
            <Badge variant="amber">Illustrative Simulation</Badge>
            <span className="text-xs text-slate-400">8 Planets + Sun</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            <Info className="mr-1 inline h-3.5 w-3.5 text-cyan-300" />
            Planetary sizes, orbital radii, and speeds are visually scaled for
            3D legibility and are <strong>not to physical scale</strong>.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {VERIFIED_PLANETS.map((planet) => (
              <button
                key={planet.slug}
                type="button"
                onClick={() => selectPlanet(planet.slug)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  selectedPlanetSlug === planet.slug
                    ? "border-cyan-400 bg-cyan-500/20 text-white"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                }`}
              >
                {planet.name}
              </button>
            ))}
          </div>
        </GlassPanel>

        {/* Selected Planet HUD */}
        {selectedPlanet && (
          <GlassPanel glow className="pointer-events-auto w-full max-w-sm p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge variant="cyan">{selectedPlanet.category}</Badge>
                <h2 className="mt-2 font-[family-name:var(--font-orbitron)] text-xl font-bold text-white">
                  {selectedPlanet.name}
                </h2>
                <p className="text-xs text-cyan-300">
                  {selectedPlanet.tagline}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close planet info panel"
                onClick={() => selectPlanet(null)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {selectedPlanet.description}
            </p>

            <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-white/5 p-2.5">
                <dt className="text-slate-400">Diameter</dt>
                <dd className="mt-0.5 font-semibold text-white">
                  {selectedPlanet.diameterKm.toLocaleString()} km
                </dd>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <dt className="text-slate-400">Gravity</dt>
                <dd className="mt-0.5 font-semibold text-white">
                  {selectedPlanet.gravityMs2} m/s²
                </dd>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <dt className="text-slate-400">Orbital Period</dt>
                <dd className="mt-0.5 font-semibold text-white">
                  {selectedPlanet.orbitalPeriodDays.toLocaleString()} days
                </dd>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <dt className="text-slate-400">Mean Temp</dt>
                <dd className="mt-0.5 font-semibold text-white">
                  {selectedPlanet.meanTempCelsius} °C
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">
                Source: {selectedPlanet.dataSource}
              </span>
              <Link
                href={`/planets/${selectedPlanet.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/30"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Full Telemetry
              </Link>
            </div>
          </GlassPanel>
        )}
      </div>

      {/* Bottom Simulation Controls */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2">
        <GlassPanel
          glow
          className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlaying}
              aria-label={isPlaying ? "Pause simulation" : "Resume simulation"}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Resume
                </>
              )}
            </button>

            <button
              type="button"
              onClick={resetSimulation}
              aria-label="Reset simulation"
              className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300">
            <span>Speed {simulationSpeed.toFixed(1)}x</span>
            <input
              type="range"
              min={0.1}
              max={5}
              step={0.1}
              value={simulationSpeed}
              onChange={(e) => setSimulationSpeed(Number(e.target.value))}
              className="w-24 accent-cyan-400 sm:w-32"
            />
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLabels}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs transition ${
                showLabels
                  ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                  : "border-white/10 bg-white/5 text-slate-400"
              }`}
            >
              {showLabels ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              Labels
            </button>
            <button
              type="button"
              onClick={toggleOrbitPaths}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs transition ${
                showOrbitPaths
                  ? "border-purple-400/40 bg-purple-500/15 text-purple-200"
                  : "border-white/10 bg-white/5 text-slate-400"
              }`}
            >
              Orbits
            </button>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
