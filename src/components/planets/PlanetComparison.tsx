import { type PlanetRecord } from "@/data/planets";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface PlanetComparisonProps {
  planet: PlanetRecord;
  earth: PlanetRecord;
}

export function PlanetComparison({ planet, earth }: PlanetComparisonProps) {
  const diameterRatio = (planet.diameterKm / earth.diameterKm).toFixed(2);
  const gravityRatio = (planet.gravityMs2 / earth.gravityMs2).toFixed(2);
  const yearRatio = (
    planet.orbitalPeriodDays / earth.orbitalPeriodDays
  ).toFixed(2);

  return (
    <GlassPanel className="p-6">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
        {planet.name} vs. Earth Comparison
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-xs text-slate-400">Relative Diameter</p>
          <p className="mt-1 text-lg font-bold text-cyan-300">
            {diameterRatio}× Earth
          </p>
        </div>
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-xs text-slate-400">Surface Gravity</p>
          <p className="mt-1 text-lg font-bold text-purple-300">
            {gravityRatio}× Earth
          </p>
        </div>
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-xs text-slate-400">Orbital Year Length</p>
          <p className="mt-1 text-lg font-bold text-amber-300">
            {yearRatio}× Earth
          </p>
        </div>
      </div>
    </GlassPanel>
  );
}
