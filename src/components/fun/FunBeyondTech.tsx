"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Clapperboard, Mic2, Trophy } from "lucide-react";

const NEWSPAPER_STORIES = [
  {
    id: "sunhacks-2026",
    banner: "HACKATHON DISPATCH",
    title: "SunHacks 2026 Finalist",
    subtitle: "Sandip University, Nashik",
    body: "36 Hours Hackathon, working on innovative ideas and real-world challenges.",
    footer: "COL. 01 • FINALIST",
    icon: Trophy,
  },
  {
    id: "technova-2026",
    banner: "NATIONAL FINALE",
    title: "TECHNOVA 2026 Finalist",
    subtitle: "Thiagarajar School of Management, Madurai",
    body: "Turning ideas into impactful products & transforming products into successful businesses.",
    footer: "COL. 02 • SHORTLISTED",
    icon: Award,
  },
  {
    id: "ssipmt-film",
    banner: "FILM & STORYTELLING",
    title: "Story & Scripting Incharge",
    subtitle: "SSIPMT Film Committee",
    body: "Crafting the vision and bringing stories to life behind the lens for the SSIPMT Film Committee.",
    footer: "COL. 03 • CINEMA",
    icon: Clapperboard,
  },
  {
    id: "moments-of-ministry",
    banner: "CULTURAL LEADERSHIP",
    title: "Coordinator — Moments of Ministry",
    subtitle: "Kavya Kumbh S1 & S2 • Sound of Soul 3.0",
    body: "Coordinated Kavya Kumbh Seasons 1 & 2 and Sound of Soul 3.0, bringing poetry, music, and seamless stage execution to life.",
    footer: "COL. 04 • EVENTS",
    icon: Mic2,
  },
];

export function FunBeyondTech() {
  return (
    <section
      id="fun-beyond"
      className="relative overflow-hidden py-12 md:py-16 px-4 sm:px-6 lg:px-10 border-t border-[#24211E] bg-[#F3F0E8] text-[#24211E]"
    >
      {/* Vintage Newsprint Paper Grain & Subtle Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at center, transparent 58%, rgba(205, 198, 182, 0.45) 100%),
            radial-gradient(rgba(36, 33, 30, 0.08) 0.7px, transparent 0.7px)
          `,
          backgroundSize: "100% 100%, 10px 10px",
        }}
      />

      <div className="relative z-10 w-full">
        {/* Classic Newspaper Masthead with Left/Right Ears */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b-2 border-[#24211E] pb-4">
          <div className="hidden md:block md:col-span-3 border border-[#24211E] bg-[#F8F6F1] p-2.5 text-center">
            <span className="block font-[family-name:var(--font-mono)] text-[9px] font-bold uppercase tracking-widest text-[#24211E]">
              THE RITESH CHRONICLE
            </span>
            <p className="mt-1 text-[10px] leading-tight text-[#4A463F]">
              Chronicling hackathons, cinema &amp; cultural leadership beyond code.
            </p>
          </div>

          <div className="md:col-span-6 text-center">
            <h2 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-none text-[#24211E]">
              Beyond <span className="italic">Technology.</span>
            </h2>
            <div className="mt-2 border-t border-[#24211E] pt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-[#4A463F]">
              CHRONICLING THE PAST, PRESENT &amp; SIDE QUESTS
            </div>
          </div>

          <div className="hidden md:block md:col-span-3 border border-[#24211E] bg-[#F8F6F1] p-2.5 text-center">
            <span className="block font-[family-name:var(--font-mono)] text-[9px] font-bold uppercase tracking-widest text-[#24211E]">
              RAIPUR EDITION
            </span>
            <p className="mt-1 text-[10px] leading-tight text-[#4A463F]">
              SunHacks • Technova • Film Committee • Moments of Ministry
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Vintage Broadsheet Spread */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y-2 border-[#24211E] divide-y sm:divide-y-0 sm:divide-x divide-[#24211E]/35 bg-[#F8F6F1]/75">
          {NEWSPAPER_STORIES.map((story, idx) => {
            const Icon = story.icon;
            return (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                className="group p-4 sm:p-5 flex flex-col justify-between transition-colors duration-200 hover:bg-[#ECE8DE]"
              >
                <div>
                  {/* Solid Dark Newspaper Banner Bar */}
                  <div className="flex items-center justify-between bg-[#24211E] px-2.5 py-1 text-[#F5F3EE]">
                    <span className="font-[family-name:var(--font-mono)] text-[9px] font-bold uppercase tracking-widest">
                      {story.banner}
                    </span>
                    <Icon className="h-3 w-3 text-[#F5F3EE]" />
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-serif)] text-xl sm:text-2xl leading-[1.12] text-[#24211E]">
                    {story.title}
                  </h3>

                  <p className="mt-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wide text-[#4A463F]">
                    {story.subtitle}
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#2F2B26] first-letter:font-[family-name:var(--font-serif)] first-letter:text-2xl first-letter:font-bold first-letter:mr-1 first-letter:float-left first-letter:leading-[0.85] first-letter:text-[#24211E]">
                    {story.body}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-dotted border-[#24211E]/40 flex items-center justify-between font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-[#5A554C]">
                  <span>{story.footer}</span>
                  <span>ARCHIVE</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
