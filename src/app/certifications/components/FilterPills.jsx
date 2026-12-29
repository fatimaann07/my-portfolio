"use client";

const categories = [
  "All",
  "Programming",
  "Data Science & AI",
  "Tools",
  "Others",
];

function FilterPills({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActiveCategory(cat)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeCategory === cat
              ? "bg-[#7839ee] text-white shadow-lg shadow-purple-900/40 border border-purple-400/30"
              : "bg-[#0d111d] text-slate-400 hover:text-white border border-white/5 hover:border-purple-500/20"
          }`}>
          {cat}
        </button>
      ))}
    </div>
  );
}

export default FilterPills;
