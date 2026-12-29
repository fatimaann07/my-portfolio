import {
  Rocket,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
function CallToAction() {
    return (<section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#121627] via-[#101323] to-[#120f26] border border-purple-900/30 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-purple-950/70 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
              <Rocket size={26} />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Let&apos;s build something impactful together!
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                I&apos;m always open to new opportunities, collaborations, and exciting projects.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-900/40 shrink-0"
          >
            <span>Contact Me</span>
            <ArrowRight size={16} />
          </Link>
        </section>  );
}

export default CallToAction;