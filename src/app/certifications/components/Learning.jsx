import { Lightbulb } from "lucide-react";

function Learning() {
  const additionalTopics = [];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#0d1020] via-[#0f1429] to-[#0c0f1c] border border-purple-900/30 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-950/70 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
            <Lightbulb size={20} />
          </div>

          <div>
            <h3 className="text-base font-bold text-white">
              Additional Learning
            </h3>

            <p className="text-xs text-slate-400">
              Currently pursuing and exploring more opportunities to grow my
              skills.
            </p>
          </div>
        </div>

        {additionalTopics.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {additionalTopics.map((topic, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#141a2e] text-slate-300 border border-white/5 hover:border-purple-500/40 transition-colors">
                {topic}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="text-right hidden sm:block self-end md:self-center">
        <span className="font-serif italic text-sm text-purple-300/80">
          Still Learning... ♡
        </span>
      </div>
    </div>
  );
}

export default Learning;
