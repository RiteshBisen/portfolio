import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { FounderExperienceSection } from "@/components/FounderExperienceSection";
import { SelectedWork } from "@/components/SelectedWork";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Simple Portfolio",
  description:
    "Detailed professional portfolio of Ritesh Bisen — AI & Technology Entrepreneur, Founder & CTO at Varit IQ, projects, experience, and case studies.",
  openGraph: {
    title: "Ritesh Bisen — Simple Portfolio | AI & Technology Entrepreneur",
    description:
      "Detailed professional portfolio of Ritesh Bisen — projects, experience, achievements, skills, and case studies.",
  },
};

export default function SimplePortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <FounderExperienceSection />
        <SelectedWork />
        <ExperienceSection />
        <AchievementsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
