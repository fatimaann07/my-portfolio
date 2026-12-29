import {
  Code2,
  Sparkles,
  Database,
  Cpu,
  Globe,
  Bot,
  BookOpen,
} from "lucide-react";

function InterestandStrength() {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
          <Sparkles size={18} />
        </div>
        <h3 className="text-lg font-bold text-white">Areas of Interest</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {[
          {
            icon: Database,
            title: "Data Science",
            desc: "Exploring data to extract meaningful insights.",
          },
          {
            icon: Cpu,
            title: "Machine Learning",
            desc: "Building models that learn and make predictions.",
          },
          {
            icon: Globe,
            title: "Web Development",
            desc: "Creating responsive and user-friendly web applications.",
          },
          {
            icon: Code2,
            title: "Problem Solving",
            desc: "Solving problems using logical and efficient approaches.",
          },
          {
            icon: Bot,
            title: "AI & Automation",
            desc: "Exploring AI technologies and automation tools.",
          },
          {
            icon: BookOpen,
            title: "Continuous Learning",
            desc: "Always learning something new everyday.",
          },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#111622]/60 border border-white/5 flex gap-3.5 items-start">
              <div className="w-8 h-8 rounded-lg bg-purple-950/40 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                <Icon size={16} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">{item.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default InterestandStrength;
