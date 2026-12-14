"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Search, Sparkles } from "lucide-react";
import { type DiscoveryImageItem } from "@/lib/api/nasa";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

const QUICK_TOPICS = [
  "James Webb",
  "Nebula",
  "Saturn",
  "Mars Rover",
  "Black Hole",
  "Galaxy",
];

export function DiscoveriesClient() {
  const [apod, setApod] = useState<DiscoveryImageItem | null>(null);
  const [apodCached, setApodCached] = useState(false);
  const [apodError, setApodError] = useState<string | null>(null);

  const [query, setQuery] = useState("James Webb");
  const [items, setItems] = useState<DiscoveryImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/apod")
      .then((res) => res.json())
      .then(
        (data: {
          item?: DiscoveryImageItem;
          cached?: boolean;
          error?: string;
        }) => {
          if (!active) return;
          if (data.item) {
            setApod(data.item);
            setApodCached(Boolean(data.cached));
          } else {
            setApodError(data.error ?? "NASA APOD temporarily unavailable.");
          }
        }
      )
      .catch(() => {
        if (active) setApodError("Failed to fetch NASA APOD.");
      });
    return () => {
      active = false;
    };
  }, []);

  async function runSearch(searchTerm: string) {
    setLoading(true);
    setSearchError(null);
    try {
      const res = await fetch(
        `/api/discoveries?q=${encodeURIComponent(searchTerm)}`
      );
      const data = (await res.json()) as {
        items?: DiscoveryImageItem[];
        error?: string;
      };
      if (!res.ok) {
        setSearchError(data.error ?? "Unable to search NASA archive.");
        setItems([]);
      } else {
        setItems(data.items ?? []);
      }
    } catch {
      setSearchError("Network error querying NASA Image Library.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/discoveries?q=James%20Webb")
      .then(async (res) => {
        const data = (await res.json()) as {
          items?: DiscoveryImageItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setSearchError(data.error ?? "Unable to search NASA archive.");
          setItems([]);
        } else {
          setItems(data.items ?? []);
        }
      })
      .catch(() => {
        if (active) {
          setSearchError("Network error querying NASA Image Library.");
          setItems([]);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-10">
      {/* APOD Spotlight */}
      <GlassPanel glow className="overflow-hidden p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="cyan">
            <Sparkles className="h-3.5 w-3.5" />
            NASA Astronomy Picture of the Day
          </Badge>
          {apod && (
            <Badge variant={apodCached ? "purple" : "emerald"}>
              {apodCached ? "Cached in PostgreSQL" : "Live NASA API"}
            </Badge>
          )}
        </div>

        {apod ? (
          <div className="mt-5 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40 lg:col-span-6">
              {apod.mediaType === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={apod.imageUrl}
                  alt={apod.title}
                  className="h-72 w-full object-cover sm:h-88"
                />
              ) : (
                <div className="flex h-72 items-center justify-center p-6 text-center text-sm text-cyan-300">
                  <a
                    href={apod.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Open Today&apos;s APOD Video
                  </a>
                </div>
              )}
            </div>
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                  {apod.title}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-cyan-300">
                  <Calendar className="h-3.5 w-3.5" />
                  {apod.captureDate} · {apod.attribution}
                </p>
                <p className="mt-4 line-clamp-6 text-sm leading-relaxed text-slate-300">
                  {apod.description}
                </p>
              </div>
              <div className="mt-4 text-xs text-slate-400">
                Source: {apod.source}
              </div>
            </div>
          </div>
        ) : apodError ? (
          <p className="mt-4 text-sm text-amber-300">{apodError}</p>
        ) : (
          <p className="mt-4 text-sm text-slate-400">
            Loading NASA Astronomy Picture of the Day...
          </p>
        )}
      </GlassPanel>

      {/* NASA Image Library Search */}
      <div className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
              NASA Image &amp; Video Archive
            </h2>
            <p className="text-xs text-slate-400">
              Search verified NASA mission photography with dates and
              attribution.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runSearch(query);
            }}
            className="flex w-full gap-2 sm:w-96"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search nebulae, planets, missions..."
                aria-label="Search NASA images"
                className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/30"
            >
              Search
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setQuery(topic);
                void runSearch(topic);
              }}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              {topic}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <GlassPanel key={idx} className="h-72 animate-pulse p-4">
                <span className="sr-only">Loading discovery card...</span>
              </GlassPanel>
            ))}
          </div>
        ) : searchError ? (
          <GlassPanel className="p-8 text-center text-sm text-amber-300">
            {searchError}
          </GlassPanel>
        ) : items.length === 0 ? (
          <GlassPanel className="p-8 text-center text-sm text-slate-400">
            No NASA archive images found for &ldquo;{query}&rdquo;.
          </GlassPanel>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/discoveries/${encodeURIComponent(item.externalId)}`}
              >
                <GlassPanel className="group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-cyan-400/40">
                  <div className="h-48 w-full overflow-hidden bg-black/50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="line-clamp-2 text-sm font-semibold text-white group-hover:text-cyan-300">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
                      <span>{item.captureDate}</span>
                      <span className="truncate max-w-[140px]">
                        {item.attribution}
                      </span>
                    </div>
                  </div>
                </GlassPanel>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
