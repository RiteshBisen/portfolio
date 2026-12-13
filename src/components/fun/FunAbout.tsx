"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Cpu,
  FlaskConical,
  Lightbulb,
  Trophy,
} from "lucide-react";
import { SITE_META } from "@/data/portfolio";

const CREATIVE_INTERESTS = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    note: "Building context-grounded AI & computer vision pipelines.",
    icon: Bot,
    rotate: -2.2,
  },
  {
    id: "tech",
    label: "Vibe Coding & Prompting",
    note: "Shipping prototypes fast with sharp prompts & AI flows.",
    icon: Cpu,
    rotate: 1.8,
  },
  {
    id: "hackathons",
    label: "Hackathons",
    note: "SunHacks & Technova finalist — rapid 0-to-1 building.",
    icon: Trophy,
    rotate: -1.5,
  },
  {
    id: "entrepreneurship",
    label: "Entrepreneurship",
    note: "Founder & CTO at Varit IQ — obsessed with real user value.",
    icon: Lightbulb,
    rotate: 2.5,
  },
  {
    id: "experimentation",
    label: "Creative Experimentation",
    note: "Hackathons, late-night prototypes & playful web craft.",
    icon: FlaskConical,
    rotate: 1.5,
  },
];

export function FunAbout() {
  const [selectedId, setSelectedId] = useState<string>("ai");
  const activeItem =
    CREATIVE_INTERESTS.find((item) => item.id === selectedId) ??
    CREATIVE_INTERESTS[0];

  return (
    <section
      id="fun-about"
      className="relative overflow-hidden py-12 md:py-16 px-5 sm:px-8 lg:px-12 border-t border-[#141824]/15 bg-[#F8F4EC] text-[#141824]"
    >
      {/* Subtle About Background Motifs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute right-0 top-0 h-full w-1/3 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(var(--accent) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
            maskImage: "linear-gradient(to left, black 10%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, black 10%, transparent 100%)",
          }}
        />
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className="hidden md:block absolute -left-12 bottom-6 w-52 opacity-40"
        >
          <circle
            cx="120"
            cy="120"
            r="92"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="4 7"
          />
          <circle cx="120" cy="120" r="56" stroke="var(--border)" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Short Personality Intro */}
        <div className="lg:col-span-5">
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--accent-text)]">
            ABOUT ME // SHORT VERSION
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-fun-display)] text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02] text-[var(--text-primary)]">
            Curious by{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[var(--accent-text)]">
              default.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {SITE_META.aboutIntro}
          </p>

          <p className="mt-4 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
            Based in {SITE_META.location} • Varit IQ • B.Tech AI &amp; ML
          </p>
        </div>

        {/* Right: Creative Interactive Interest Deck */}
        <div className="lg:col-span-7">
          <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-4">
            Tap an interest to inspect
          </div>

          <div className="flex flex-wrap gap-3.5">
            {CREATIVE_INTERESTS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  whileHover={{ y: -4, rotate: 0, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  style={{ rotate: isSelected ? 0 : item.rotate }}
                  className={`inline-flex items-center gap-2.5 border px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[#F5F3EF] shadow-md"
                      : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-[family-name:var(--font-fun-display)] font-bold">
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-6 border border-[var(--border)] bg-[var(--surface-elevated)] p-6 min-h-[108px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent-text)]">
                  {activeItem.label}
                </span>
                <p className="mt-1.5 font-[family-name:var(--font-handwriting)] text-2xl text-[var(--text-primary)]">
                  &ldquo;{activeItem.note}&rdquo;
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
