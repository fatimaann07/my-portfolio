import { Award } from "lucide-react";
function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 space-y-3">
        <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
          My Certifications
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
          Certifications <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-indigo-400">
            &amp; Achievements
          </span>
        </h1>
        <p className="text-sm text-slate-400 max-w-xl pt-1 leading-relaxed">
          I believe in continuous learning and upskilling. Here are the
          certifications and honors I have earned to enhance my technical
          expertise in AI, Data Science, and modern technologies.
        </p>
      </div>

      <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
        <div className="absolute w-60 h-60 rounded-full bg-purple-600/25 blur-3xl pointer-events-none" />

        <div className="relative p-6 rounded-2xl bg-[#0e1322]/80 border border-purple-500/30 shadow-2xl shadow-purple-950/50 flex flex-col items-center gap-3">
          <div className="w-44 h-28 border-2 border-dashed border-purple-500/40 rounded-xl flex items-center justify-center bg-purple-950/20">
            <Award size={48} className="text-purple-400 animate-pulse" />
          </div>
          <div className="space-y-1.5 w-full">
            <div className="h-1.5 w-3/4 bg-purple-500/40 rounded-full mx-auto" />
            <div className="h-1.5 w-1/2 bg-purple-500/20 rounded-full mx-auto" />
          </div>
        </div>

        <p className="mt-4 text-xs font-serif italic text-purple-300 tracking-wide select-none">
          Better Skills, Bigger Dreams ♡
        </p>
      </div>
    </div>
  );
}

export default Hero;
