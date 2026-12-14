import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Orbit,
  Radar,
  Sparkles,
  Telescope,
} from "lucide-react";
import { VERIFIED_PLANETS } from "@/data/planets";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { HeroSolarPreview } from "@/components/solar-system/HeroSolarPreview";

export default function HomePage() {
  const featuredPlanets = VERIFIED_PLANETS.filter((p) =>
    ["earth", "mars", "jupiter", "saturn"].includes(p.slug)
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section with 3D Solar System Background */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
        <HeroSolarPreview />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020612]/40 via-[#020612]/55 to-[#020612]"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <Badge variant="cyan" className="mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            NASA-Inspired 3D Astronomy Platform
          </Badge>

          <h1 className="font-[family-name:var(--font-orbitron)] bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-5xl font-bold tracking-[0.22em] text-transparent sm:text-7xl">
            ORBIT
          </h1>

          <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-medium tracking-wide text-cyan-200 sm:text-2xl">
            Explore Beyond Imagination.
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Journey through an interactive 3D solar system, inspect verified
            planetary telemetry, track Near-Earth asteroids, and explore NASA
            astronomical discoveries in real time.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(56,189,248,0.4)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <Orbit className="h-4 w-4" />
              Explore Universe
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/earth"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              <Globe2 className="h-4 w-4 text-cyan-300" />
              Earth Explorer
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Planets */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="purple">Solar System Catalog</Badge>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
              Featured Worlds
            </h2>
          </div>
          <Link
            href="/planets"
            className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            View all 8 planets <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPlanets.map((planet) => (
            <Link key={planet.slug} href={`/planets/${planet.slug}`}>
              <GlassPanel
                glow
                className="group flex h-full flex-col justify-between p-5 transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="h-4 w-4 rounded-full shadow-[0_0_12px_currentColor]"
                      style={{
                        backgroundColor: planet.accentColor,
                        color: planet.accentColor,
                      }}
                    />
                    <span className="text-xs text-slate-400">
                      {planet.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-orbitron)] text-lg font-bold text-white group-hover:text-cyan-300">
                    {planet.name}
                  </h3>
                  <p className="mt-1 text-xs text-cyan-200/80">
                    {planet.tagline}
                  </p>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {planet.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
                  <span>{planet.diameterKm.toLocaleString()} km</span>
                  <span>{planet.knownMoonsCount} moons</span>
                </div>
              </GlassPanel>
            </Link>
          ))}
        </div>
      </section>

      {/* APOD & Asteroid Modules Preview */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassPanel glow className="flex flex-col justify-between p-6">
            <div>
              <Badge variant="cyan">
                <Telescope className="h-3.5 w-3.5" />
                Astronomy Discovery Center
              </Badge>
              <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                NASA Astronomy Picture of the Day &amp; Image Archive
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Browse daily NASA APOD highlights and search the NASA Image and
                Video Library with verified dates, descriptions, and
                attribution.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/discoveries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Open Discovery Center <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </GlassPanel>

          <GlassPanel glow className="flex flex-col justify-between p-6">
            <div>
              <Badge variant="amber">
                <Radar className="h-3.5 w-3.5" />
                Near-Earth Object Tracker
              </Badge>
              <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                Live Asteroid Close-Approaches &amp; Telemetry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Monitor Near-Earth Objects via NASA NeoWs with close-approach
                dates, estimated diameters, relative velocity, miss distance,
                and source-provided hazard classifications.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/asteroids"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
              >
                Launch Asteroid Tracker <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </GlassPanel>
        </div>
      </section>
    </div>
  );
}
