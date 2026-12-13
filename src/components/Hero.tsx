"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { SITE_META, CONTACT_INFO } from "@/data/portfolio";

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [istTime, setIstTime] = useState("IST");

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % SITE_META.cyclingWords.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("GMT +5:30");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const headlineLines = ["Building ideas ", "into technology."];

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-10 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl"
    >
      {/* Top Editorial Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4 text-xs font-[family-name:var(--font-mono)] text-[var(--text-secondary)]"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
            {SITE_META.location}
          </span>
          <span aria-hidden="true">•</span>
          <span>{istTime}</span>
        </div>

        <div className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          <span>{SITE_META.availability}</span>
        </div>
      </motion.div>

      {/* Main Asymmetric Hero Grid */}
      <div className="my-auto py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        {/* Left Column: Oversized Typography & Story */}
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 font-[family-name:var(--font-mono)] text-xs sm:text-sm uppercase tracking-[0.14em] text-[var(--accent-text)]"
          >
            {SITE_META.positioning}
          </motion.p>

          {/* Masked Headline Reveal */}
          <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)]">
            {headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.16 + i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Cycling Editorial Phrase */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.48, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center gap-x-2 text-lg sm:text-xl font-[family-name:var(--font-display)] text-[var(--text-secondary)]"
          >
            <span>Curiosity-driven. Focused on</span>
            <span className="relative inline-flex h-8 overflow-hidden align-bottom text-[var(--accent-text)] font-medium">
              <AnimatePresence mode="wait">
                <motion.span
                  key={SITE_META.cyclingWords[wordIndex]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {SITE_META.cyclingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Intro Paragraph with subtle inline highlights */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
          >
            I&apos;m{" "}
            <span className="bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--text-primary)] font-medium">
              Ritesh Bisen
            </span>
            , a final-year B.Tech AI &amp; ML student and Founder of{" "}
            <span className="text-[var(--text-primary)] font-medium">
              Varit IQ
            </span>
            , combining{" "}
            <span className="text-[var(--text-primary)]">
              AI engineering &amp; data analysis
            </span>{" "}
            with{" "}
            <span className="bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--text-primary)] font-medium">
              market research &amp; business development
            </span>
            .
          </motion.p>

          {/* Delayed CTAs & Social Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg)] transition-all duration-300 hover:bg-[var(--accent)] hover:text-[#F5F3EF]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[var(--border)] bg-transparent px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              <span>Get In Touch</span>
            </a>

            <div className="flex items-center gap-4 sm:ml-4 pt-2 sm:pt-0">
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={CONTACT_INFO.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Editorial Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4"
        >
          <div className="relative border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
            {/* Registration Crosshairs */}
            <span
              aria-hidden="true"
              className="absolute -top-2.5 -left-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 -right-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]"
            >
              +
            </span>

            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/ritesh-portrait.jpg"
                alt="Ritesh Bisen — AI & Technology Entrepreneur"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
              <span>Founder — Varit IQ</span>
              <span>21.25° N • 81.63° E</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs font-[family-name:var(--font-mono)] text-[var(--text-secondary)]"
      >
        <span>{SITE_META.supportingStatement}</span>
        <a
          href="#work"
          className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
