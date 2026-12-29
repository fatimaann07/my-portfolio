import Link from "next/link";
import {
  Mail,
  ChevronRight,
} from "lucide-react";

export default function ContactHeader() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-400 lg:hidden">
        <Link
          href="/"
          className="hover:text-slate-200 transition-colors"
        >
          Home
        </Link>

        <ChevronRight size={13} className="text-slate-600" />

        <span className="text-purple-400 font-medium">
          Contact
        </span>
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        <div className="lg:col-span-7 space-y-3">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
            Get In Touch
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Let&apos;s Connect <br />

            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-indigo-400">
              &amp; Collaborate
            </span>
          </h1>

          <p className="text-sm text-slate-400 max-w-xl pt-1 leading-relaxed">
            I&apos;m currently seeking opportunities in Software Engineering,
            Frontend Development, and Data Science &amp; AI. Whether you have
            a project idea, internship opportunity, or just want to say hi,
            feel free to reach out!
          </p>
        </div>

        <div className="lg:col-span-5 relative flex flex-col items-center justify-center">

          <div className="absolute w-60 h-60 rounded-full bg-purple-600/25 blur-3xl pointer-events-none" />

          <div className="relative p-6 rounded-2xl bg-[#0e1322]/80 border border-purple-500/30 shadow-2xl shadow-purple-950/50 flex flex-col items-center gap-3">

            <div className="w-44 h-28 border-2 border-dashed border-purple-500/40 rounded-xl flex items-center justify-center bg-purple-950/20">
              <Mail size={44} className="text-purple-400 animate-pulse" />
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Open to Opportunities
            </div>

          </div>

          <p className="mt-4 text-xs font-serif italic text-purple-300 tracking-wide select-none">
            Let&apos;s Build Something Meaningful ♡
          </p>

        </div>
      </div>
    </>
  );
}