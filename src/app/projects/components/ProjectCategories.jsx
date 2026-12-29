import { categories } from "./projectData";

export default function ProjectCategories({
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeCategory === category
              ? "bg-[#7839ee] text-white shadow-lg shadow-purple-900/40 border border-purple-400/30"
              : "bg-[#0d111d] text-slate-400 hover:text-white border border-white/5 hover:border-purple-500/20"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
