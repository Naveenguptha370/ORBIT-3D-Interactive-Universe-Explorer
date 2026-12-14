import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, ExternalLink } from "lucide-react";
import { searchNasaImages } from "@/lib/api/nasa";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { SaveDiscoveryButton } from "@/components/astronomy/SaveDiscoveryButton";

export const metadata: Metadata = {
  title: "Discovery Detail",
};

export default async function DiscoveryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const { items } = await searchNasaImages(decodedId, 1);
  const item = items.find((i) => i.externalId === decodedId) ?? items[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/discoveries"
        className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Discovery Center
      </Link>

      {!item ? (
        <GlassPanel className="mt-6 p-10 text-center text-sm text-slate-400">
          Could not load NASA archive entry for ID &ldquo;{decodedId}&rdquo;.
        </GlassPanel>
      ) : (
        <GlassPanel glow className="mt-6 overflow-hidden p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="cyan">{item.source}</Badge>
            <span className="flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              {item.captureDate}
            </span>
          </div>

          <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white sm:text-3xl">
            {item.title}
          </h1>

          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-black/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="max-h-[540px] w-full object-contain"
            />
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-300">
            {item.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
            <SaveDiscoveryButton
              externalId={item.externalId}
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
              captureDate={item.captureDate}
              attribution={item.attribution}
              source={item.source}
            />
            <span>Attribution: {item.attribution}</span>
            <a
              href={`https://images.nasa.gov/details/${encodeURIComponent(item.externalId)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
            >
              View on NASA Images <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </GlassPanel>
      )}
    </div>
  );
}
