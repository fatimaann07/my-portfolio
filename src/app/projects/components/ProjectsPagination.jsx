import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsPagination({ currentPage, setCurrentPage }) {
  return (
    <div className="flex items-center justify-center gap-2 pt-6">
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        className="w-9 h-9 rounded-full bg-[#0d111d] border border-white/5 hover:border-purple-500/40 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
        aria-label="Previous Page"
      >
        <ChevronLeft size={16} />
      </button>

      {[1, 2].map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`w-9 h-9 rounded-full text-xs font-bold transition-all ${
            currentPage === page
              ? "bg-purple-600 text-white shadow-lg shadow-purple-900/40"
              : "bg-[#0d111d] border border-white/5 text-slate-400 hover:text-white"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => setCurrentPage((prev) => prev + 1)}
        className="w-9 h-9 rounded-full bg-[#0d111d] border border-white/5 hover:border-purple-500/40 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
        aria-label="Next Page"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
