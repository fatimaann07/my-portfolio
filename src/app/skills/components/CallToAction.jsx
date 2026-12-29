import { Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";

function CallToAction() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#0f1426] via-[#11162e] to-[#0d1020] border border-purple-900/30 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
          <Rocket size={22} />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            Keep Learning, Keep Building
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Every skill you learn adds a new chapter to your story.
          </p>
        </div>
      </div>

      <Link
        href="/projects"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold text-xs transition-all shadow-lg shadow-purple-900/40 shrink-0">
        <span>View Projects</span>
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}

export default CallToAction;
