"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { VehicleVideo } from "@/public/type";

const linkClassName =
  "inline-flex items-center justify-center gap-2 font-serif text-sm text-muted transition-colors hover:text-rosso";

export default function VehicleVideoButton({
  videos,
  name,
  className,
}: {
  videos: VehicleVideo[];
  name: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (videos.length === 0) return null;

  // A single video just opens straight in a new tab — no need to make the
  // user pick from a list of one.
  if (videos.length === 1) {
    return (
      <a
        href={videos[0].urls.watch || videos[0].urls.original}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(linkClassName, className)}
      >
        <Play className="size-4" />
        Watch Video
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(linkClassName, className)}
      >
        <Play className="size-4" />
        Watch Video
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-2xl p-6">
          <DialogHeader className="mb-4">
            <DialogTitle className="font-display text-lg uppercase tracking-widest text-bianco">
              {name} — Videos
            </DialogTitle>
          </DialogHeader>

          <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
            <iframe
              key={activeIndex}
              src={videos[activeIndex].urls.embed}
              title={`${name} — video ${activeIndex + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {videos.map((video, i) => (
              <button
                key={video.urls.embed || i}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={cn(
                  "rounded-full border px-4 py-1.5 font-serif text-xs transition-colors",
                  i === activeIndex
                    ? "border-rosso bg-rosso text-bianco"
                    : "border-white/15 text-muted hover:border-rosso hover:text-rosso",
                )}
              >
                Video {i + 1}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
