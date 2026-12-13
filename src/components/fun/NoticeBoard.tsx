"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Pin, RefreshCw, Sparkles, X } from "lucide-react";
import type { NoteColor, NoticeNote } from "@/lib/notes-db";

const MAX_CHARS = 220;

const NOTE_PALETTE: Record<
  NoteColor,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    pin: string;
    rotate: number;
  }
> = {
  yellow: {
    label: "Sunny Yellow",
    bg: "#FEF08A",
    border: "#EAB308",
    text: "#3F2E05",
    pin: "#DC2626",
    rotate: -3.5,
  },
  pink: {
    label: "Blush Pink",
    bg: "#FBCFE8",
    border: "#EC4899",
    text: "#4A0E2E",
    pin: "#2563EB",
    rotate: 2.8,
  },
  blue: {
    label: "Sky Blue",
    bg: "#BFDBFE",
    border: "#3B82F6",
    text: "#172554",
    pin: "#D97706",
    rotate: -2.2,
  },
  green: {
    label: "Mint Green",
    bg: "#BBF7D0",
    border: "#22C55E",
    text: "#063519",
    pin: "#7C3AED",
    rotate: 3.4,
  },
};

const COLOR_ORDER: NoteColor[] = ["yellow", "pink", "blue", "green"];

function formatRelativeTime(iso: string): string {
  try {
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diffMs / 60_000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function NoticeBoard() {
  const [notes, setNotes] = useState<NoticeNote[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Composer popup state
  const [selectedColor, setSelectedColor] = useState<NoteColor | null>(null);
  const [message, setMessage] = useState("");
  const [author, setAuthor] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [justPinnedId, setJustPinnedId] = useState<number | null>(null);
  const [pinnedBanner, setPinnedBanner] = useState(false);

  const fetchNotes = useCallback(async (offset = 0, append = false) => {
    try {
      const res = await fetch(`/api/notes?limit=12&offset=${offset}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Failed to load notes");
      }
      const data = await res.json();
      if (!append) setError(null);
      setTotal(data.total ?? 0);
      setHasMore(Boolean(data.hasMore));
      if (append) {
        setNotes((prev) => {
          const existingIds = new Set(prev.map((n) => n.id));
          const incoming = (data.notes as NoticeNote[]).filter(
            (n) => !existingIds.has(n.id)
          );
          return [...prev, ...incoming];
        });
      } else {
        setNotes(data.notes ?? []);
      }
    } catch {
      if (!append) {
        setError("Could not reach the notice board right now. Please try again.");
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadInitial = async () => {
      if (active) {
        await fetchNotes(0, false);
      }
    };
    void loadInitial();

    // Lightweight periodic polling for near-real-time shared updates
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        void fetchNotes(0, false);
      }
    }, 8000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [fetchNotes]);

  useEffect(() => {
    if (!selectedColor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submitting) {
        setSelectedColor(null);
        setSubmitError(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedColor, submitting]);

  const openComposer = (color: NoteColor) => {
    setSelectedColor(color);
    setSubmitError(null);
  };

  const closeComposer = () => {
    if (submitting) return;
    setSelectedColor(null);
    setSubmitError(null);
  };

  const handlePinNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedColor || submitting) return;

    const trimmed = message.trim();
    if (trimmed.length < 2) {
      setSubmitError("Write at least a couple of characters before pinning.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          author: author.trim(),
          color: selectedColor,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Could not pin your note. Please try again.");
        setSubmitting(false);
        return;
      }

      const created: NoticeNote = data.note;
      setNotes((prev) => [created, ...prev]);
      setTotal((t) => t + 1);
      setJustPinnedId(created.id);
      setMessage("");
      setAuthor("");
      setSelectedColor(null);
      setPinnedBanner(true);
      setTimeout(() => setPinnedBanner(false), 3000);
      setTimeout(() => setJustPinnedId(null), 2000);
    } catch {
      setSubmitError("Network error while pinning your note. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoadMore = () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    fetchNotes(notes.length, true);
  };

  const remaining = MAX_CHARS - message.length;

  return (
    <section
      id="notice-board"
      className="relative overflow-hidden py-14 md:py-20 px-5 sm:px-8 lg:px-12 border-t border-[#141824] bg-[#D94B2B] text-[#F8F4EC]"
    >
      {/* Studio Pinboard Wall Texture & Hand-Drawn Arrow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #141824 0, #141824 1px, transparent 1px, transparent 22px)",
          }}
        />
        <svg
          viewBox="0 0 180 90"
          fill="none"
          className="hidden lg:block absolute top-14 right-16 w-40 opacity-75"
        >
          <path
            d="M12 18C62 12 108 32 146 68"
            stroke="#F5B731"
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <path
            d="M134 70L148 70L146 56"
            stroke="#F5B731"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#F5B731]">
            SHARED VISITOR WALL // LIVE
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-fun-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] text-[#F8F4EC]">
            Leave a{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F5B731]">
              Little Note.
            </span>
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#F8F4EC]/85">
            Pick a sticky note, write a thought, and pin it to the board. Every
            note is saved on the server and visible to everyone who visits.
          </p>
        </div>

        <div className="font-[family-name:var(--font-mono)] text-xs text-[#F8F4EC]/85">
          {total} {total === 1 ? "note" : "notes"} pinned
        </div>
      </div>

      {/* Main Layout: 4 Sticky Note Pad Stack + Corkboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Pick a Coloured Sticky Note */}
        <div className="lg:col-span-4 space-y-4">
          <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[#F8F4EC]/85">
            01 // Pick a sticky note
          </div>

          <div className="grid grid-cols-2 gap-4">
            {COLOR_ORDER.map((colorKey) => {
              const palette = NOTE_PALETTE[colorKey];
              return (
                <motion.button
                  key={colorKey}
                  type="button"
                  onClick={() => openComposer(colorKey)}
                  whileHover={{
                    y: -8,
                    rotate: 0,
                    scale: 1.04,
                    boxShadow: "0 16px 28px -8px rgba(0,0,0,0.22)",
                  }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    backgroundColor: palette.bg,
                    color: palette.text,
                    rotate: palette.rotate,
                  }}
                  className="relative aspect-square p-4 text-left shadow-md border border-black/10 transition-shadow flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {/* Tape / Pin accent */}
                  <span
                    aria-hidden="true"
                    className="mx-auto -mt-6 mb-1 block h-3 w-10 bg-white/55 backdrop-blur-xs border border-black/10 shadow-2xs"
                  />

                  <span className="font-[family-name:var(--font-handwriting)] text-xl sm:text-2xl leading-tight font-semibold">
                    Write a {colorKey} note...
                  </span>

                  <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider opacity-75">
                    Click to write +
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {pinnedBanner && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)] flex items-center gap-2"
              >
                <Sparkles className="h-4 w-4 text-[var(--accent)] shrink-0" />
                <span>Pinned! Everyone visiting can see your note now.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Corkboard Surface */}
        <div className="lg:col-span-8">
          <div className="relative rounded-sm border-[6px] border-[#8B6B4A] bg-[#D8B991] p-5 sm:p-8 shadow-inner min-h-[420px]">
            {/* Subtle cork texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(55, 38, 20, 0.45) 1px, transparent 1px), radial-gradient(rgba(255, 245, 230, 0.35) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
                backgroundPosition: "0 0, 8px 8px",
              }}
            />

            {/* Corner Brass Pins */}
            <span aria-hidden="true" className="absolute top-2.5 left-2.5 h-2.5 w-2.5 rounded-full bg-[#3A2E21]/50 shadow-xs" />
            <span aria-hidden="true" className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full bg-[#3A2E21]/50 shadow-xs" />
            <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5 rounded-full bg-[#3A2E21]/50 shadow-xs" />
            <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 h-2.5 w-2.5 rounded-full bg-[#3A2E21]/50 shadow-xs" />

            {/* Loading State */}
            {loading && (
              <div className="relative z-10 flex flex-col items-center justify-center py-24 text-center">
                <Loader2 className="h-7 w-7 animate-spin text-[#3F2E05]" />
                <p className="mt-3 font-[family-name:var(--font-mono)] text-xs text-[#3F2E05]">
                  Reading pinned notes...
                </p>
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="relative z-10 flex flex-col items-center justify-center py-20 text-center">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#7F1D1D] bg-[#FEE2E2] px-4 py-2 border border-[#FCA5A5]">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLoading(true);
                    fetchNotes(0, false);
                  }}
                  className="mt-4 inline-flex items-center gap-2 bg-[#171717] px-4 py-2 font-[family-name:var(--font-mono)] text-xs text-[#F5F3EF] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && notes.length === 0 && (
              <div className="relative z-10 flex flex-col items-center justify-center py-24 text-center">
                <div className="border-2 border-dashed border-[#5A442E]/40 px-6 py-8 max-w-sm">
                  <Pin className="mx-auto h-6 w-6 text-[#5A442E]" />
                  <p className="mt-3 font-[family-name:var(--font-handwriting)] text-2xl text-[#3A2A1A]">
                    The corkboard is waiting for its first note!
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-[#5A442E]">
                    Click any coloured sticky note on the left to leave a message.
                  </p>
                </div>
              </div>
            )}

            {/* Pinned Notes Grid */}
            {!loading && !error && notes.length > 0 && (
              <div className="relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  <AnimatePresence initial={false}>
                    {notes.map((note) => {
                      const palette = NOTE_PALETTE[note.color] ?? NOTE_PALETTE.yellow;
                      const isJustPinned = justPinnedId === note.id;

                      return (
                        <motion.div
                          key={note.id}
                          layout
                          initial={{
                            opacity: 0,
                            scale: 1.25,
                            y: -28,
                            rotate: note.rotation * 1.5,
                          }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            rotate: note.rotation,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 18,
                          }}
                          whileHover={{
                            scale: 1.03,
                            rotate: 0,
                            zIndex: 20,
                          }}
                          style={{
                            backgroundColor: palette.bg,
                            color: palette.text,
                          }}
                          className={`relative p-4 pt-6 shadow-md border border-black/10 flex flex-col justify-between min-h-[168px] ${
                            isJustPinned ? "ring-2 ring-[var(--accent)]" : ""
                          }`}
                        >
                          {/* Push Pin */}
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: palette.pin }}
                            className="absolute top-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full shadow-sm border border-black/20"
                          />

                          <p className="font-[family-name:var(--font-handwriting)] text-xl leading-snug break-words whitespace-pre-wrap">
                            {note.message}
                          </p>

                          <div className="mt-4 pt-2 border-t border-black/10 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] opacity-75">
                            <span className="truncate max-w-[12ch]">
                              — {note.author}
                            </span>
                            <span>{formatRelativeTime(note.createdAt)}</span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {hasMore && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                      className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#F5F3EF] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      {loadingMore ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Loading...</span>
                        </>
                      ) : (
                        <span>Load older notes</span>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Sticky Note Composer Popup */}
      <AnimatePresence>
        {selectedColor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
            onClick={closeComposer}
          >
            <motion.form
              initial={{ scale: 0.72, y: 40, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, y: 0, rotate: -1, opacity: 1 }}
              exit={{ scale: 0.55, y: -40, rotate: 4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handlePinNote}
              style={{
                backgroundColor: NOTE_PALETTE[selectedColor].bg,
                color: NOTE_PALETTE[selectedColor].text,
              }}
              className="relative w-full max-w-md p-6 sm:p-8 shadow-2xl border border-black/15"
            >
              {/* Top Pin */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: NOTE_PALETTE[selectedColor].pin }}
                className="absolute -top-2 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full shadow-md border border-black/25"
              />

              <div className="flex items-center justify-between mb-4">
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest opacity-70">
                  {NOTE_PALETTE[selectedColor].label} Note
                </span>
                <button
                  type="button"
                  onClick={closeComposer}
                  aria-label="Cancel note"
                  className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <label htmlFor="sticky-note-message" className="sr-only">
                Write your note
              </label>
              <textarea
                id="sticky-note-message"
                name="message"
                autoFocus
                rows={4}
                maxLength={MAX_CHARS}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write something nice, funny, or thoughtful..."
                className="w-full resize-none bg-transparent border-b border-black/15 pb-3 font-[family-name:var(--font-handwriting)] text-2xl leading-snug placeholder:opacity-45 focus:outline-none focus:border-black/45"
              />

              <div className="mt-3 flex items-center justify-between gap-3">
                <input
                  id="sticky-note-author"
                  name="author"
                  type="text"
                  maxLength={24}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name (optional)"
                  aria-label="Your name (optional)"
                  className="w-44 bg-transparent border-b border-black/15 py-1 font-[family-name:var(--font-mono)] text-xs placeholder:opacity-50 focus:outline-none focus:border-black/45"
                />
                <span
                  className={`font-[family-name:var(--font-mono)] text-[11px] ${
                    remaining < 25 ? "font-bold opacity-100" : "opacity-65"
                  }`}
                >
                  {remaining} left
                </span>
              </div>

              {submitError && (
                <p className="mt-3 font-[family-name:var(--font-mono)] text-xs text-[#991B1B]">
                  {submitError}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeComposer}
                  disabled={submitting}
                  className="px-4 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider opacity-75 hover:opacity-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#F5F3EF] transition-transform hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Pinning...</span>
                    </>
                  ) : (
                    <>
                      <Pin className="h-3.5 w-3.5" />
                      <span>Pin to Notice Board</span>
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}
