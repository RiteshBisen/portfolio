"use client";

import React from "react";

/**
 * Subtle studio paper-grain & outer margin rails for Fun Portfolio (/).
 */
export function FunBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div className="hidden 2xl:flex fixed inset-y-0 left-6 flex-col justify-between py-28 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-current opacity-35">
        <span>+ 21.2514° N</span>
        <span className="[writing-mode:vertical-rl] rotate-180 uppercase">
          Ritesh Bisen // Playground
        </span>
        <span>+ 01 / FUN</span>
      </div>

      <div className="hidden 2xl:flex fixed inset-y-0 right-6 flex-col justify-between py-28 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] text-current opacity-35">
        <span>81.6296° E +</span>
        <span className="[writing-mode:vertical-rl] uppercase">
          AI &amp; Product Craft
        </span>
        <span>RAIPUR +</span>
      </div>
    </div>
  );
}
