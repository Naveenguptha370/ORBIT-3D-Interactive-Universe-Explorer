import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#030712] px-6 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(56,189,248,0.14),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(168,85,247,0.12),transparent_50%)]"
      />

      <main className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-xs font-medium tracking-widest text-cyan-300 uppercase">
          Phase 1 · Foundation Active
        </span>

        <h1 className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-5xl font-bold tracking-[0.2em] text-transparent sm:text-7xl">
          ORBIT
        </h1>

        <p className="mt-4 text-lg font-medium tracking-wide text-cyan-200/90 sm:text-xl">
          Explore Beyond Imagination.
        </p>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Interactive 3D Astronomy Platform powered by Next.js, Three.js,
          NASA Open APIs, and PostgreSQL.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/api/health"
            className="rounded-full border border-cyan-400/50 bg-cyan-500/15 px-6 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            Check System Health
          </Link>
        </div>
      </main>
    </div>
  );
}
