"use client";

import React from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface ProjectArtworkProps {
  theme: ProjectCaseStudy["previewTheme"];
  compact?: boolean;
}

export function ProjectArtwork({ theme, compact = false }: ProjectArtworkProps) {
  if (theme === "varit") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[var(--surface-elevated)] p-5 sm:p-8 flex flex-col justify-between select-none">
        {/* Subtle grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            VARIT IQ // ENGINE
          </span>
          <span>varitiq.in</span>
        </div>

        {/* Visual pipeline representation */}
        <div className="relative z-10 my-auto py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          <div className="border border-[var(--border)] bg-[var(--bg)] p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              01 / Input
            </div>
            <div className="mt-1.5 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text-primary)]">
              Study Material
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full bg-[var(--border)]" />
              <div className="h-1.5 w-4/5 bg-[var(--border)]" />
              <div className="h-1.5 w-3/5 bg-[var(--accent)]/50" />
            </div>
          </div>

          <div className="border border-[var(--accent)]/60 bg-[var(--accent-soft)] p-3.5 transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--accent-text)]">
              02 / Gemini AI
            </div>
            <div className="mt-1.5 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text-primary)]">
              FastAPI Synthesis
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
                Context grounded
              </span>
            </div>
          </div>

          <div className="border border-[var(--border)] bg-[var(--bg)] p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              03 / Output
            </div>
            <div className="mt-1.5 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--text-primary)]">
              Adaptive Quiz
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 border border-[var(--accent)] bg-[var(--accent)]" />
                <span className="h-1.5 w-3/4 bg-[var(--border)]" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 border border-[var(--border)]" />
                <span className="h-1.5 w-2/3 bg-[var(--border)]" />
              </div>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
            <span>Next.js • FastAPI • Python • Google Gemini</span>
            <span>FEATURED 01</span>
          </div>
        )}
      </div>
    );
  }

  if (theme === "restaurant") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[var(--surface-elevated)] p-5 sm:p-7 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
          <span>POS // KOT // INVENTORY</span>
          <span>CLOUD SAAS</span>
        </div>

        <div className="my-auto py-3 grid grid-cols-12 gap-2.5">
          {/* POS Panel */}
          <div className="col-span-7 border border-[var(--border)] bg-[var(--bg)] p-3">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
                TABLE 04 — POS
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="mt-2.5 space-y-2">
              {[1, 2, 3].map((row) => (
                <div key={row} className="flex items-center justify-between gap-2">
                  <div className="h-2 w-2/3 bg-[var(--border)]" />
                  <div className="h-2 w-8 bg-[var(--surface)]" />
                </div>
              ))}
            </div>
            <div className="mt-3 pt-2 border-t border-[var(--border)] flex justify-between items-center">
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-text)]">
                DISPATCH KOT →
              </span>
              <span className="h-2.5 w-10 bg-[var(--accent)]/30" />
            </div>
          </div>

          {/* KOT + Stock */}
          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="flex-1 border border-[var(--accent)]/50 bg-[var(--accent-soft)] p-2.5">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-text)]">
                KOT #108
              </div>
              <div className="mt-1.5 h-1.5 w-4/5 bg-[var(--text-primary)]/20" />
              <div className="mt-1 h-1.5 w-3/5 bg-[var(--text-primary)]/20" />
            </div>
            <div className="flex-1 border border-[var(--border)] bg-[var(--bg)] p-2.5">
              <div className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
                INVENTORY
              </div>
              <div className="mt-1.5 h-1.5 w-full bg-[var(--border)]" />
              <div className="mt-1 h-1.5 w-2/3 bg-[var(--accent)]/40" />
            </div>
          </div>
        </div>

        {!compact && (
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
            <span>Billing • CRM • 3rd-Party Integrations</span>
            <span>02</span>
          </div>
        )}
      </div>
    );
  }

  if (theme === "secure-docs") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[var(--surface-elevated)] p-5 sm:p-7 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
          <span>VAULT // ACCESS CONTROL</span>
          <span>HACKATHON</span>
        </div>

        <div className="my-auto py-3 flex items-center justify-center">
          <div className="w-full max-w-xs border border-[var(--border)] bg-[var(--bg)] p-4 relative">
            <div className="absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2 border-[var(--accent)]" />
            <div className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-[var(--accent)]" />
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--accent-text)]">
                CASE FILE // SEALED
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
                RBAC
              </span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-full bg-[var(--border)]" />
              <div className="h-2 w-5/6 bg-[var(--border)]" />
              <div className="h-2 w-2/3 bg-[var(--accent)]/35" />
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[var(--border)] pt-2.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>Audit trail verified</span>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
            <span>Legal & Investigation Records</span>
            <span>03</span>
          </div>
        )}
      </div>
    );
  }

  if (theme === "recommendation") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[var(--surface-elevated)] p-5 sm:p-7 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
          <span>TF-IDF // FLASK // ML</span>
          <span>RECOMMENDER</span>
        </div>

        <div className="my-auto py-3 grid grid-cols-12 gap-3 items-center">
          <div className="col-span-5 border border-[var(--border)] bg-[var(--bg)] p-3">
            <div className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-text)]">
              STUDENT PROFILE
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full bg-[var(--border)]" />
              <div className="h-1.5 w-3/4 bg-[var(--accent)]/45" />
            </div>
          </div>

          <div className="col-span-2 text-center font-[family-name:var(--font-mono)] text-xs text-[var(--accent-text)]">
            →
          </div>

          <div className="col-span-5 border border-[var(--accent)]/50 bg-[var(--accent-soft)] p-3">
            <div className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-text)]">
              TOP MATCHES
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full bg-[var(--text-primary)]/25" />
              <div className="h-1.5 w-4/5 bg-[var(--text-primary)]/20" />
            </div>
          </div>
        </div>

        {!compact && (
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
            <span>Python • Flask • TF-IDF • EDA</span>
            <span>04</span>
          </div>
        )}
      </div>
    );
  }

  // vision
  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--surface-elevated)] p-5 sm:p-7 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
        <span>YOLO // OPENCV // TENSORRT</span>
        <span>VISION LAB</span>
      </div>

      <div className="my-auto py-3 relative border border-[var(--border)] bg-[var(--bg)] h-36 sm:h-40 overflow-hidden">
        {/* Crosshair grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(var(--text-secondary) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Bounding Box 1 */}
        <div className="absolute left-6 top-6 h-20 w-28 border border-[var(--accent)] bg-[var(--accent-soft)] transition-transform duration-500 group-hover:translate-x-1">
          <span className="inline-block bg-[var(--accent)] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] text-[#F5F3EF]">
            OBJ_01 // ONNX
          </span>
        </div>
        {/* Bounding Box 2 */}
        <div className="absolute right-6 bottom-5 h-16 w-24 border border-[var(--text-primary)]/50 transition-transform duration-500 group-hover:-translate-x-1">
          <span className="inline-block bg-[var(--text-primary)] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] text-[var(--bg)]">
            DET_02
          </span>
        </div>
      </div>

      {!compact && (
        <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)]">
          <span>Python • YOLO • OpenCV • ONNX • TensorRT</span>
          <span>04</span>
        </div>
      )}
    </div>
  );
}
