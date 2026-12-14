import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-cyan-500/15 bg-[#020612]/90 py-10 text-sm text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-[0.2em] text-white">
            ORBIT
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Explore Beyond Imagination. Scientific metrics sourced from NASA
            Planetary Fact Sheets &amp; NASA Open APIs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link href="/explore" className="hover:text-cyan-300">
            3D Solar System
          </Link>
          <Link href="/planets" className="hover:text-cyan-300">
            Planets
          </Link>
          <Link href="/earth" className="hover:text-cyan-300">
            Earth Explorer
          </Link>
          <Link href="/discoveries" className="hover:text-cyan-300">
            Discoveries
          </Link>
          <Link href="/asteroids" className="hover:text-cyan-300">
            Asteroids
          </Link>
          <Link href="/api/health" className="hover:text-cyan-300">
            API Health
          </Link>
        </div>
      </div>
    </footer>
  );
}
