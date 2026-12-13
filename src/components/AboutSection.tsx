"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_DATA } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-stagger", {
        y: 28,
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
      id="about"
      ref={sectionRef}
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="01"
        eyebrow="About Me"
        title="Curiosity-driven. Built to create."
        subtitle="Story & Philosophy"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Key Details Table & Philosophy */}
        <div className="lg:col-span-5 space-y-6 about-stagger">
          <div className="border border-[var(--border)] bg-[var(--surface-elevated)]">
            {ABOUT_DATA.details.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-center justify-between gap-4 px-5 py-3.5 text-sm ${
                  idx !== ABOUT_DATA.details.length - 1
                    ? "border-b border-[var(--border)]"
                    : ""
                }`}
              >
                <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--text-secondary)] shrink-0">
                  {item.label}
                </span>
                <span className="font-medium text-[var(--text-primary)] text-right">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Philosophy Pull Quote */}
          <blockquote className="border-l-2 border-[var(--accent)] bg-[var(--surface-elevated)] p-6">
            <span className="block font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--accent-text)] mb-2.5">
              Personal Philosophy
            </span>
            <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-normal leading-snug tracking-tight text-[var(--text-primary)]">
              &ldquo;{ABOUT_DATA.philosophy}&rdquo;
            </p>
          </blockquote>
        </div>

        {/* Right: Editorial Storytelling */}
        <div className="lg:col-span-7 space-y-5">
          {ABOUT_DATA.bioParagraphs.map((paragraph, i) => (
            <p
              key={i}
              className="about-stagger text-base sm:text-lg leading-[1.75] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
