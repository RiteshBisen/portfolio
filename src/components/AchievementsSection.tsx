"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".achievement-card", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="05"
        eyebrow="Achievements"
        title="Recognition & Leadership."
        subtitle="Verified Highlights"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {ACHIEVEMENTS.map((item, idx) => {
          const spanClass =
            idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
          return (
            <div
              key={item.index}
              className={`achievement-card ${spanClass} border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[var(--accent)]`}
            >
              <div>
                <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs">
                  <span className="text-[var(--accent-text)]">{item.index}</span>
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>

              {item.statusNote && (
                <p className="mt-5 border-t border-[var(--border)] pt-3 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)]">
                  Note: {item.statusNote}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
