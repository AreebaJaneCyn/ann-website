"use client";

import { ExternalLink, Maximize2, MousePointerClick, Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Prototype } from "@/content/portfolio";
import { track } from "@/lib/analytics";
import { ArrowMark } from "./ui/ArrowMark";

/**
 * Interactive Figma prototype behind a click-to-load facade, so Figma's player
 * (several MB) only loads when a visitor asks for it.
 */
export function PrototypeEmbed({ proto }: { proto: Prototype }) {
  const [live, setLive] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  const fullscreen = () => frame.current?.requestFullscreen?.().catch(() => window.open(proto.figmaUrl, "_blank", "noopener"));

  return (
    <div>
      <div
        ref={frame}
        className="relative h-[34rem] overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-forest-950 shadow-[var(--shadow-glow)] sm:h-[40rem] lg:h-[46rem]"
      >
        {live ? (
          <iframe
            src={proto.embedUrl}
            title={`${proto.name} interactive Figma prototype`}
            className="absolute inset-0 size-full"
            allow="fullscreen; clipboard-write"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setLive(true);
              track("cta_click", { cta: `prototype-${proto.slug}` });
            }}
            className="group absolute inset-0 grid place-items-center text-white"
            aria-label={`Play the ${proto.name} interactive prototype`}
          >
            <div aria-hidden className="bg-grid-dark absolute inset-0" />
            <div aria-hidden className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint-400/10 blur-3xl" />
            <ArrowMark aria-hidden className="animate-arrow-float absolute right-10 top-10 size-24 opacity-20" />
            <span className="relative flex flex-col items-center px-6 text-center">
              <span className="animate-pulse-ring grid size-20 place-items-center rounded-full bg-mint-400 text-forest-900 transition-transform duration-500 group-hover:scale-110">
                <Play className="ml-1 size-8" fill="currentColor" />
              </span>
              <span className="mt-6 font-display text-2xl font-semibold sm:text-3xl">Play the {proto.name} Prototype</span>
              <span className="mt-2 max-w-sm text-sm text-muted-dark">Loads Figma&apos;s interactive player. Click or tap inside it to move between screens.</span>
            </span>
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-sm text-muted-dark">
          <MousePointerClick className="size-4 text-mint-400" /> Tip: press <kbd className="rounded border border-white/20 px-1.5 text-xs">R</kbd> inside the prototype to restart it.
        </p>
        <div className="flex gap-3">
          {live && (
            <button type="button" onClick={fullscreen} className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-mint-400">
              <Maximize2 className="size-4" /> Full screen
            </button>
          )}
          <a href={proto.figmaUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-mint-400">
            <ExternalLink className="size-4" /> Open in Figma
          </a>
        </div>
      </div>
    </div>
  );
}
