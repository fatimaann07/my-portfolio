import { User, Quote } from "lucide-react";

function MyJourney() {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 flex flex-col justify-between">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <User size={18} />
          </div>
          <h3 className="text-lg font-bold text-white">My Journey</h3>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">
          My journey in tech began with curiosity and has grown into a passion
          for building intelligent systems. Over the years, I have learned
          various technologies, worked on projects, and continuously challenged
          myself to improve.
        </p>
        <p className="text-slate-300 text-sm leading-relaxed">
          I aspire to become a Data Scientist and AI Engineer, contributing to
          innovations that make a difference in people&apos;s lives.
        </p>
      </div>

      {/* Quote Box */}
      <div className="mt-8 p-4 sm:p-5 rounded-xl bg-[#121622] border border-white/5 flex gap-4 items-start">
        <Quote className="text-purple-400 shrink-0 mt-1" size={24} />
        <div>
          <p className="text-sm italic text-slate-300">
            &ldquo;The best way to predict the future is to create it.&rdquo;
          </p>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            — Peter Drucker
          </p>
        </div>
      </div>
    </div>
  );
}

export default MyJourney;
