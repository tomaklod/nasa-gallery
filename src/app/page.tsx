"use client";

import { useState, useEffect, useCallback } from "react";
import { Hero } from "@/components/hero";
import { ImageGrid } from "@/components/image-grid";
import { Lightbox } from "@/components/lightbox";
import { DatePicker } from "@/components/date-picker";
import type { ApodEntry } from "@/lib/types";

function getLast30Days(): { start: string; end: string } {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 29);
  return {
    start: start.toISOString().split("T")[0],
    end: end.toISOString().split("T")[0],
  };
}

export default function HomePage() {
  const [today, setToday] = useState<ApodEntry | null>(null);
  const [gallery, setGallery] = useState<ApodEntry[]>([]);
  const [heroLoading, setHeroLoading] = useState(true);
  const [gridLoading, setGridLoading] = useState(true);
  const [heroError, setHeroError] = useState<string | null>(null);
  const [gridError, setGridError] = useState<string | null>(null);
  const [selected, setSelected] = useState<ApodEntry | null>(null);

  useEffect(() => {
    fetch("/api/apod/today")
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setToday(data);
      })
      .catch((e) => setHeroError(e.message))
      .finally(() => setHeroLoading(false));

    const { start, end } = getLast30Days();
    fetch(`/api/apod/range?start_date=${start}&end_date=${end}`)
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error(data.error ?? "Invalid response");
        setGallery([...data].reverse());
      })
      .catch((e) => setGridError(e.message))
      .finally(() => setGridLoading(false));
  }, []);

  const handleDateSelect = useCallback((date: string) => {
    setGridLoading(true);
    setGridError(null);
    fetch(`/api/apod?date=${date}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setSelected(data);
        setGallery([data]);
      })
      .catch((e) => setGridError(e.message))
      .finally(() => setGridLoading(false));
  }, []);

  const handleReset = useCallback(() => {
    setGridLoading(true);
    setGridError(null);
    const { start, end } = getLast30Days();
    fetch(`/api/apod/range?start_date=${start}&end_date=${end}`)
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error(data.error ?? "Invalid response");
        setGallery([...data].reverse());
      })
      .catch((e) => setGridError(e.message))
      .finally(() => setGridLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-lg font-semibold tracking-tight text-gray-900">
              NASA{" "}
              <span className="text-[#5e6ad2]">APOD</span>
            </span>
            <span className="hidden sm:inline text-xs text-gray-400 font-normal">
              Astronomy Picture of the Day
            </span>
          </div>
          <DatePicker onSelect={handleDateSelect} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {heroError ? (
          <ErrorState message={heroError} />
        ) : (
          <Hero
            entry={today}
            loading={heroLoading}
            onOpen={setSelected}
          />
        )}

        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Images
            </h2>
            <button
              onClick={handleReset}
              className="text-sm text-[#5e6ad2] hover:text-[#4b57c4] transition-colors"
            >
              Last 30 days
            </button>
          </div>

          {gridError ? (
            <ErrorState message={gridError} />
          ) : (
            <ImageGrid
              entries={gallery}
              loading={gridLoading}
              onSelect={setSelected}
            />
          )}
        </section>
      </main>

      <footer className="border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-gray-400">
          Data from{" "}
          <a
            href="https://apod.nasa.gov"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5e6ad2] hover:underline"
          >
            NASA APOD
          </a>{" "}
          · Built with Next.js 16 + shadcn/ui
        </div>
      </footer>

      <Lightbox entry={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
      <p className="text-sm font-medium text-red-600">
        Failed to load: {message}
      </p>
    </div>
  );
}
