import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { DiscoveriesClient } from "@/components/astronomy/DiscoveriesClient";

export const metadata: Metadata = {
  title: "Astronomy Discovery Center",
  description:
    "Explore NASA Astronomy Picture of the Day and search the NASA Image and Video Library.",
};

export default function DiscoveriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge variant="cyan">NASA Open APIs</Badge>
        <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white sm:text-4xl">
          Astronomy Discovery Center
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Daily astronomical highlights from NASA APOD and searchable deep-space
          imagery from the NASA Image and Video Library.
        </p>
      </div>

      <DiscoveriesClient />
    </div>
  );
}
