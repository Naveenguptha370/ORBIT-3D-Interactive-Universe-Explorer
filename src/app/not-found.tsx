import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-4">
      <GlassPanel glow className="w-full p-8 text-center">
        <Badge variant="purple">404 · Sector Uncharted</Badge>
        <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white">
          Coordinates Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          The celestial route you requested is outside ORBIT&apos;s mapped
          telemetry.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full border border-cyan-400/40 bg-cyan-500/15 px-6 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
        >
          Return to Mission Control
        </Link>
      </GlassPanel>
    </div>
  );
}
