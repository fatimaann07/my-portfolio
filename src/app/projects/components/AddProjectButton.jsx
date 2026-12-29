"use client";

import { Plus } from "lucide-react";

export default function AddProjectButton({ onClick }) {
  return (
    <div className="flex justify-center pt-2">
      <button
        type="button"
        onClick={() => {
          console.log("Add Project clicked");
          onClick?.();
        }}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 font-semibold text-xs">
        <Plus size={16} />
        <span>Add Project</span>
      </button>
    </div>
  );
}
