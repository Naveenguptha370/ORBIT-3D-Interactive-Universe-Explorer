"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { type PlanetRecord } from "@/data/planets";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

const CATEGORIES = ["All", "Terrestrial", "Gas Giant", "Ice Giant"] as const;

export function PlanetsCatalogClient({ planets }: { planets: PlanetRecord[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = planets.filter((planet) => {
    const matchesCategory = category === "All" || planet.category === category;
    const matchesQuery =
      query.trim() === "" ||
      planet.name.toLowerCase().includes(query.toLowerCase()) ||
      planet.tagline.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? "border-cyan-400 bg-cyan-500/20 text-white"
                  : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40"
              }`}
            >
              {cat}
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
            placeholder="Filter planets..."
            aria-label="Filter planets"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <GlassPanel className="p-10 text-center text-sm text-slate-400">
          No planets matched &ldquo;{query}&rdquo;.
        </GlassPanel>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((planet) => (
            <Link key={planet.slug} href={`/planets/${planet.slug}`}>
              <GlassPanel
                glow
                className="group flex h-full flex-col justify-between p-5 transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">
                      #{planet.orderFromSun}
                    </span>
                    <Badge variant="slate">{planet.category}</Badge>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <span
                      className="h-5 w-5 shrink-0 rounded-full shadow-[0_0_14px_currentColor]"
                      style={{
                        backgroundColor: planet.accentColor,
                        color: planet.accentColor,
                      }}
                    />
                    <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold text-white group-hover:text-cyan-300">
                      {planet.name}
                    </h2>
                  </div>

                  <p className="mt-2 text-xs text-cyan-200/80">
                    {planet.tagline}
                  </p>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {planet.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
                  <span>{planet.distanceFromSunAU} AU</span>
                  <span className="inline-flex items-center gap-1 text-cyan-300">
                    Inspect <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </GlassPanel>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
