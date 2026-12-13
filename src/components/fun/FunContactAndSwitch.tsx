"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function FunContactAndSwitch() {
  return (
    <section
      id="fun-contact"
      className="relative overflow-hidden py-14 md:py-20 px-5 sm:px-8 lg:px-12 border-t border-[#141824]/15 bg-[#F8F4EC] text-[#141824]"
    >
      {/* Closing Editorial Stamp & Orbital Background Detail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.svg
          viewBox="0 0 320 320"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="hidden md:block absolute -top-10 -right-12 w-72 opacity-30"
        >
          <circle
            cx="160"
            cy="160"
            r="130"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle
            cx="160"
            cy="160"
            r="96"
            stroke="var(--text-secondary)"
            strokeWidth="1"
          />
          <circle cx="160" cy="30" r="5" fill="var(--accent)" />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-14">
      {/* Fun Contact */}
      <div>
        <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--accent-text)]">
          SAY HELLO
        </span>
        <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-fun-display)] text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.03] text-[var(--text-primary)]">
          Got something{" "}
          <span className="font-[family-name:var(--font-serif)] italic font-normal text-[var(--accent-text)]">
            interesting
          </span>{" "}
          in mind?
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={CONTACT_INFO.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 bg-[var(--text-primary)] px-6 py-4 text-sm sm:text-base font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[#F5F3EF]"
          >
            <Mail className="h-4 w-4" />
            <span>{CONTACT_INFO.email}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <LinkedInIcon className="h-4 w-4 text-[var(--accent)]" />
            <span>LinkedIn</span>
          </a>

          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <GitHubIcon className="h-4 w-4 text-[var(--accent)]" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      {/* Prominent Simple Portfolio Switch */}
      <div className="border-2 border-[#141824] bg-[#1B3B8B] text-[#F8F4EC] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[8px_8px_0px_#F5B731]">
        <div>
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#F5B731]">
            DUAL EXPERIENCE
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold tracking-tight text-[#F8F4EC]">
            Prefer the straightforward version?
          </h3>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-[#F8F4EC]/80">
            Switch to the structured, recruiter-friendly portfolio with full
            experience timelines, skills matrix, achievements, and detailed
            case studies.
          </p>
        </div>

        <Link
          href="/simple"
          className="group inline-flex shrink-0 items-center justify-center gap-3 bg-[#F5B731] px-7 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-[#141824] transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span>Simple Portfolio</span>
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex"
          >
            <ArrowRight className="h-5 w-5" />
          </motion.span>
        </Link>
      </div>
      </div>
    </section>
  );
}
