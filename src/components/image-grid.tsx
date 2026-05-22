"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { ImageCard } from "@/components/image-card";
import type { ApodEntry } from "@/lib/types";

interface ImageGridProps {
  entries: ApodEntry[];
  loading?: boolean;
  onSelect: (entry: ApodEntry) => void;
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="w-full aspect-video rounded-lg" />
          <Skeleton className="h-3 w-16 rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
        </div>
      ))}
    </div>
  );
}

export function ImageGrid({ entries, loading, onSelect }: ImageGridProps) {
  if (loading) return <GridSkeleton />;

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-400">
        <svg
          className="w-12 h-12 mb-4 opacity-40"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm font-medium">No images found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {entries.map((entry, i) => (
        <div
          key={`${entry.date}-${i}`}
          className="animate-fade-in"
          style={{ animationDelay: `${Math.min(i * 30, 600)}ms` }}
        >
          <ImageCard entry={entry} onClick={onSelect} />
        </div>
      ))}
    </div>
  );
}
