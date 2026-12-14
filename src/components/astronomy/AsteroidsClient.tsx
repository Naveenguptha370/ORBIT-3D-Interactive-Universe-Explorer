"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  Radar,
  Search,
  ShieldCheck,
} from "lucide-react";
import { type AsteroidEventItem } from "@/lib/api/neows";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { computeAsteroidStats } from "@/lib/astronomy/asteroidStats";
import { AsteroidDetailDrawer } from "./AsteroidDetailDrawer";

export function AsteroidsClient() {
  const [asteroids, setAsteroids] = useState<AsteroidEventItem[]>([]);
  const [source, setSource] = useState<string>("NASA NeoWs");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [hazardFilter, setHazardFilter] = useState<"all" | "true" | "false">(
    "all"
  );
  const [selectedAsteroid, setSelectedAsteroid] =
    useState<AsteroidEventItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/asteroids")
      .then((res) => res.json())
      .then(
        (data: {
          asteroids?: AsteroidEventItem[];
          source?: string;
          error?: string;
        }) => {
          if (!active) return;
          setAsteroids(data.asteroids ?? []);
          if (data.source) setSource(data.source);
          if (data.error && (data.asteroids ?? []).length === 0) {
            setError(data.error);
          }
        }
      )
      .catch(() => {
        if (active) setError("Failed to connect to Asteroid Tracker API.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return asteroids.filter((neo) => {
      const matchesHazard =
        hazardFilter === "all" ||
        (hazardFilter === "true" && neo.isPotentiallyHazardous) ||
        (hazardFilter === "false" && !neo.isPotentiallyHazardous);
      const matchesQuery =
        query.trim() === "" ||
        neo.name.toLowerCase().includes(query.toLowerCase()) ||
        neo.neoReferenceId.includes(query.trim());
      return matchesHazard && matchesQuery;
    });
  }, [asteroids, hazardFilter, query]);

  const stats = useMemo(() => computeAsteroidStats(asteroids), [asteroids]);
  const hazardousCount = stats.hazardousCount;
  const closest = stats.closestApproach;

  const maxDiameter = Math.max(
    0.01,
    ...filtered.slice(0, 8).map((a) => a.estimatedDiameterMaxKm)
  );

  return (
    <div className="space-y-8">
      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">Tracked Near-Earth Objects</p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-white">
            {asteroids.length}
          </p>
          <p className="mt-1 text-[11px] text-cyan-300">Source: {source}</p>
        </GlassPanel>

        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">
            NASA-Classified Potentially Hazardous
          </p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-amber-300">
            {hazardousCount}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Strictly source-provided classification
          </p>
        </GlassPanel>

        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">Closest Approach</p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-cyan-300">
            {closest ? `${closest.missDistanceLunar.toFixed(1)} LD` : "—"}
          </p>
          <p className="mt-1 truncate text-[11px] text-slate-400">
            {closest ? closest.name : "Awaiting telemetry"}
          </p>
        </GlassPanel>
      </div>

      {/* Diameter Distribution Chart */}
      {filtered.length > 0 && (
        <GlassPanel className="p-6">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-white">
            Estimated Max Diameter Comparison (km)
          </h2>
          <div className="mt-4 space-y-2.5">
            {filtered.slice(0, 8).map((neo) => {
              const pct = Math.max(
                4,
                Math.round((neo.estimatedDiameterMaxKm / maxDiameter) * 100)
              );
              return (
                <div key={neo.neoReferenceId} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span className="truncate font-medium">{neo.name}</span>
                    <span className="text-cyan-300">
                      {neo.estimatedDiameterMaxKm.toFixed(3)} km
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full rounded-full ${
                        neo.isPotentiallyHazardous
                          ? "bg-amber-400"
                          : "bg-cyan-400"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", "All Objects"],
              ["true", "Potentially Hazardous"],
              ["false", "Non-Hazardous"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setHazardFilter(val)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                hazardFilter === val
                  ? "border-cyan-400 bg-cyan-500/20 text-white"
                  : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search asteroid name or ID..."
            aria-label="Search asteroids"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <GlassPanel className="p-10 text-center text-sm text-cyan-300">
          Fetching Near-Earth Object telemetry from NASA NeoWs...
        </GlassPanel>
      ) : error ? (
        <GlassPanel className="p-8 text-center text-sm text-amber-300">
          {error}
        </GlassPanel>
      ) : filtered.length === 0 ? (
        <GlassPanel className="p-8 text-center text-sm text-slate-400">
          No Near-Earth Objects matched your current filters.
        </GlassPanel>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((neo) => (
            <GlassPanel key={neo.neoReferenceId} className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-white">
                    <Radar className="h-4 w-4 text-cyan-300" />
                    {neo.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Approach Date: {neo.closeApproachDate} · Orbiting{" "}
                    {neo.orbitingBody}
                  </p>
                </div>

                {neo.isPotentiallyHazardous ? (
                  <Badge variant="amber">
                    <AlertTriangle className="h-3 w-3" />
                    Potentially Hazardous
                  </Badge>
                ) : (
                  <Badge variant="emerald">
                    <ShieldCheck className="h-3 w-3" />
                    Non-Hazardous
                  </Badge>
                )}
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-lg bg-white/5 p-2.5">
                  <dt className="text-slate-400">Diameter (km)</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {neo.estimatedDiameterMinKm.toFixed(3)} –{" "}
                    {neo.estimatedDiameterMaxKm.toFixed(3)}
                  </dd>
                </div>
                <div className="rounded-lg bg-white/5 p-2.5">
                  <dt className="text-slate-400">Velocity</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {neo.relativeVelocityKmS.toFixed(2)} km/s
                  </dd>
                </div>
                <div className="rounded-lg bg-white/5 p-2.5">
                  <dt className="text-slate-400">Miss Distance</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    {Math.round(neo.missDistanceKm).toLocaleString()} km
                  </dd>
                </div>
              </dl>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedAsteroid(neo)}
                  className="text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Inspect Telemetry →
                </button>
                {neo.nasaJplUrl && (
                  <a
                    href={neo.nasaJplUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                  >
                    NASA JPL Small-Body DB <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </GlassPanel>
          ))}
        </div>
      )}

      <AsteroidDetailDrawer
        asteroid={selectedAsteroid}
        onClose={() => setSelectedAsteroid(null)}
      />
    </div>
  );
}
