import { ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ProjectsHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="space-y-3">
        <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
          My Projects
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
          My{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">
            Projects
          </span>
        </h2>

        <p className="text-sm text-slate-400 max-w-xl">
          A collection of projects I&apos;ve built to solve real-world problems,
          explore new technologies and improve my skills.
        </p>
      </div>

      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-3 p-3.5 pr-4 rounded-xl bg-[#0d111d] border border-white/5 hover:border-purple-500/40 transition-all text-xs text-slate-300 shrink-0 self-start md:self-auto"
      >
        <div className="w-8 h-8 rounded-lg bg-purple-950/40 border border-purple-500/20 flex items-center justify-center text-purple-400">
          <FaGithub size={16} />
        </div>
        <div>
          <p className="text-[11px] text-slate-400">You can view more</p>
          <p className="text-xs font-semibold text-white">projects on my GitHub</p>
        </div>
        <ArrowRight
          size={15}
          className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all ml-1"
        />
      </a>
    </div>
  );
}
