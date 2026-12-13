"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FEATURED_JOURNAL } from "@/data/portfolio";

// Scissor-cut / torn magazine clipping silhouette
const MAGAZINE_CLIP_PATH =
  "polygon(0.6% 1.8%, 4% 0.4%, 8% 1.6%, 12% 0.3%, 17% 1.5%, 22% 0.5%, 27% 1.7%, 32% 0.4%, 38% 1.6%, 44% 0.3%, 50% 1.5%, 56% 0.4%, 62% 1.7%, 68% 0.5%, 74% 1.6%, 80% 0.3%, 86% 1.5%, 92% 0.4%, 96% 1.6%, 99.4% 0.8%, 98.8% 24%, 99.7% 50%, 98.9% 76%, 99.5% 98.5%, 95% 99.6%, 90% 98.3%, 84% 99.5%, 78% 98.4%, 72% 99.6%, 66% 98.2%, 60% 99.5%, 54% 98.3%, 48% 99.6%, 42% 98.4%, 36% 99.5%, 30% 98.3%, 24% 99.6%, 18% 98.4%, 12% 99.5%, 6% 98.3%, 1% 99.2%, 0.4% 74%, 1.2% 48%, 0.3% 22%)";

export function RiteshsCorner() {
  return (
    <section
      id="riteshs-corner"
      className="relative overflow-hidden py-18 md:py-24 px-5 sm:px-8 lg:px-12 border-t border-[#141824]/15 bg-[#EFE7D8] text-[#141824]"
    >
      {/* Subtle Corner Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#141824 0.8px, transparent 0.8px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#C93818]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>PERSONAL SPACE</span>
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-fun-display)] text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#141824]">
            Ritesh&apos;s{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#1B3B8B]">
              Corner.
            </span>
          </h2>
        </div>

        {/* Featured Magazine Clipping */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -1.8 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.8 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8, rotate: 0, scale: 1.015 }}
            className="relative drop-shadow-[0_16px_26px_rgba(20,24,36,0.22)] hover:drop-shadow-[0_22px_34px_rgba(27,59,139,0.24)] transition-[filter] duration-300"
          >
            {/* Washi / Masking Tape Strips */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-8 z-20 h-6 w-20 -rotate-12 bg-[#F5B731]/80 backdrop-blur-xs border border-black/10 shadow-2xs"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 right-8 z-20 h-6 w-20 rotate-12 bg-[#E84A27]/75 backdrop-blur-xs border border-black/10 shadow-2xs"
            />

            <a
              href={FEATURED_JOURNAL.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ clipPath: MAGAZINE_CLIP_PATH }}
              className="group relative block bg-[#F7F2E7] text-[#141824] p-5 sm:p-6 overflow-hidden cursor-pointer"
            >
              {/* Subtle newsprint halftone & fold crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 opacity-35 mix-blend-multiply"
                style={{
                  backgroundImage: `
                    radial-gradient(rgba(20,24,36,0.12) 0.7px, transparent 0.7px),
                    linear-gradient(118deg, transparent 44%, rgba(120,100,75,0.12) 45%, transparent 46%)
                  `,
                  backgroundSize: "10px 10px, 100% 100%",
                }}
              />

              {/* Magazine Masthead Strip */}
              <div className="relative z-10 flex items-center justify-between border-b border-[#141824]/25 pb-2.5 mb-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#53596B]">
                <span className="text-[#C93818] font-bold">
                  {FEATURED_JOURNAL.journalName} {"//"} CLIPPING
                </span>
                <span>BY {FEATURED_JOURNAL.authorName}</span>
              </div>

              {/* Clipped Photo */}
              <div className="relative z-10 aspect-[16/9] w-full overflow-hidden bg-[#EFE7D8] border border-[#141824]/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={FEATURED_JOURNAL.image}
                  alt={`${FEATURED_JOURNAL.authorName} — ${FEATURED_JOURNAL.title}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Editorial Headline */}
              <div className="relative z-10 mt-4 pt-3 border-t border-dashed border-[#141824]/25">
                <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#C93818] font-semibold">
                  {FEATURED_JOURNAL.authorName}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-serif)] text-2xl sm:text-[1.75rem] leading-snug text-[#141824] group-hover:text-[#1B3B8B] transition-colors">
                  {FEATURED_JOURNAL.title}
                </h3>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
