"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { type GlobalSearchResult } from "@/app/api/search/route";

export function GlobalSearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<
    "all" | "planet" | "celestial_object" | "asteroid" | "image"
  >("all");
  const [results, setResults] = useState<GlobalSearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open || query.trim() === "") {
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      fetch(
        `/api/search?q=${encodeURIComponent(query.trim())}&type=${type}&limit=12`
      )
        .then((r) => r.json())
        .then((data: { results?: GlobalSearchResult[] }) => {
          setResults(data.results ?? []);
        })
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 180);

    return () => clearTimeout(timer);
  }, [open, query, type]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open global search"
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
      >
        <Search className="h-3.5 w-3.5 text-cyan-300" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-400 md:inline">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Global Universe Search"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="orbit-glass orbit-glow w-full max-w-xl rounded-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Search className="h-4 w-4 text-cyan-300" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search planets, moons, asteroids, or NASA images..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "All"],
                  ["planet", "Planets"],
                  ["celestial_object", "Moons & Stars"],
                  ["asteroid", "Asteroids"],
                  ["image", "Images"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setType(val)}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] transition ${
                    type === val
                      ? "border-cyan-400 bg-cyan-500/20 text-white"
                      : "border-white/10 bg-white/5 text-slate-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-4 max-h-72 space-y-1.5 overflow-y-auto">
              {query.trim() === "" ? (
                <p className="py-6 text-center text-xs text-slate-400">
                  Try searching for &ldquo;Saturn&rdquo;, &ldquo;Europa&rdquo;,
                  or &ldquo;Mars&rdquo;.
                </p>
              ) : loading ? (
                <p className="py-6 text-center text-xs text-cyan-300">
                  Searching catalog...
                </p>
              ) : results.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                results.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition hover:bg-white/10"
                  >
                    <div>
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="text-xs text-slate-400">{item.subtitle}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-cyan-300 uppercase">
                      {item.type.replace("_", " ")}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
