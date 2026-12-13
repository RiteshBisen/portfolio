"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function FounderExperienceSection() {
  const varit = PROJECTS.find((p) => p.slug === "varit-iq") ?? PROJECTS[0];
  const liveUrl = varit.liveUrl || "https://varitiq.in";

  return (
    <section
      id="startup-experience"
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="02"
        eyebrow="Experience"
        title="Founder & Startup Journey."
        subtitle="Building Varit IQ from 0 to 1"
      />

      <div className="border border-[var(--border)] bg-[var(--surface-elevated)] grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Live Interactive Browser Frame for varitiq.in */}
        <div className="lg:col-span-6 relative flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[#141416] text-[#F5F3EF] overflow-hidden">
          {/* Browser Chrome Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#1B1B1F] px-4 py-2.5">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#121215] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#AAA69F] truncate">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate">https:// varitiq.in</span>
            </div>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#F5F3EF] transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <span>Open Live Site</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Live Interactive Website Viewport */}
          <div className="relative flex-1 min-h-[380px] lg:min-h-[440px] bg-[#141416]">
            <iframe
              src={liveUrl}
              title="Varit IQ — Live Interactive Website"
              loading="lazy"
              className="h-full w-full min-h-[380px] lg:min-h-[440px] border-0 bg-[#141416]"
            />

            {/* Bottom Live Deployment Strip */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 py-3 font-[family-name:var(--font-mono)] text-[11px] text-[#E5E2DC]">
              <span>Live Production Deployment • varitiq.in</span>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-1 underline underline-offset-4 hover:text-white"
              >
                <span>Visit Platform</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Founder & CTO Role Details */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-xs">
              <span className="text-[var(--accent-text)] uppercase tracking-widest">
                FOUNDER &amp; CTO
              </span>
              <span className="text-[var(--text-secondary)]">
                Feb 2026 — Present
              </span>
            </div>

            <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">
              Varit IQ: AI-Powered Assessment Platform
            </h3>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Founded and developed an AI-powered assessment platform using
              Next.js, FastAPI, Python, and Google Gemini GenAI—enabling
              automated, personalized assessment generation from study materials
              across multiple question formats and difficulty levels.
            </p>

            <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)] list-disc list-inside">
              <li>
                Led end-to-end application development, API integration, and
                product architecture.
              </li>
              <li>
                Conducted user surveys, interviews, and competitor research to
                guide product strategy and market positioning.
              </li>
              <li>
                Drove business development, digital outreach, and social media
                initiatives to grow platform visibility.
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {varit.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/work/${varit.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
            >
              <span>Read Varit IQ Case Study</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>varitiq.in</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
