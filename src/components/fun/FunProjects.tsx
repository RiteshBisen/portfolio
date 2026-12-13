"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/ProjectArtwork";

const PAPER_VARIANTS = [
  {
    rotate: -1.5,
    tapeRotate: -4.5,
    tapeColor: "bg-[#F5B731]/85",
    bgPos: "0% 0%",
    clipPath:
      "polygon(1.2% 2.4%, 14% 0.6%, 29% 2.1%, 45% 0.5%, 63% 2.3%, 81% 0.7%, 98.5% 1.8%, 99.6% 20%, 97.8% 42%, 99.7% 66%, 98.2% 88%, 99.1% 98.6%, 84% 99.4%, 66% 97.9%, 46% 99.6%, 24% 98.1%, 1.4% 99.3%, 0.3% 76%, 2.1% 52%, 0.4% 28%)",
  },
  {
    rotate: 1.2,
    tapeRotate: 3.5,
    tapeColor: "bg-[#E84A27]/80",
    bgPos: "50% 40%",
    clipPath:
      "polygon(0.7% 1.4%, 20% 2.5%, 38% 0.5%, 58% 2.2%, 77% 0.6%, 99% 2%, 98.1% 26%, 99.7% 50%, 98.2% 76%, 99.4% 98.8%, 76% 97.8%, 54% 99.5%, 31% 98%, 1% 99.2%, 1.9% 70%, 0.3% 44%, 1.6% 18%)",
  },
  {
    rotate: -1.0,
    tapeRotate: -3,
    tapeColor: "bg-[#DCEEE2]/90",
    bgPos: "100% 80%",
    clipPath:
      "polygon(1.6% 1.1%, 23% 2.3%, 44% 0.6%, 67% 2.4%, 87% 0.8%, 99.2% 1.9%, 98% 31%, 99.6% 58%, 98.3% 85%, 99.1% 99%, 79% 98%, 55% 99.5%, 29% 97.9%, 1.1% 99.3%, 0.4% 66%, 1.8% 36%)",
  },
];

export function FunProjects() {
  return (
    <section
      id="fun-work"
      className="relative overflow-hidden py-14 md:py-20 px-5 sm:px-8 lg:px-12 border-t border-[#141824] bg-[#141824] text-[#F8F4EC]"
    >
      {/* Studio Cutting-Mat Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(248,244,236,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,244,236,0.22) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <svg
          viewBox="0 0 260 260"
          fill="none"
          className="hidden lg:block absolute top-10 right-8 w-56 opacity-60"
        >
          <path
            d="M40 220 C40 120, 120 40, 220 40"
            stroke="#F5B731"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <rect
            x="175"
            y="24"
            width="28"
            height="28"
            transform="rotate(14 175 24)"
            fill="#E84A27"
            fillOpacity="0.35"
            stroke="#F5B731"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#F5B731]">
              THINGS I&apos;VE BUILT
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-fun-display)] text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F8F4EC]">
              Selected{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F5B731]">
                Builds.
              </span>
            </h2>
          </div>

          <Link
            href="/simple#work"
            className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#F8F4EC]/75 hover:text-[#F5B731] transition-colors"
          >
            View full specs in Simple Portfolio →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PROJECTS.slice(0, 3).map((project, idx) => {
            const paper = PAPER_VARIANTS[idx % PAPER_VARIANTS.length];
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 28, rotate: paper.rotate }}
                whileInView={{ opacity: 1, y: 0, rotate: paper.rotate }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
                className="group relative flex flex-col drop-shadow-[0_16px_26px_rgba(0,0,0,0.52)] hover:drop-shadow-[0_24px_34px_rgba(245,183,49,0.24)] transition-[filter] duration-300"
              >
                {/* Masking Tape Holding the Crumpled Sheet */}
                <span
                  aria-hidden="true"
                  style={{ transform: `rotate(${paper.tapeRotate}deg)` }}
                  className={`pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 h-6 w-20 ${paper.tapeColor} backdrop-blur-xs shadow-xs border border-black/15`}
                />

                {/* Crumpled Paper Sheet */}
                <article
                  style={{ clipPath: paper.clipPath }}
                  className="relative flex-1 bg-[#F7F1E6] text-[#141824] flex flex-col justify-between overflow-hidden"
                >
                  {/* Real Crumpled Paper Texture Behind Content */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 opacity-45"
                    style={{
                      backgroundImage: "url('/images/crumpled-paper.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: paper.bgPos,
                    }}
                  />
                  {/* Soft Ivory Wash to Preserve Crisp Text Readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 bg-[#FAF5EC]/60"
                  />

                  <div className="relative z-10 h-44 border-b border-[#141824]/15 overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                      <ProjectArtwork theme={project.previewTheme} compact />
                    </div>
                  </div>

                  <div className="relative z-10 p-5 pt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] text-[#3B404F]">
                        <span className="text-[#C93818] font-semibold">
                          {project.index}
                        </span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-[#141824] group-hover:text-[#C93818] group-hover:translate-x-1 transition-all duration-300">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#2C3140]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-dashed border-[#141824]/25 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#141824]/20 bg-[#FFFDF8]/90 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#141824]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
