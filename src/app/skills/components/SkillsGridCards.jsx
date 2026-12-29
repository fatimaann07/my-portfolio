
import { skillCards } from "../data/SkillsData";

function SkillsGridCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {skillCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-[#0b0f19] border border-white/5 hover:border-purple-500/30 transition-all flex flex-col justify-between shadow-lg shadow-black/40 group">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${card.iconColor}`}>
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                  {card.title}
                </h3>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-5">
                {card.desc}
              </p>

              {/* Pills Container */}
              <div className="flex flex-wrap gap-2 mb-6">
                {card.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#131929] text-slate-300 border border-white/5 hover:border-purple-500/40 hover:text-white transition-all">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="pt-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 h-1.5 bg-[#171e31] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-linear-to-r ${card.barColor}`}
                    style={{ width: card.percentage }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-400">
                  {card.percentage}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SkillsGridCards;
