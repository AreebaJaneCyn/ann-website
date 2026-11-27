"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project, Screen } from "@/content/portfolio";
import { IconTile } from "@/lib/icons";
import { ArrowMark } from "./ui/ArrowMark";

/* ---------- Phone frame ---------- */

/** Device frame. Screens taller than a phone viewport scroll inside the frame. */
export function PhoneFrame({ screen, className = "", priority }: { screen: Screen; className?: string; priority?: boolean }) {
  const tall = screen.height / screen.width > 2.4;
  return (
    <div className={`shrink-0 rounded-[2.2rem] border border-white/15 bg-[#0b0f0e] p-[7px] shadow-[0_30px_60px_-24px_rgb(0_0_0/0.65)] ${className}`}>
      <div
        className={`relative aspect-[9/19.5] overflow-hidden rounded-[1.75rem] bg-forest-950 ${tall ? "overflow-y-auto overscroll-contain [scrollbar-width:thin]" : ""}`}
        tabIndex={tall ? 0 : undefined}
        aria-label={tall ? `${screen.alt} (scrollable)` : undefined}
        role={tall ? "region" : undefined}
      >
        {tall ? (
          <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="260px" className="h-auto w-full" draggable={false} />
        ) : (
          <Image src={screen.src} alt={screen.alt} fill sizes="(min-width:1024px) 260px, 60vw" priority={priority} className="object-cover object-top" draggable={false} />
        )}
      </div>
    </div>
  );
}

/* ---------- Shared: drag-to-scroll ---------- */

function useDragScroll(ref: React.RefObject<HTMLDivElement | null>) {
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return; // touch uses native scrolling
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
    ref.current.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !ref.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.left - dx;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (ref.current?.hasPointerCapture(e.pointerId)) ref.current.releasePointerCapture(e.pointerId);
    justDragged.current = !!drag.current?.moved;
    drag.current = null;
  };
  // A drag should not also count as a click on the item under the pointer
  const onClickCapture = (e: React.MouseEvent) => {
    if (justDragged.current) {
      e.preventDefault();
      e.stopPropagation();
      justDragged.current = false;
    }
  };
  const onDragStart = (e: React.DragEvent) => e.preventDefault(); // stop native link/image dragging
  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onClickCapture, onDragStart };
}

function ArrowButton({ dir, onClick, dark, label }: { dir: "prev" | "next"; onClick: () => void; dark?: boolean; label: string }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-11 place-items-center rounded-full border transition-colors ${
        dark ? "border-white/20 text-white hover:border-mint-400 hover:bg-mint-400 hover:text-forest-900" : "border-line text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-mint-400"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}

/* ---------- Project rows with snap scrollers ---------- */

function ProjectScreens({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useDragScroll(ref);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const by = (d: number) => ref.current?.scrollBy({ left: d * 260, behavior: "smooth" });
  const scrollable = !(edges.start && edges.end);

  return (
    <div className="min-w-0">
      <div
        ref={ref}
        onScroll={update}
        {...drag}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin] [scrollbar-color:#3ffcaa_transparent]"
        role="region"
        aria-label={`${project.name} screens`}
        tabIndex={0}
      >
        {project.screens.map((sc, i) => (
          <div key={sc.src} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="w-48 shrink-0 snap-start sm:w-56">
            <PhoneFrame screen={sc} />
          </div>
        ))}
      </div>
      {scrollable && (
        <div className="mt-3 flex justify-end gap-2">
          <ArrowButton dir="prev" dark label={`Previous ${project.name} screen`} onClick={() => by(-1)} />
          <ArrowButton dir="next" dark label={`Next ${project.name} screen`} onClick={() => by(1)} />
        </div>
      )}
    </div>
  );
}

export function ProjectList({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              cat === c ? "border-forest-900 bg-forest-900 text-mint-400" : "border-line bg-white text-forest-900 hover:border-forest-900"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-12 space-y-8">
        {shown.map((p, i) => (
          <li
            key={p.slug}
            id={p.slug}
            className="animate-pop scroll-mt-28 overflow-hidden rounded-[var(--radius-xl)] bg-forest-900 text-white shadow-[var(--shadow-lift)]"
            style={{ animationDelay: `${Math.min(i, 4) * 60}ms` }}
          >
            <div className="relative grid grid-cols-1 gap-10 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.5fr] lg:items-center">
              <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative min-w-0">
                <div className="flex items-center gap-3">
                  <IconTile title={iconTitle(p.category)} dark size="sm" />
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-mint-400">{p.category}</span>
                </div>
                <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">{p.name}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted-dark">{p.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Highlights">
                  {p.features.map((f) => (
                    <li key={f} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/85">{f}</li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-white/50">
                  {p.screens.length} screen{p.screens.length > 1 ? "s" : ""} · Mobile app design
                </p>
              </div>
              <div className="relative min-w-0"><ProjectScreens project={p} /></div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Maps portfolio categories onto icons in the shared icon set. */
function iconTitle(category: string) {
  const m: Record<string, string> = {
    Healthcare: "Healthcare",
    Logistics: "Logistics & distribution",
    "Food & Delivery": "Ecommerce",
    "Social & Dating": "Communication workflows",
    "Music & Entertainment": "Mobile apps",
    "Health & Fitness": "Healthcare",
    Travel: "Web applications",
    Marketplace: "Retail",
    Career: "Customer records",
    Utilities: "Inventory tracking",
  };
  return m[category] ?? "Mobile apps";
}
