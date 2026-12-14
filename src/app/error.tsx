"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ORBIT boundary caught error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-4">
      <GlassPanel glow className="w-full p-8 text-center">
        <Badge variant="red">Telemetry Interrupted</Badge>
        <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-2xl font-bold text-white">
          Something Went Off-Orbit
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          An unexpected error occurred while rendering this module.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
          >
            Retry Module
          </button>
          <Link
            href="/"
            className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            Return Home
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
}
