"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  Pin,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { SITE_META } from "@/data/portfolio";

const PLAYFUL_STAMPS = [
  {
    id: "ai",
    label: "AI & ML",
    note: "Teaching models to solve real-world problems.",
  },
  {
    id: "founder",
    label: "Founder @ Varit IQ",
    note: "Turning study materials into adaptive assessments.",
  },
  {
    id: "builder",
    label: "Product Builder",
    note: "Zero to one, fast iteration, sharp UX.",
  },
  {
    id: "raipur",
    label: "Raipur, India",
    note: "Building globally from 21.25° N, 81.63° E.",
  },
];

export function FunHero() {
  const [activeNote, setActiveNote] = useState<string>(
    "Tap a badge tag to peek behind the scenes."
  );
  const [activeTagId, setActiveTagId] = useState<string>("ai");
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  const handleCardMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="relative min-h-[94vh] flex flex-col justify-between pt-28 pb-12 px-5 sm:px-8 lg:px-12 bg-[#1B3B8B] text-[#F8F4EC] overflow-hidden">
      {/* Bold Risograph & Colour-Blocked Hero Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(248,244,236,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,244,236,0.25) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        <motion.svg
          viewBox="0 0 460 460"
          fill="none"
          animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-[380px] sm:w-[500px] opacity-90"
        >
          <path
            d="M235 32C325 22 412 82 430 172C448 262 392 365 300 402C206 438 92 408 46 318C0 228 38 118 112 64C152 36 194 36 235 32Z"
            fill="#F5B731"
            fillOpacity="0.18"
          />
          <circle
            cx="235"
            cy="220"
            r="155"
            stroke="#F5B731"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            opacity="0.55"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 320 320"
          fill="none"
          animate={{ y: [0, 8, 0], rotate: [0, -2, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute -bottom-20 -left-16 w-[300px] opacity-85"
        >
          <path
            d="M42 184C24 114 78 44 152 38C226 32 288 94 282 172C276 248 202 292 128 278C76 268 54 234 42 184Z"
            fill="#E84A27"
            fillOpacity="0.24"
          />
        </motion.svg>

        <svg
          viewBox="0 0 120 32"
          fill="none"
          className="hidden md:block absolute top-36 left-[45%] w-24 opacity-65"
        >
          <path
            d="M4 18C14 6 24 26 36 14C48 2 58 24 70 12C82 0 94 22 114 10"
            stroke="#F5B731"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex flex-col justify-between">
        {/* Top Playful Identity Strip */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F4EC]/20 pb-4 font-[family-name:var(--font-mono)] text-xs text-[#F8F4EC]/80"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#F8F4EC]">
              <Sparkles className="h-3.5 w-3.5 text-[#F5B731]" />
              <span>{SITE_META.identity}</span>
            </span>
            <span aria-hidden="true">•</span>
            <span>Founder / Product Builder</span>
          </div>

          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#F5B731]" />
            {SITE_META.location}
          </span>
        </motion.div>

        {/* Main Expressive Hero Composition */}
        <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, rotate: -10, scale: 0.85 }}
              animate={{ opacity: 1, rotate: -3, scale: 1 }}
              transition={{ delay: 0.25, type: "spring", stiffness: 220 }}
              className="mb-5 inline-block border border-[#F5B731] bg-[#F5B731] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#141824]"
            >
              PLAYGROUND // EDITION
            </motion.div>

            <h1 className="leading-[0.9] tracking-[-0.04em] text-[#F8F4EC]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block font-[family-name:var(--font-fun-display)] text-5xl sm:text-7xl md:text-[5.25rem] font-extrabold"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.75,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  Hey, I&apos;m
                </motion.span>
              </span>

              <span className="block overflow-hidden -mt-1 sm:-mt-3 pb-2">
                <motion.span
                  className="inline-block font-[family-name:var(--font-serif)] italic font-normal text-7xl sm:text-8xl md:text-[7.5rem] text-[#F5B731]"
                  initial={{ y: "110%", rotate: 4 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  Ritesh.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.45,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-2xl text-xl sm:text-2xl leading-snug text-[#F8F4EC]/85"
            >
              I build things, experiment with technology and occasionally turn{" "}
              <span className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#141824] bg-[#F5B731] px-2 py-0.5">
                random ideas
              </span>{" "}
              into{" "}
              <span className="underline decoration-[#F5B731] decoration-2 underline-offset-4 text-[#F8F4EC] font-medium">
                actual products
              </span>
              .
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.6,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#notice-board"
                className="group inline-flex items-center gap-2.5 bg-[#E84A27] px-6 py-3.5 text-sm font-semibold text-[#F8F4EC] transition-transform duration-300 hover:-translate-y-0.5 shadow-md"
              >
                <Pin className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
                <span>Leave a Little Note</span>
              </a>

              <Link
                href="/simple"
                className="group inline-flex items-center gap-2 border border-[#F8F4EC]/35 bg-[#F8F4EC]/10 px-6 py-3.5 text-sm font-medium text-[#F8F4EC] transition-colors hover:bg-[#F8F4EC] hover:text-[#141824]"
              >
                <span>Simple Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Interactive Hanging Lanyard ID Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.32, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            {/* Lanyard Ribbon & Metal Clip */}
            <div className="flex flex-col items-center select-none" aria-hidden="true">
              <div
                className="h-10 w-7 border-x border-[#141824]/30 shadow-inner"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #E84A27 0, #E84A27 6px, #D13D1C 6px, #D13D1C 12px)",
                }}
              />
              <div className="h-3.5 w-10 rounded-t-md bg-[#C8CCD4] border border-[#141824]/40 shadow-sm flex items-center justify-center">
                <span className="h-1 w-5 rounded-full bg-[#141824]/40" />
              </div>
            </div>

            {/* 3D Tilt & Flip Wrapper */}
            <div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ perspective: "1100px" }}
              className="w-full max-w-[370px]"
            >
              <motion.div
                animate={{
                  rotateX: tilt.x,
                  rotateY: isFlipped ? 180 + tilt.y : tilt.y,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-full min-h-[400px]"
              >
                {/* FRONT OF ID CARD */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 rounded-2xl border-2 border-[#141824] bg-[#F8F4EC] text-[#141824] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.38)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Badge Slot Punch */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-3 h-2.5 w-12 rounded-full bg-[#1B3B8B]/20 border border-[#141824]/25"
                  />

                  {/* Top Stripe */}
                  <div className="flex items-center justify-between border-b border-[#141824]/15 pb-3">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[#1B3B8B]">
                      CREATOR PASS // 2026
                    </span>
                    <span className="rounded-full bg-[#DCEEE2] border border-[#141824]/20 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-bold uppercase text-[#141824]">
                      ACTIVE
                    </span>
                  </div>

                  {/* Identity Block */}
                  <div className="my-4">
                    <h2 className="font-[family-name:var(--font-fun-display)] text-2xl font-extrabold leading-tight text-[#141824]">
                      Ritesh Bisen
                    </h2>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#C93818] font-medium">
                      AI &amp; Tech Entrepreneur
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#53596B]">
                      ID #RB-001 • Raipur, IN
                    </p>
                  </div>

                  {/* Interactive Badge Tags (2x2 Grid) */}
                  <div className="grid grid-cols-2 gap-2">
                    {PLAYFUL_STAMPS.map((stamp) => {
                      const isActive = activeTagId === stamp.id;
                      return (
                        <button
                          key={stamp.id}
                          type="button"
                          onClick={() => {
                            setActiveTagId(stamp.id);
                            setActiveNote(stamp.note);
                          }}
                          className={`rounded-full border px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] transition-all cursor-pointer ${
                            isActive
                              ? "border-[#141824] bg-[#141824] text-[#F8F4EC]"
                              : "border-[#141824]/20 bg-[#FFFDF8] text-[#141824] hover:border-[#E84A27]"
                          }`}
                        >
                          {stamp.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Note Readout */}
                  <div className="mt-3 rounded-lg bg-[#EFE7D8] border border-[#141824]/15 px-3 py-2.5">
                    <p className="font-[family-name:var(--font-handwriting)] text-lg leading-snug text-[#141824]">
                      &ldquo;{activeNote}&rdquo;
                    </p>
                  </div>

                  {/* Bottom Barcode & Flip Button */}
                  <div className="mt-4 pt-3 border-t border-dashed border-[#141824]/20 flex items-center justify-between">
                    {/* Decorative Barcode */}
                    <div className="flex items-end gap-[2px] h-5 opacity-75" aria-hidden="true">
                      {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2].map((w, i) => (
                        <span
                          key={i}
                          style={{ width: `${w}px` }}
                          className="h-full bg-[#141824]"
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsFlipped(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#141824]/25 bg-[#FFFDF8] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[#141824] hover:bg-[#F5B731] transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Flip ID</span>
                    </button>
                  </div>
                </div>

                {/* BACK OF ID CARD */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 rounded-2xl border-2 border-[#141824] bg-[#141824] text-[#F8F4EC] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.42)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Magnetic Stripe */}
                  <div
                    aria-hidden="true"
                    className="-mx-5 mt-2 h-8 bg-[#2A3142] border-y border-[#F8F4EC]/10"
                  />

                  <div className="my-auto space-y-3 py-3">
                    <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#F5B731]">
                      BEHIND THE BADGE
                    </div>

                    <div className="space-y-2 text-xs font-[family-name:var(--font-mono)]">
                      <div className="flex justify-between border-b border-[#F8F4EC]/10 pb-1.5">
                        <span className="text-[#F8F4EC]/60">VENTURE</span>
                        <span>Varit IQ (Founder &amp; CTO)</span>
                      </div>
                      <div className="flex justify-between border-b border-[#F8F4EC]/10 pb-1.5">
                        <span className="text-[#F8F4EC]/60">HACKATHONS</span>
                        <span>SunHacks &amp; Technova</span>
                      </div>
                      <div className="flex justify-between border-b border-[#F8F4EC]/10 pb-1.5">
                        <span className="text-[#F8F4EC]/60">STACK</span>
                        <span>Python • Next.js • GenAI</span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#F8F4EC]/10 p-3">
                      <span className="block font-[family-name:var(--font-mono)] text-[9px] uppercase text-[#F8F4EC]/60">
                        AUTHORIZED SIGNATURE
                      </span>
                      <span className="mt-1 block font-[family-name:var(--font-handwriting)] text-2xl text-[#F5B731]">
                        Ritesh Bisen
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-dashed border-[#F8F4EC]/15 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] text-[#F8F4EC]/60">
                      21.25° N / 81.63° E
                    </span>

                    <button
                      type="button"
                      onClick={() => setIsFlipped(false)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B731] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#141824] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Front</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Invitation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="flex items-center justify-between border-t border-[#F8F4EC]/20 pt-4 font-[family-name:var(--font-mono)] text-xs text-[#F8F4EC]/80"
        >
          <span>FUN PORTFOLIO // PLAYGROUND &amp; STORIES</span>
          <a
            href="#fun-about"
            className="inline-flex items-center gap-2 text-[#F5B731] hover:text-[#F8F4EC] transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
