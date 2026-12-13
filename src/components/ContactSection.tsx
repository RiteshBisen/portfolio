"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { CONTACT_INFO } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 36,
        opacity: 0,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-36 px-5 sm:px-8 lg:px-12 mx-auto max-w-7xl border-t border-[var(--border)]"
    >
      <div className="contact-reveal font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--accent-text)]">
        07 {"//"} Get In Touch
      </div>

      <h2 className="contact-reveal mt-6 max-w-4xl font-[family-name:var(--font-display)] text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] leading-[1.02] text-[var(--text-primary)]">
        Have an idea?{" "}
        <span className="text-[var(--accent-text)]">
          Let&apos;s build something meaningful.
        </span>
      </h2>

      <p className="contact-reveal mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
        Whether you&apos;re hiring for high-ownership engineering roles, exploring
        an AI product collaboration, or building a startup from scratch—I&apos;d
        love to connect.
      </p>

      {/* Interactive Email & Actions */}
      <div className="contact-reveal mt-10 flex flex-wrap items-center gap-4">
        <a
          href={CONTACT_INFO.gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 bg-[var(--text-primary)] px-6 py-4 text-sm sm:text-base font-medium text-[var(--bg)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[#F5F3EF]"
        >
          <Mail className="h-4 w-4" />
          <span>{CONTACT_INFO.email}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Email</span>
            </>
          )}
        </button>

        <a
          href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 font-[family-name:var(--font-mono)] text-xs tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
        >
          <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>{CONTACT_INFO.phone}</span>
        </a>
      </div>

      {/* Social & Resume Row */}
      <div className="contact-reveal mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[var(--border)] pt-8">
        <a
          href={CONTACT_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between border border-[var(--border)] bg-[var(--surface-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center gap-3">
            <LinkedInIcon className="h-4 w-4 text-[var(--accent)]" />
            <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
              LinkedIn
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
        </a>

        <a
          href={CONTACT_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between border border-[var(--border)] bg-[var(--surface-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center gap-3">
            <GitHubIcon className="h-4 w-4 text-[var(--accent)]" />
            <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
              GitHub
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
        </a>

        <a
          href={CONTACT_INFO.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between border border-[var(--border)] bg-[var(--surface-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center gap-3">
            <FileText className="h-4 w-4 text-[var(--accent)]" />
            <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
              Resume
            </span>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
            View / PDF ↗
          </span>
        </a>
      </div>
    </section>
  );
}
