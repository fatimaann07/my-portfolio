import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
          <GraduationCap size={20} />
        </div>
        <h3 className="text-lg font-bold text-white">Education</h3>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-dashed border-purple-800/40 ml-3 space-y-8 pl-6">
        {/* Item 1 */}
        <div className="relative group">
          <span className="absolute -left-7.75 top-1.5 w-3.5 h-3.5 rounded-full bg-purple-500 ring-4 ring-[#0c1018]" />
          <span className="text-xs font-semibold text-purple-400 block mb-1">
            2023 – 2027
          </span>
          <h4 className="text-base font-bold text-white">
            B.Tech Computer Science (DSAI)
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            Specialization in Data Science &amp; Artificial Intelligence
          </p>
          <p className="text-xs text-purple-400/90 font-medium mt-1">
            Integral University, Lucknow
          </p>
        </div>

        {/* Item 2 */}
        <div className="relative group">
          <span className="absolute -left-7.75 top-1.5 w-3.5 h-3.5 rounded-full bg-purple-500 ring-4 ring-[#0c1018]" />
          <span className="text-xs font-semibold text-purple-400 block mb-1">
            2021 – 2022
          </span>
          <h4 className="text-base font-bold text-white">
            Intermediate (12th)
          </h4>
          <p className="text-xs text-slate-400 mt-1">Science (PCM)</p>
          <p className="text-xs text-purple-400/90 font-medium mt-1">
            CBSE Board
          </p>
        </div>

        {/* Item 3 */}
        <div className="relative group">
          <span className="absolute -left-7.75 top-1.5 w-3.5 h-3.5 rounded-full bg-purple-500 ring-4 ring-[#0c1018]" />
          <span className="text-xs font-semibold text-purple-400 block mb-1">
            2019 – 2020
          </span>
          <h4 className="text-base font-bold text-white">High School (10th)</h4>
          <p className="text-xs text-purple-400/90 font-medium mt-1">
            CBSE Board
          </p>
        </div>
      </div>
    </div>
  );
}

export default Education;
