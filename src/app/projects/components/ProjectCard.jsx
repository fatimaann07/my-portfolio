import Image from "next/image";
import { ExternalLink, Trash2, Loader2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({
  project,
  onDelete,
  isAdmin = false,
  deleting = false,
}) {
  const projectId = project._id || project.id;

  return (
    <div
      className={`relative rounded-2xl bg-[#0c1018] border transition-all flex flex-col justify-between overflow-hidden shadow-lg shadow-black/40 group ${
        project.featured
          ? "border-purple-500/40 hover:border-purple-500 shadow-purple-950/20"
          : "border-white/5 hover:border-purple-500/30"
      }`}>
      <div>
        {/* Project Image */}
        <div className="relative w-full h-48 bg-[#121624] overflow-hidden">
          {project.featured && (
            <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-purple-600/90 text-white backdrop-blur border border-purple-400/40 shadow-md">
              Featured
            </span>
          )}

          {isAdmin && (
            <button
              type="button"
              onClick={() => onDelete?.(projectId, project.title)}
              disabled={deleting}
              className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/70 hover:bg-rose-950/80 text-slate-400 hover:text-rose-400 border border-white/10 hover:border-rose-500/50 transition-colors disabled:opacity-50"
              title="Delete Project"
              aria-label={`Delete ${project.title}`}>
              {deleting ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Trash2 size={13} />
              )}
            </button>
          )}

          <div className="relative w-full h-full flex items-center justify-center bg-linear-to-br from-[#121729] to-[#0a0d17]">
            {project.image && (
              <Image
                src={project.image}
                alt={project.title || "Project preview"}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}

            <span className="text-xs text-slate-500 font-mono select-none px-4 text-center">
              {project.title} Preview
            </span>
          </div>
        </div>

        {/* Project Details */}
        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
            {project.title}
          </h3>

          <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
            {project.description || "No description available."}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {(project.tags || []).map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#121724] text-slate-300 border border-white/5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Project Links */}
      <div className="p-5 sm:p-6 pt-4 mt-4 flex items-center justify-between gap-3 border-t border-white/5">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
            <FaGithub size={15} />
            <span>View Code</span>
          </a>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-purple-400 hover:text-white bg-purple-950/30 hover:bg-purple-600/40 border border-purple-500/30 transition-all">
              <span>Live Demo</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
