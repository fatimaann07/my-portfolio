import { Code2, Trophy, Calendar,BookOpen, Infinity } from "lucide-react";
function MetricCounter() {
  return (
    <section className="p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
      {[
        { icon: Code2, count: "120+", label: "Problems Solved" },
        { icon: Trophy, count: "1", label: "Projects Completed" },
        { icon: Calendar, count: "7+", label: "Certifications" },
        { icon: BookOpen, count: "3+", label: "Years of Learning" },
        { icon: Infinity, count: "∞", label: "Curiosity" },
      ].map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="flex items-center justify-center gap-3.5 sm:border-r last:border-none border-white/5 pr-2">
            <div className="w-10 h-10 rounded-xl bg-purple-950/40 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <Icon size={20} />
            </div>
            <div className="text-left">
              <span className="text-xl sm:text-2xl font-black text-white block">
                {stat.count}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {stat.label}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default MetricCounter;
