"use client";

import { ExternalLink, X } from "lucide-react";
import { type AsteroidEventItem } from "@/lib/api/neows";
import { Badge } from "@/components/ui/Badge";

interface AsteroidDetailDrawerProps {
  asteroid: AsteroidEventItem | null;
  onClose: () => void;
}

export function AsteroidDetailDrawer({
  asteroid,
  onClose,
}: AsteroidDetailDrawerProps) {
  if (!asteroid) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${asteroid.name}`}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="orbit-glass h-full w-full max-w-md overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge
              variant={asteroid.isPotentiallyHazardous ? "amber" : "emerald"}
            >
              {asteroid.isPotentiallyHazardous
                ? "Potentially Hazardous (NASA)"
                : "Non-Hazardous (NASA)"}
            </Badge>
            <h2 className="mt-2 font-[family-name:var(--font-orbitron)] text-xl font-bold text-white">
              {asteroid.name}
            </h2>
            <p className="text-xs text-slate-400">
              NEO Reference ID: {asteroid.neoReferenceId}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close asteroid drawer"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between rounded-xl bg-white/5 p-3">
            <dt className="text-slate-400">Close Approach Date</dt>
            <dd className="font-semibold text-white">
              {asteroid.closeApproachDate}
            </dd>
          </div>
          <div className="flex justify-between rounded-xl bg-white/5 p-3">
            <dt className="text-slate-400">Diameter Range</dt>
            <dd className="font-semibold text-white">
              {asteroid.estimatedDiameterMinKm.toFixed(3)} –{" "}
              {asteroid.estimatedDiameterMaxKm.toFixed(3)} km
            </dd>
          </div>
          <div className="flex justify-between rounded-xl bg-white/5 p-3">
            <dt className="text-slate-400">Relative Velocity</dt>
            <dd className="font-semibold text-white">
              {asteroid.relativeVelocityKmS.toFixed(2)} km/s
            </dd>
          </div>
          <div className="flex justify-between rounded-xl bg-white/5 p-3">
            <dt className="text-slate-400">Miss Distance</dt>
            <dd className="font-semibold text-white">
              {Math.round(asteroid.missDistanceKm).toLocaleString()} km (
              {asteroid.missDistanceLunar.toFixed(2)} LD)
            </dd>
          </div>
          <div className="flex justify-between rounded-xl bg-white/5 p-3">
            <dt className="text-slate-400">Orbiting Body</dt>
            <dd className="font-semibold text-white">
              {asteroid.orbitingBody}
            </dd>
          </div>
        </dl>

        {asteroid.nasaJplUrl && (
          <a
            href={asteroid.nasaJplUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
          >
            Open NASA JPL Small-Body Database{" "}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
