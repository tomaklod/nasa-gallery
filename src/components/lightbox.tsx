"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import type { ApodEntry } from "@/lib/types";

interface LightboxProps {
  entry: ApodEntry | null;
  onClose: () => void;
}

export function Lightbox({ entry, onClose }: LightboxProps) {
  if (!entry) return null;

  const imageUrl =
    entry.media_type === "video"
      ? (entry.thumbnail_url ?? null)
      : (entry.hdurl ?? entry.url);

  return (
    <Dialog open={!!entry} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl w-full p-0 overflow-hidden bg-white">
        {imageUrl && (
          <div className="relative w-full aspect-video bg-gray-950">
            <Image
              src={imageUrl}
              alt={entry.title}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>
        )}
        {entry.media_type === "video" && !entry.thumbnail_url && (
          <div className="relative w-full aspect-video bg-gray-950 flex items-center justify-center text-white">
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Watch video
            </a>
          </div>
        )}
        <div className="p-6 space-y-3">
          <DialogHeader>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="secondary"
                className="bg-[#5e6ad2]/10 text-[#5e6ad2] border-0"
              >
                {entry.date}
              </Badge>
              {entry.media_type === "video" && (
                <Badge variant="secondary">Video</Badge>
              )}
              {entry.copyright && (
                <Badge variant="outline" className="text-xs">
                  © {entry.copyright.trim()}
                </Badge>
              )}
            </div>
            <DialogTitle className="text-xl mt-2">{entry.title}</DialogTitle>
            <DialogDescription className="text-sm text-gray-600 leading-relaxed">
              {entry.explanation}
            </DialogDescription>
          </DialogHeader>
        </div>
      </DialogContent>
    </Dialog>
  );
}
