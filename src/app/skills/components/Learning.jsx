import { summaryItems } from "../data/SkillsData";

import { Code2, Sparkles, Layers, Cloud } from "lucide-react";
function Learning() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Skill Summary & Donut Gauge */}
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0b0f19] border border-white/5 flex flex-col sm:flex-row items-center gap-8 justify-between">
        {/* Circular Gauge */}
        <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="48"
              className="stroke-[#131929]"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="60"
              cy="60"
              r="48"
              stroke="url(#gradient-stroke)"
              strokeWidth="10"
              fill="transparent"
              strokeDasharray="301.59"
              strokeDashoffset="36.19"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="gradient-stroke"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-[11px] text-slate-400 font-medium">
              Overall
            </span>
            <span className="text-[11px] text-slate-400 font-medium -mt-1">
              Skill Level
            </span>
            <span className="text-2xl font-black text-white mt-0.5">88%</span>
          </div>
        </div>

        {/* Summary List */}
        <div className="w-full space-y-2.5">
          <h4 className="text-sm font-bold text-white mb-3">Skill Summary</h4>
          {summaryItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <span className={`w-2 h-2 rounded-full ${item.color}`} />
                <span className="text-slate-300 font-medium">{item.label}</span>
              </div>
              <span className="font-semibold text-slate-400">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Currently Learning Card */}
      <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0b0f19] border border-white/5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Sparkles size={16} className="text-purple-400" />
              <span>Currently Learning</span>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Layers,
                title: "Advanced System Design",
                desc: "Building scalable systems and understanding architecture patterns.",
              },
              {
                icon: Code2,
                title: "DSA in Java",
                desc: "Improving problem-solving skills and consistency.",
              },
              {
                icon: Cloud,
                title: "Cloud & DevOps",
                desc: "Exploring AWS and CI/CD pipelines.",
              },
            ].map((learn, idx) => {
              const Icon = learn.icon;
              return (
                <div key={idx} className="flex items-start gap-3.5 group">
                  <div className="w-9 h-9 rounded-xl bg-[#141b2e] border border-white/5 flex items-center justify-center text-purple-400 shrink-0 mt-0.5 group-hover:border-purple-500/30 transition-all">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                      {learn.title}
                    </h5>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">
                      {learn.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Learning;
