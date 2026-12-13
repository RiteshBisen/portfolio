"use client";

import React from "react";
import { MARQUEE_ITEMS_PRIMARY, MARQUEE_ITEMS_SECONDARY } from "@/data/portfolio";

function MarqueeTrack({
  items,
  direction,
  accent = false,
}: {
  items: string[];
  direction: "left" | "right";
  accent?: boolean;
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={
        direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
      }
    >
      {repeated.map((text, idx) => (
        <span
          key={`${text}-${idx}`}
          className={`inline-flex items-center gap-6 px-4 font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold tracking-[0.14em] uppercase ${
            accent ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
          }`}
        >
          <span>{text}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rotate-45 bg-[var(--accent)]"
          />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Core themes"
      className="marquee-wrapper overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/55 py-5 select-none"
    >
      <div className="space-y-3">
        <div className="overflow-hidden">
          <MarqueeTrack items={MARQUEE_ITEMS_PRIMARY} direction="left" accent />
        </div>
        <div className="overflow-hidden">
          <MarqueeTrack items={MARQUEE_ITEMS_SECONDARY} direction="right" />
        </div>
      </div>
    </section>
  );
}
