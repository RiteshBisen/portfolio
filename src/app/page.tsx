import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Marquee } from "@/components/Marquee";
import { Footer } from "@/components/Footer";
import { FunBackdrop } from "@/components/fun/FunBackdrop";
import { FunHero } from "@/components/fun/FunHero";
import { FunAbout } from "@/components/fun/FunAbout";
import { FunProjects } from "@/components/fun/FunProjects";
import { RiteshsCorner } from "@/components/fun/RiteshsCorner";
import { NoticeBoard } from "@/components/fun/NoticeBoard";
import { FunBeyondTech } from "@/components/fun/FunBeyondTech";
import { FunContactAndSwitch } from "@/components/fun/FunContactAndSwitch";

export const metadata: Metadata = {
  title: "Ritesh Bisen | AI & Technology Entrepreneur — Interactive Portfolio",
  description:
    "Welcome to Ritesh Bisen's creative Fun Portfolio — explore projects, leave a note on the shared notice board, or switch to the Simple Portfolio.",
  openGraph: {
    title: "Ritesh Bisen | Interactive Portfolio",
    description:
      "I build things, experiment with technology and occasionally turn random ideas into actual products.",
  },
};

export default function FunPortfolioHome() {
  return (
    <div className="fun-theme relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text-primary)]">
      <FunBackdrop />
      <Navbar />
      <main className="relative z-10 flex-1">
        <FunHero />
        <div className="bg-[#F5B731] text-[#141824] border-y border-[#141824]/20">
          <Marquee />
        </div>
        <FunAbout />
        <FunProjects />
        <RiteshsCorner />
        <NoticeBoard />
        <FunBeyondTech />
        <FunContactAndSwitch />
      </main>
      <Footer />
    </div>
  );
}
