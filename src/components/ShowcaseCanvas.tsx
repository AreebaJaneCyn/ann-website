"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SHOWCASE, type ShowcaseCard, showcaseColumns } from "@/content/showcase";

/**
 * Native rebuild of the "Anovate - Showcase" Figma prototype.
 * - Same 3-column staggered layout and mint canvas as the Figma frame (sized in design units).
 * - Hover (or keyboard focus) swaps a card from its key screen to the app inside an iPhone
 *   mockup with a 1.25s dissolve, exactly like the prototype's MOUSE_ENTER / MOUSE_LEAVE swap.
 * - The columns glide continuously (alternating directions) and cards flip on their own while
 *   nobody is hovering, so the showcase runs by itself; touch users can tap a card to flip it.
 */
const COPIES = 3;
const ids = showcaseColumns.flatMap((c) => c.cards.map((card) => card.id));

function Card({ card, flipped, hidden, onTap }: { card: ShowcaseCard; flipped: boolean; hidden: boolean; onTap: () => void }) {
  const { keyScreen: k, design: d, card: size } = SHOWCASE;
  const u = (n: number) => `calc(${n} * var(--u))`;
  return (
    <figure
      className="sc-card group relative shrink-0 outline-none"
      data-flipped={flipped || undefined}
      style={{ width: u(size.w), height: u(size.h) }}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : `${card.app}. Hover, focus or tap to see the app.`}
      onClick={onTap}
    >
      {/* State 1: key screen */}
      <div
        className="sc-key absolute overflow-hidden bg-white"
        style={{ left: u(k.x), top: u(k.y), width: u(k.w), height: u(k.h), borderRadius: u(k.radius), boxShadow: `0 0 ${u(128)} rgb(128 128 128 / 0.2)` }}
      >
        <Image src={card.key} alt={hidden ? "" : card.keyAlt} fill sizes="(min-width: 1024px) 342px, 28vw" className="object-cover object-top" draggable={false} />
      </div>
      {/* State 2: app screen inside the iPhone 13 Pro mockup */}
      <div className="sc-device absolute inset-0">
        <Image src="/showcase/iphone-frame.webp" alt="" fill sizes="(min-width: 1024px) 381px, 30vw" className="object-fill" draggable={false} />
        <div className="absolute overflow-hidden" style={{ left: u(d.x), top: u(d.y), width: u(d.w), height: u(d.h), borderRadius: u(d.radius) }}>
          <Image src={card.design} alt={hidden ? "" : card.designAlt} fill sizes="(min-width: 1024px) 340px, 28vw" className="object-cover object-top" draggable={false} />
        </div>
      </div>
    </figure>
  );
}

export function ShowcaseCanvas() {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const [hovering, setHovering] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  // Auto-flip cards while no one is hovering, so the showcase "runs" on its own
  useEffect(() => {
    if (hovering || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (stage.current) io.observe(stage.current);
    const t = setInterval(() => {
      if (!visible) return;
      setFlipped((prev) => {
        const next = new Set(prev);
        const id = ids[Math.floor(Math.random() * ids.length)];
        if (next.has(id)) next.delete(id);
        else {
          next.add(id);
          if (next.size > 3) next.delete(next.values().next().value as string);
        }
        return next;
      });
    }, 1600);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [hovering]);

  const toggle = (id: string) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="sc-wrap">
      <div
        ref={stage}
        className="sc-stage"
        style={{ background: SHOWCASE.background }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            setHovering(true);
            setFlipped(new Set()); // hand control to the mouse
          }
        }}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
        role="group"
        aria-label="Anovate app showcase. Hover or focus a phone to see the app inside."
      >
        {showcaseColumns.map((col, ci) => {
          const loop = col.cards.length * SHOWCASE.card.step;
          return (
            <div
              key={ci}
              className="sc-col absolute"
              style={{
                left: `calc((${col.x} + var(--ox)) * var(--u))`,
                top: `calc(${col.y - loop} * var(--u))`,
                width: `calc(${SHOWCASE.card.w} * var(--u))`,
              }}
            >
              <div
                className={`sc-track flex flex-col ${ci % 2 ? "sc-down" : "sc-up"}`}
                style={{
                  gap: `calc(${SHOWCASE.card.step - SHOWCASE.card.h} * var(--u))`,
                  ["--loop" as string]: `calc(${loop} * var(--u))`,
                  ["--dur" as string]: `${col.cards.length * 9}s`,
                }}
              >
                {Array.from({ length: COPIES }, (_, copy) =>
                  col.cards.map((card) => (
                    <Card key={`${copy}-${card.id}`} card={card} hidden={copy !== 1} flipped={flipped.has(card.id)} onTap={() => toggle(card.id)} />
                  )),
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
