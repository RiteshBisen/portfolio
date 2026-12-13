"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { CONTACT_INFO, SITE_META } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {/* Small animated geometric orbital detail */}
          <motion.svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="text-[var(--accent)] shrink-0"
          >
            <circle
              cx="14"
              cy="14"
              r="11"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle cx="14" cy="3" r="2" fill="currentColor" />
            <circle
              cx="14"
              cy="14"
              r="3"
              stroke="var(--text-primary)"
              strokeWidth="1.2"
            />
          </motion.svg>

          <div>
            <Link
              href="/"
              className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.08em] uppercase text-[var(--text-primary)]"
            >
              {SITE_META.wordmark}
            </Link>
            <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)]">
              &copy; {new Date().getFullYear()} Ritesh Bisen. Built with Next.js &amp;
              care.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={CONTACT_INFO.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
