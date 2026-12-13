"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { SITE_META, CONTACT_INFO } from "@/data/portfolio";

const FUN_NAV_LINKS = [
  { label: "About", href: "/#fun-about", id: "fun-about" },
  { label: "Projects", href: "/#fun-work", id: "fun-work" },
  { label: "Notice Board", href: "/#notice-board", id: "notice-board" },
  { label: "Contact", href: "/#fun-contact", id: "fun-contact" },
];

const SIMPLE_NAV_LINKS = [
  { label: "About", href: "/simple#about", id: "about" },
  { label: "Experience", href: "/simple#startup-experience", id: "startup-experience" },
  { label: "Projects", href: "/simple#work", id: "work" },
  { label: "Contact", href: "/simple#contact", id: "contact" },
];

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();
  const isSimpleOrWork = pathname.startsWith("/simple") || pathname.startsWith("/work");
  const navLinks = isSimpleOrWork ? SIMPLE_NAV_LINKS : FUN_NAV_LINKS;

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/work")) {
      return;
    }

    const sectionIds = isSimpleOrWork
      ? ["about", "startup-experience", "work", "contact"]
      : ["fun-about", "fun-work", "notice-board", "fun-contact"];

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [pathname, isSimpleOrWork]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--border)] text-[var(--text-primary)]"
            : !isSimpleOrWork
              ? "bg-transparent border-b border-transparent text-[#F8F4EC]"
              : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Wordmark + optional Back to Fun Portfolio */}
          <div className="flex items-center gap-4">
            <Link
              href={isSimpleOrWork ? "/simple" : "/"}
              className={`group relative flex items-center gap-2 font-[family-name:var(--font-display)] text-sm sm:text-base font-bold tracking-[0.08em] uppercase ${
                !isSimpleOrWork && !scrolled
                  ? "text-[#F8F4EC]"
                  : "text-[var(--text-primary)]"
              }`}
            >
              <span>{SITE_META.wordmark}</span>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-150"
                aria-hidden="true"
              />
            </Link>

            {isSimpleOrWork && (
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>Back to Fun Portfolio</span>
              </Link>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {navLinks.map((item) => {
              const effectiveActive = pathname.startsWith("/work")
                ? "work"
                : activeSection;
              const isActive = effectiveActive === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group relative py-1.5 text-sm font-medium tracking-tight transition-colors ${
                    !isSimpleOrWork && !scrolled
                      ? isActive
                        ? "text-[#F5B731]"
                        : "text-[#F8F4EC]/80 hover:text-[#F8F4EC]"
                      : isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>

                  <svg
                    viewBox="0 0 80 10"
                    fill="none"
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-0.5 left-0 h-2 w-full transition-all duration-300 ${
                      isActive
                        ? "opacity-100 scale-x-100"
                        : "opacity-0 scale-x-75 group-hover:opacity-65 group-hover:scale-x-100"
                    }`}
                  >
                    <path
                      d="M2 6.5C20 2.5 55 2.5 78 6"
                      stroke="var(--accent)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {!isSimpleOrWork && (
              <Link
                href="/simple"
                className={`group hidden sm:inline-flex items-center gap-1.5 border px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs transition-colors ${
                  !scrolled
                    ? "border-[#F8F4EC]/35 bg-[#F8F4EC]/10 text-[#F8F4EC] hover:bg-[#F5B731] hover:text-[#141824] hover:border-[#F5B731]"
                    : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                }`}
              >
                <span>Simple Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            )}

            {isSimpleOrWork && (
              <button
                type="button"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  toggleTheme({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  });
                }}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer"
              >
                {mounted ? (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={theme}
                      initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-center"
                    >
                      {theme === "light" ? (
                        <Moon className="h-4 w-4" />
                      ) : (
                        <Sun className="h-4 w-4" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                ) : (
                  <span className="h-4 w-4" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[var(--bg)] px-6 py-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.08em] uppercase">
                {SITE_META.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-5 my-auto"
            >
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + idx * 0.06,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between border-b border-[var(--border)]/60 pb-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
                  >
                    <span>{item.label}</span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}

              {/* Mode Switch Link in Mobile Menu */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.45 }}
                className="pt-2"
              >
                <Link
                  href={isSimpleOrWork ? "/" : "/simple"}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-between border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--text-primary)]"
                >
                  <span>
                    {isSimpleOrWork
                      ? "← Back to Fun Portfolio"
                      : "Switch to Simple Portfolio →"}
                  </span>
                </Link>
              </motion.div>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5 text-xs text-[var(--text-secondary)]">
              <span>{SITE_META.location}</span>
              <div className="flex items-center gap-4">
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
