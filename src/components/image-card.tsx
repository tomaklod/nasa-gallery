"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ApodEntry } from "@/lib/types";

interface ImageCardProps {
  entry: ApodEntry;
  onClick: (entry: ApodEntry) => void;
}

function thumbnailUrl(entry: ApodEntry): string {
  if (entry.media_type === "video") {
    if (entry.thumbnail_url) return entry.thumbnail_url;
    const ytMatch = entry.url.match(
      /(?:youtube\.com\/embed\/|youtu\.be\/)([^?&]+)/
    );
    if (ytMatch) return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
    return "https://apod.nasa.gov/apod/image/2501/placeholder.jpg";
  }
  return entry.url;
}

export function ImageCard({ entry, onClick }: ImageCardProps) {
  const thumb = thumbnailUrl(entry);

  return (
    <Card
      className="group overflow-hidden border border-gray-200 bg-white shadow-sm cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#5e6ad2] focus-visible:outline-none"
      onClick={() => onClick(entry)}
      onKeyDown={(e) => e.key === "Enter" && onClick(entry)}
      tabIndex={0}
      role="button"
      aria-label={`View ${entry.title}`}
    >
      <CardContent className="p-0">
        <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
          <Image
            src={thumb}
            alt={entry.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
          {entry.media_type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/50 rounded-full p-3">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </div>
        <div className="p-3 space-y-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className="text-[10px] bg-[#5e6ad2]/10 text-[#5e6ad2] border-0 shrink-0"
            >
              {entry.date}
            </Badge>
          </div>
          <p className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
            {entry.title}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
