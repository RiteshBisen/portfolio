"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, Compass, Sparkles, Users } from "lucide-react";
import { BEYOND_TECH } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Camera, Sparkles, Users, Compass];

export function BeyondTechSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".beyond-card", {
        clipPath: "inset(12% 0% 12% 0%)",
        opacity: 0,
        y: 28,
        duration: 0.85,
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
      id="beyond"
      ref={sectionRef}
      className="py-20 md:py-28 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <SectionHeader
        index="06"
        eyebrow="Beyond Technology"
        title="Perspective Outside the Screen."
        subtitle="Photography, Craft & Exploration"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {BEYOND_TECH.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={item.index}
              className="beyond-card group border border-[var(--border)] bg-[var(--surface-elevated)] flex flex-col justify-between overflow-hidden transition-colors hover:border-[var(--accent)]"
            >
              {/* Visual Frame Placeholder for Real Photos */}
              <div className="relative aspect-[4/3] border-b border-[var(--border)] bg-[var(--surface)] overflow-hidden p-4 flex flex-col justify-between">
                <div
                  className="pointer-events-none absolute inset-0 opacity-35 transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
                  <span>FRAME {item.index}</span>
                  <Icon className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="relative z-10 my-auto text-center">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                    Photo Placeholder
                  </span>
                </div>
                <div className="relative z-10 font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
                  {item.subtitle}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
