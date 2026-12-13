"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { ProjectArtwork } from "./ProjectArtwork";

export function SelectedWork() {
  const simpleProjects = PROJECTS.filter((p) => p.slug !== "varit-iq");
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + simpleProjects.length) % simpleProjects.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % simpleProjects.length);
  };

  return (
    <section
      id="work"
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="03"
        eyebrow="Selected Work"
        title="Projects & Case Studies."
        subtitle="Hover, tap, or use controls to cycle the stack"
      />

      {/* Top Stack Index Selector (Desktop hover/click + Mobile tap + Keyboard) */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Select project card"
          className="flex flex-wrap gap-2"
        >
          {simpleProjects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`border px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs transition-colors cursor-pointer ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[#F5F3EF]"
                    : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="mr-1.5 opacity-75">0{idx + 1}</span>
                <span>{project.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)] px-1">
            0{activeIndex + 1} / 0{simpleProjects.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Layered Stacked-Card Deck */}
      <div className="relative pb-14 sm:pb-16">
        <div className="relative min-h-[540px] sm:min-h-[440px]">
          {simpleProjects.map((project, idx) => {
            // Circular offset: 0 = foreground, 1 = layered behind
            const offset =
              (idx - activeIndex + simpleProjects.length) % simpleProjects.length;
            const isForeground = offset === 0;

            return (
              <motion.article
                key={project.slug}
                initial={false}
                animate={{
                  y: offset * 18,
                  scale: 1 - offset * 0.025,
                  opacity: isForeground ? 1 : Math.max(0.45, 0.92 - offset * 0.16),
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 28,
                }}
                style={{
                  zIndex: simpleProjects.length - offset,
                  transformOrigin: "top center",
                }}
                onClick={() => {
                  if (!isForeground) setActiveIndex(idx);
                }}
                className={`absolute inset-x-0 top-0 border transition-colors duration-300 ${
                  isForeground
                    ? "border-[var(--accent)]/60 bg-[var(--surface-elevated)] shadow-lg"
                    : "border-[var(--border)] bg-[var(--surface)] cursor-pointer hover:border-[var(--accent)]/50"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Visual Preview */}
                  <div className="lg:col-span-6 relative h-60 sm:h-72 lg:h-[400px] border-b lg:border-b-0 lg:border-r border-[var(--border)] overflow-hidden">
                    <ProjectArtwork theme={project.previewTheme} />
                  </div>

                  {/* Project Details */}
                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 font-[family-name:var(--font-mono)] text-xs">
                        <span className="text-[var(--accent-text)] uppercase tracking-widest">
                          0{idx + 1}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
                        Role: {project.role}
                      </p>

                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href={`/work/${project.slug}`}
                        tabIndex={isForeground ? 0 : -1}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isForeground ? 0 : -1}
                          className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                        >
                          <span>varitiq.in</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
