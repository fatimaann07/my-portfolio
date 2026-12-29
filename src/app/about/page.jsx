"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import Footer from "./components/Footer";
import CallToAction from "./components/CallToAction";
import MetricCounter from "./components/MetricCounter";
import MyStrength from "./components/MyStrength";
import InterestandStrength from "./components/Interest&Strength";
import Education from "./components/Education";
import MyJourney from "./components/MyJourney";
import Hero from "./components/Hero";

export default function AboutPage() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-200 selection:bg-purple-600/30 selection:text-purple-300 font-sans antialiased">
      <main className=" mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-10 space-y-10">
        {/* ----------------- BREADCRUMB ----------------- */}
        <div className="flex items-center gap-2 text-xs text-slate-400 lg:hidden">
          <Link href="/" className="hover:text-slate-200 transition-colors">
            Home
          </Link>
          <ChevronRight size={13} className="text-slate-600" />
          <span className="text-purple-400 font-medium">About Me</span>
        </div>

        {/* ----------------- HERO / ABOUT ME INTRO ----------------- */}
        <Hero/>

        {/* ----------------- MY JOURNEY & EDUCATION ----------------- */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Journey Card */}
          <MyJourney />

          {/* Education Card */}
          <Education />
        </section>

        {/* ----------------- AREAS OF INTEREST & STRENGTHS ----------------- */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Areas of Interest */}
          <InterestandStrength />

          {/* My Strengths */}
          <MyStrength />
        </section>

        {/* ----------------- METRICS COUNTER BAR ----------------- */}
        <MetricCounter />

        {/* ----------------- CALL TO ACTION BANNER ----------------- */}
        <CallToAction />
      </main>

      {/* ----------------- FOOTER ----------------- */}
      <Footer scrollToTop={scrollToTop} />
    </div>
  );
}
