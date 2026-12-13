"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".sh-reveal", {
        yPercent: 105,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".sh-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mb-12 md:mb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--accent-text)]">
          {index} {"//"} {eyebrow}
        </span>
        {subtitle && (
          <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
            {subtitle}
          </span>
        )}
      </div>
      <div className="sh-line h-[1px] w-full bg-[var(--border)]" />

      <div className="mt-6 overflow-hidden">
        <h2 className="sh-reveal font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.04] text-[var(--text-primary)]">
          {title}
        </h2>
      </div>
    </div>
  );
}
