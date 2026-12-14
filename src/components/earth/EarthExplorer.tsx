"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Cloud, Moon, Pause, Play, SunMoon } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

const SpaceCanvas = dynamic(
  () =>
    import("@/components/solar-system/SpaceCanvas").then(
      (mod) => mod.SpaceCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#020612] text-sm text-cyan-300">
        Loading 3D Earth Explorer...
      </div>
    ),
  }
);

const EarthScene = dynamic(
  () => import("./EarthScene").then((mod) => mod.EarthScene),
  { ssr: false }
);

export function EarthExplorer() {
  const [showClouds, setShowClouds] = useState(true);
  const [showMoon, setShowMoon] = useState(true);
  const [showNightLights, setShowNightLights] = useState(true);
  const [isRotating, setIsRotating] = useState(true);

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#020612]">
      <SpaceCanvas cameraPosition={[0, 2.2, 8.8]} fov={44}>
        <EarthScene
          showClouds={showClouds}
          showMoon={showMoon}
          showNightLights={showNightLights}
          isRotating={isRotating}
        />
      </SpaceCanvas>

      <div className="pointer-events-none absolute top-4 left-4 z-10 max-w-sm">
        <GlassPanel glow className="pointer-events-auto p-5">
          <Badge variant="cyan">Earth &amp; Lunar System</Badge>
          <h1 className="mt-2 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-white">
            Earth Explorer
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            Interactive 3D Earth with procedural day/night terminator,
            city-light night glow, atmospheric Fresnel scattering, cloud deck,
            and Moon orbit (illustrative scale).
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-white/5 p-2.5">
              <dt className="text-slate-400">Diameter</dt>
              <dd className="font-semibold text-white">12,742 km</dd>
            </div>
            <div className="rounded-lg bg-white/5 p-2.5">
              <dt className="text-slate-400">Axial Tilt</dt>
              <dd className="font-semibold text-white">23.44°</dd>
            </div>
            <div className="rounded-lg bg-white/5 p-2.5">
              <dt className="text-slate-400">Lunar Distance</dt>
              <dd className="font-semibold text-white">384,400 km</dd>
            </div>
            <div className="rounded-lg bg-white/5 p-2.5">
              <dt className="text-slate-400">Gravity</dt>
              <dd className="font-semibold text-white">9.80 m/s²</dd>
            </div>
          </dl>
        </GlassPanel>
      </div>

      <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2">
        <GlassPanel
          glow
          className="pointer-events-auto flex flex-wrap items-center gap-2 px-4 py-2.5"
        >
          <button
            type="button"
            onClick={() => setIsRotating((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
          >
            {isRotating ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Rotate
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowClouds((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition ${
              showClouds
                ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                : "border-white/10 bg-white/5 text-slate-400"
            }`}
          >
            <Cloud className="h-3.5 w-3.5" /> Clouds
          </button>

          <button
            type="button"
            onClick={() => setShowNightLights((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition ${
              showNightLights
                ? "border-amber-400/40 bg-amber-500/15 text-amber-200"
                : "border-white/10 bg-white/5 text-slate-400"
            }`}
          >
            <SunMoon className="h-3.5 w-3.5" /> Night Lights
          </button>

          <button
            type="button"
            onClick={() => setShowMoon((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition ${
              showMoon
                ? "border-purple-400/40 bg-purple-500/15 text-purple-200"
                : "border-white/10 bg-white/5 text-slate-400"
            }`}
          >
            <Moon className="h-3.5 w-3.5" /> Moon
          </button>
        </GlassPanel>
      </div>
    </div>
  );
}
