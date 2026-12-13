"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  return (
    <article className="pt-28 pb-20 px-5 sm:px-8 lg:px-12 mx-auto max-w-5xl">
      {/* Back Navigation Pill */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between gap-4"
      >
        <Link
          href="/simple#work"
          className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Work</span>
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--accent)] px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#F5F3EF] transition-opacity hover:opacity-90"
          >
            <span>Visit Live Product</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </motion.div>

      {/* Case Study Header */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10"
      >
        <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--accent-text)]">
          CASE STUDY {project.index} {"//"} {project.category}
        </div>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.03] text-[var(--text-primary)]">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg sm:text-xl leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>
      </motion.header>

      {/* 5-Column Metadata Bar (inspired by editorial reference) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border border-[var(--border)] bg-[var(--surface-elevated)]"
      >
        {project.metadata.map((meta, idx) => (
          <div
            key={meta.label}
            className={`p-4 ${idx !== project.metadata.length - 1
                ? "border-b sm:border-b-0 sm:border-r border-[var(--border)]"
                : ""
              }`}
          >
            <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
              {meta.label}
            </span>
            <span className="mt-1.5 block text-sm font-medium text-[var(--text-primary)]">
              {meta.value}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Visual Showcase */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 border border-[var(--border)] h-72 sm:h-96 overflow-hidden"
      >
        <ProjectArtwork theme={project.previewTheme} />
      </motion.div>

      {project.placeholderNote && (
        <div className="mt-6 border border-dashed border-[var(--accent)]/60 bg-[var(--accent-soft)] p-4 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)]">
          Note: {project.placeholderNote}
        </div>
      )}

      {/* Overview & Problem Statement */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[var(--border)] pt-10">
        <div className="md:col-span-4">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
            01 // Overview &amp; Problem
          </h2>
        </div>
        <div className="md:col-span-8 space-y-5 text-base leading-[1.75] text-[var(--text-secondary)]">
          <p className="text-[var(--text-primary)] font-medium">
            {project.overview}
          </p>
          <p>{project.problemStatement}</p>
        </div>
      </div>

      {/* System Architecture */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[var(--border)] pt-10">
        <div className="md:col-span-4">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
            02 // Architecture
          </h2>
          <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
            {project.architecture.title}
          </p>
        </div>
        <div className="md:col-span-8 space-y-5">
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {project.architecture.description}
          </p>
          <div className="space-y-3">
            {project.architecture.layers.map((layer, idx) => (
              <div
                key={layer.name}
                className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
              >
                <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent-text)]">
                  LAYER 0{idx + 1}
                </div>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {layer.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Journey & Product Decisions */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[var(--border)] pt-10">
        <div className="md:col-span-4">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
            03 // Decisions &amp; Journey
          </h2>
        </div>
        <div className="md:col-span-8 space-y-6">
          {project.journeyAndDecisions.map((item) => (
            <div key={item.title} className="border-l-2 border-[var(--accent)] pl-5">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Challenges & Solutions */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[var(--border)] pt-10">
        <div className="md:col-span-4">
          <h2 className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
            04 // Challenges &amp; Solutions
          </h2>
        </div>
        <div className="md:col-span-8 space-y-4">
          {project.challengesAndSolutions.map((pair, idx) => (
            <div
              key={idx}
              className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 space-y-3"
            >
              <div>
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                  Challenge
                </span>
                <p className="mt-1 text-sm sm:text-base text-[var(--text-primary)]">
                  {pair.challenge}
                </p>
              </div>
              <div className="border-t border-[var(--border)] pt-3">
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--accent-text)]">
                  Solution
                </span>
                <p className="mt-1 text-sm sm:text-base text-[var(--text-secondary)]">
                  {pair.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Project Link */}
      <div className="mt-16 border-t border-[var(--border)] pt-10">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8 transition-colors hover:border-[var(--accent)]"
        >
          <div>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--text-secondary)]">
              Next Case Study ({nextProject.index})
            </span>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
              {nextProject.title}
            </h3>
          </div>
          <ArrowRight className="h-6 w-6 text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[var(--accent)]" />
        </Link>
      </div>
    </article>
  );
}
