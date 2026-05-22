"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { ApodEntry } from "@/lib/types";

interface HeroProps {
  entry: ApodEntry | null;
  loading?: boolean;
  onOpen: (entry: ApodEntry) => void;
}

export function Hero({ entry, loading, onOpen }: HeroProps) {
  if (loading) {
    return (
      <div className="relative w-full h-[60vh] min-h-[400px] max-h-[700px] bg-gray-100 rounded-2xl overflow-hidden">
        <Skeleton className="absolute inset-0" />
        <div className="absolute bottom-0 left-0 right-0 p-8 space-y-3">
          <Skeleton className="h-5 w-24 rounded" />
          <Skeleton className="h-9 w-2/3 rounded" />
          <Skeleton className="h-4 w-full max-w-xl rounded" />
          <Skeleton className="h-4 w-4/5 max-w-lg rounded" />
        </div>
      </div>
    );
  }

  if (!entry) return null;

  const imageUrl =
    entry.media_type === "video"
      ? (entry.thumbnail_url ?? null)
      : (entry.hdurl ?? entry.url);

  return (
    <div
      className="relative w-full h-[60vh] min-h-[400px] max-h-[700px] rounded-2xl overflow-hidden cursor-pointer group"
      onClick={() => onOpen(entry)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(entry)}
      aria-label={`View full details: ${entry.title}`}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={entry.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="100vw"
          priority
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
          <span className="text-white text-lg">Video content</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <Badge className="bg-[#5e6ad2] text-white border-0 hover:bg-[#5e6ad2]">
            Astronomy Picture of the Day
          </Badge>
          <Badge
            variant="outline"
            className="border-white/40 text-white/80 text-xs"
          >
            {entry.date}
          </Badge>
          {entry.copyright && (
            <Badge
              variant="outline"
              className="border-white/40 text-white/80 text-xs"
            >
              © {entry.copyright.trim()}
            </Badge>
          )}
        </div>
        <h1 className="text-2xl md:text-4xl font-bold leading-tight max-w-3xl mb-2">
          {entry.title}
        </h1>
        <p className="text-white/80 text-sm md:text-base max-w-2xl line-clamp-2 leading-relaxed">
          {entry.explanation}
        </p>
        <p className="mt-4 text-xs text-white/50 group-hover:text-white/70 transition-colors">
          Click to read more →
        </p>
      </div>
    </div>
  );
}
