import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { AsteroidsClient } from "@/components/astronomy/AsteroidsClient";

export const metadata: Metadata = {
  title: "Asteroid Tracker",
  description:
    "Track Near-Earth Objects with NASA NeoWs close-approach dates, diameter estimates, relative velocity, and miss distances.",
};

export default function AsteroidsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge variant="amber">NASA Near-Earth Object Web Service</Badge>
        <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white sm:text-4xl">
          Asteroid Tracker
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Monitor Near-Earth Objects approaching Earth using verified NASA NeoWs
          telemetry. Hazard classifications reflect NASA&apos;s official
          designation.
        </p>
      </div>

      <AsteroidsClient />
    </div>
  );
}
