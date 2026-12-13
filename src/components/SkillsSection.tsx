"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="06"
        eyebrow="Skills & Capabilities"
        title="Craft, Stack & Strategy."
        subtitle="Hover a discipline to focus"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {SKILLS_CATEGORIES.map((category) => {
          const isDimmed =
            activeCategory !== null && activeCategory !== category.title;
          const isFocused = activeCategory === category.title;

          return (
            <motion.div
              key={category.title}
              onMouseEnter={() => setActiveCategory(category.title)}
              onMouseLeave={() => setActiveCategory(null)}
              animate={{ opacity: isDimmed ? 0.55 : 1 }}
              transition={{ duration: 0.25 }}
              className={`relative border p-6 sm:p-8 transition-colors duration-300 ${
                isFocused
                  ? "border-[var(--accent)] bg-[var(--surface-elevated)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)]"
              }`}
            >
              {/* Corner Crosshair */}
              <span
                aria-hidden="true"
                className={`absolute top-3 right-4 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                  isFocused
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-secondary)]/50"
                }`}
              >
                +
              </span>

              <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--accent-text)]">
                {category.code}
              </span>

              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {category.title}
              </h3>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className={`border px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs transition-colors duration-200 ${
                      isFocused
                        ? "border-[var(--accent)]/60 bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)]"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
