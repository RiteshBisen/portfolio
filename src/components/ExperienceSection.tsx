"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-container",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item) => {
        gsap.from(item, {
          x: -20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="04"
        eyebrow="Milestones & Foundations"
        title="Milestones & Foundations."
        subtitle="Entrepreneurial & Academic Path"
      />

      <div className="timeline-container relative pl-6 sm:pl-10 max-w-4xl">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-[1px] bg-[var(--border)]"
        />
        {/* Animated scrub line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--accent)] origin-top"
        />

        <div className="space-y-10">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <div
              key={`${item.role}-${idx}`}
              className={`timeline-item relative border p-6 sm:p-8 transition-colors ${
                item.isPlaceholder
                  ? "border-dashed border-[var(--border)] bg-transparent opacity-85"
                  : "border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--accent)]"
              }`}
            >
              {/* Node dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[30px] sm:-left-[46px] top-8 h-3 w-3 rounded-full border-2 ${
                  item.isPlaceholder
                    ? "border-[var(--text-secondary)] bg-[var(--bg)]"
                    : "border-[var(--accent)] bg-[var(--bg)]"
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--accent-text)]">
                  {item.period} — {item.type}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
                  {item.organization}
                </span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {item.role}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              {item.tags && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
