"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Hero from "./components/Hero";
import SkillsGridCards from "./components/SkillsGridCards";
import Learning from "./components/Learning";
import CallToAction from "./components/CallToAction";

export default function SkillsSection() {
  // Skill category cards

  return (
    <section className="min-h-screen bg-[#06080e] text-slate-200 selection:bg-purple-600/30 selection:text-purple-300 font-sans antialiased py-10">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-center gap-2 text-xs text-slate-400 lg:hidden">
          <Link
            href="/about"
            className="hover:text-slate-200 transition-colors">
            Back
          </Link>
          <ChevronRight size={13} className="text-slate-600" />
          <span className="text-purple-400 font-medium">Skills</span>
        </div>
        {/* ----------------- HEADER HERO / TITLE SECTION ----------------- */}
        <Hero />

        {/* ----------------- 6 SKILLS GRID CARDS ----------------- */}
        <SkillsGridCards />

        {/* ----------------- BOTTOM METRICS & CURRENTLY LEARNING ----------------- */}
        <Learning />

        {/* ----------------- CALL TO ACTION BANNER ----------------- */}
        <CallToAction />
      </div>
    </section>
  );
}
