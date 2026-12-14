import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  Heart,
  Orbit,
  Radar,
  Settings,
  Telescope,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import { VERIFIED_PLANETS } from "@/data/planets";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { ExplorationHistoryList } from "@/components/dashboard/ExplorationHistoryList";
import { SavedImagesList } from "@/components/dashboard/SavedImagesList";
import { DashboardApodWidget } from "@/components/dashboard/DashboardApodWidget";
import { DashboardAsteroidsWidget } from "@/components/dashboard/DashboardAsteroidsWidget";

export const metadata: Metadata = {
  title: "Mission Dashboard",
  description:
    "Personal ORBIT mission control showing exploration stats, favorites, APOD, and Near-Earth Object updates.",
};

export default async function DashboardPage() {
  const user = await getSessionUser();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="cyan">Mission Control</Badge>
          <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white">
            {user
              ? `Welcome, ${user.name ?? user.email}`
              : "Explorer Dashboard"}
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Track your cosmic exploration, saved worlds, and live NASA
            telemetry.
          </p>
        </div>

        {!user && (
          <div className="flex gap-3">
            <Link
              href="/login"
              className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              Register
            </Link>
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">Indexed Planets</p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-white">
            {VERIFIED_PLANETS.length}
          </p>
          <p className="mt-1 text-xs text-cyan-300">All 8 solar worlds ready</p>
        </GlassPanel>

        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">3D Simulation</p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-cyan-300">
            Active
          </p>
          <Link
            href="/explore"
            className="mt-1 inline-block text-xs text-slate-300 hover:text-white"
          >
            Open Solar System →
          </Link>
        </GlassPanel>

        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">NASA APOD &amp; Archive</p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-purple-300">
            Live
          </p>
          <Link
            href="/discoveries"
            className="mt-1 inline-block text-xs text-slate-300 hover:text-white"
          >
            View Discoveries →
          </Link>
        </GlassPanel>

        <GlassPanel glow className="p-5">
          <p className="text-xs text-slate-400">Near-Earth Objects</p>
          <p className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-amber-300">
            NeoWs
          </p>
          <Link
            href="/asteroids"
            className="mt-1 inline-block text-xs text-slate-300 hover:text-white"
          >
            Track Asteroids →
          </Link>
        </GlassPanel>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            href: "/explore",
            title: "3D Solar System Explorer",
            desc: "Inspect planetary orbits, axial tilts, and focus-mode telemetry.",
            icon: Orbit,
          },
          {
            href: "/planets",
            title: "Planetary Telemetry Catalog",
            desc: "Compare physical metrics, atmospheres, and moons.",
            icon: Compass,
          },
          {
            href: "/favorites",
            title: "Saved Favorites",
            desc: "Manage your bookmarked planets and astronomical objects.",
            icon: Heart,
          },
          {
            href: "/discoveries",
            title: "Astronomy Discovery Center",
            desc: "Browse NASA APOD and deep-space mission photography.",
            icon: Telescope,
          },
          {
            href: "/asteroids",
            title: "Asteroid Tracker",
            desc: "Monitor Near-Earth Object close approaches and velocities.",
            icon: Radar,
          },
          {
            href: "/settings",
            title: "ORBIT Preferences",
            desc: "Configure reduced-motion, performance mode, and audio.",
            icon: Settings,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href}>
              <GlassPanel className="h-full p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/40">
                <Icon className="h-5 w-5 text-cyan-300" />
                <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-base font-bold text-white">
                  {card.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {card.desc}
                </p>
              </GlassPanel>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <DashboardApodWidget />
        <DashboardAsteroidsWidget />
      </div>

      {user && (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="mb-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
              Recently Explored
            </h2>
            <ExplorationHistoryList />
          </div>
          <div className="lg:col-span-7">
            <h2 className="mb-3 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
              Saved Astronomy Images
            </h2>
            <SavedImagesList />
          </div>
        </div>
      )}
    </div>
  );
}
