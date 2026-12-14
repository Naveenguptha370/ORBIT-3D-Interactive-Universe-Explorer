import type { Metadata } from "next";
import { VERIFIED_PLANETS } from "@/data/planets";
import { Badge } from "@/components/ui/Badge";
import { PlanetsCatalogClient } from "@/components/planets/PlanetsCatalogClient";

export const metadata: Metadata = {
  title: "Planets Catalog",
  description:
    "Explore all eight planets in our solar system with verified NASA Planetary Fact Sheet metrics.",
};

export default function PlanetsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <Badge variant="cyan">NASA Planetary Fact Sheet</Badge>
        <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white sm:text-4xl">
          Solar System Worlds
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Select any planet to inspect its interactive 3D preview, physical
          telemetry, atmospheric composition, known moons, and scientific
          discoveries.
        </p>
      </div>

      <PlanetsCatalogClient planets={VERIFIED_PLANETS} />
    </div>
  );
}
