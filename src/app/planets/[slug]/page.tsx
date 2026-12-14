import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Moon, Sparkles } from "lucide-react";
import { VERIFIED_PLANETS } from "@/data/planets";
import { VERIFIED_CELESTIAL_OBJECTS } from "@/data/moons";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { PlanetPreview3D } from "@/components/planets/PlanetPreview3D";

export async function generateStaticParams() {
  return VERIFIED_PLANETS.map((planet) => ({ slug: planet.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const planet = VERIFIED_PLANETS.find((p) => p.slug === slug);
  if (!planet) {
    return { title: "Planet Not Found" };
  }
  return {
    title: `${planet.name} – Planetary Telemetry`,
    description: planet.description,
  };
}

export default async function PlanetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const planet = VERIFIED_PLANETS.find((p) => p.slug === slug);

  if (!planet) {
    notFound();
  }

  const earth = VERIFIED_PLANETS.find((p) => p.slug === "earth");
  const moons = VERIFIED_CELESTIAL_OBJECTS.filter(
    (obj) => obj.parentPlanetSlug === planet.slug
  );

  const diameterRatio = earth
    ? (planet.diameterKm / earth.diameterKm).toFixed(2)
    : "1.00";
  const gravityRatio = earth
    ? (planet.gravityMs2 / earth.gravityMs2).toFixed(2)
    : "1.00";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/planets"
        className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Planets
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <PlanetPreview3D
            accentColor={planet.accentColor}
            hasRings={planet.hasRings}
            slug={planet.slug}
            axialTiltDeg={planet.axialTiltDeg}
          />
          <p className="mt-2 text-xs text-slate-400">
            Interactive 3D illustrative model · Drag to rotate, scroll to zoom.
          </p>
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan">{planet.category}</Badge>
              <Badge variant="purple">Orbit #{planet.orderFromSun}</Badge>
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-4xl font-bold text-white">
              {planet.name}
            </h1>
            <p className="mt-1 text-base font-medium text-cyan-300">
              {planet.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {planet.description}
            </p>
          </div>

          <GlassPanel glow className="p-5">
            <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Verified Physical Telemetry
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-400">Diameter</dt>
                <dd className="font-semibold text-white">
                  {planet.diameterKm.toLocaleString()} km
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Mass</dt>
                <dd className="font-semibold text-white">{planet.massKg} kg</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Surface Gravity</dt>
                <dd className="font-semibold text-white">
                  {planet.gravityMs2} m/s²
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Orbital Period</dt>
                <dd className="font-semibold text-white">
                  {planet.orbitalPeriodDays.toLocaleString()} days
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Rotation Period</dt>
                <dd className="font-semibold text-white">
                  {planet.rotationPeriodHours} hrs
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Mean Temperature</dt>
                <dd className="font-semibold text-white">
                  {planet.meanTempCelsius} °C
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Distance from Sun</dt>
                <dd className="font-semibold text-white">
                  {planet.distanceFromSunAU} AU
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Axial Tilt</dt>
                <dd className="font-semibold text-white">
                  {planet.axialTiltDeg}°
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Known Moons</dt>
                <dd className="font-semibold text-white">
                  {planet.knownMoonsCount}
                </dd>
              </div>
            </dl>
          </GlassPanel>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span>
              Comparison vs. Earth: {diameterRatio}× diameter · {gravityRatio}×
              gravity
            </span>
            <a
              href={planet.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
            >
              {planet.dataSource} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Atmosphere & Discoveries */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <GlassPanel className="p-6">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
            Atmospheric Composition
          </h2>
          <div className="mt-4 space-y-3">
            {planet.atmosphere.map((item) => (
              <div
                key={item.gas}
                className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 text-sm"
              >
                <span className="text-slate-200">{item.gas}</span>
                <span className="font-semibold text-cyan-300">
                  {item.percentage}
                </span>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="p-6">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
            <Sparkles className="h-4 w-4 text-purple-300" />
            Notable Scientific Discoveries
          </h2>
          <div className="mt-4 space-y-4">
            {planet.notableDiscoveries.map((disc) => (
              <div
                key={disc.title}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">
                    {disc.title}
                  </h3>
                  <Badge variant="purple">{disc.year}</Badge>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {disc.summary}
                </p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      {/* Known Moons */}
      <GlassPanel className="mt-8 p-6">
        <h2 className="flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
          <Moon className="h-4 w-4 text-cyan-300" />
          Featured Known Moons ({planet.knownMoonsCount} total)
        </h2>
        {moons.length === 0 ? (
          <p className="mt-3 text-sm text-slate-400">
            {planet.knownMoonsCount === 0
              ? `${planet.name} has no known natural satellites.`
              : `Detailed moon profiles for ${planet.name} are indexed in the catalog.`}
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moons.map((moon) => (
              <div
                key={moon.slug}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <h3 className="font-semibold text-white">{moon.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {moon.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-cyan-300">
                  {moon.diameterKm && (
                    <span>Diameter: {moon.diameterKm.toLocaleString()} km</span>
                  )}
                  {moon.orbitalPeriodDays && (
                    <span>Orbit: {moon.orbitalPeriodDays} days</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassPanel>
    </div>
  );
}
