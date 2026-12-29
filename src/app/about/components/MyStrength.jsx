import {
  ShieldCheck,
  Maximize2,
  Brain,
  Clock,
  Shuffle,
  MessageSquare,
} from "lucide-react";
function MyStrength() {
  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
          <ShieldCheck size={20} />
        </div>
        <h3 className="text-lg font-bold text-white">My Strengths</h3>
      </div>

      <div className="space-y-4">
        {[
          {
            icon: Maximize2,
            title: "Analytical Thinking",
            desc: "I analyze problems deeply and find efficient solutions.",
          },
          {
            icon: Brain,
            title: "Attention to Detail",
            desc: "I focus on the small things that make a big difference.",
          },
          {
            icon: Clock,
            title: "Time Management",
            desc: "I plan my tasks and stay consistent to meet goals.",
          },
          {
            icon: Shuffle,
            title: "Adaptability",
            desc: "I adapt to new environments, technologies and challenges.",
          },
          {
            icon: MessageSquare,
            title: "Communication",
            desc: "I express ideas clearly and love to collaborate.",
          },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex gap-4 items-start p-3 rounded-xl hover:bg-white/2 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-purple-950/40 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                <Icon size={16} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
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

export default MyStrength;
