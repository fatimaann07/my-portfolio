"use client";

import { Plus, X, ImagePlus, Loader2 } from "lucide-react";

export default function AddProjectModal({
  isOpen,
  onClose,
  newProject,
  setNewProject,
  onSubmit,
  loading = false,
}) {
  if (!isOpen) return null;

  const updateField = (field, value) => {
    setNewProject((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const inputClass =
    "w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500 mt-1";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0e121d] border border-purple-500/30 p-6 shadow-2xl shadow-purple-950/50 space-y-4 relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Plus size={18} className="text-purple-400" />
            Add New Project
          </h3>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="text-slate-400 hover:text-white disabled:opacity-50"
            aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          {/* Project Title */}
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Project Title *
            </label>

            <input
              type="text"
              required
              maxLength={100}
              placeholder="e.g. Portfolio Website"
              value={newProject.title}
              onChange={(e) => updateField("title", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Category and Featured */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300">
                Category
              </label>

              <select
                value={newProject.category}
                onChange={(e) => updateField("category", e.target.value)}
                className={inputClass}>
                <option value="Web Development">Web Development</option>
                <option value="AI & Data Science">AI & Data Science</option>
                <option value="Games">Games</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">
                Featured?
              </label>

              <select
                value={newProject.featured ? "yes" : "no"}
                onChange={(e) =>
                  updateField("featured", e.target.value === "yes")
                }
                className={inputClass}>
                <option value="no">No</option>
                <option value="yes">Yes (Featured Badge)</option>
              </select>
            </div>
          </div>

          {/* Project Image */}
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Project Thumbnail *
            </label>

            <label className="mt-1 flex items-center gap-3 p-3 rounded-xl bg-[#141a29] border border-dashed border-white/20 hover:border-purple-500/60 cursor-pointer transition-colors">
              <ImagePlus size={22} className="text-purple-400" />

              <div className="flex-1 min-w-0">
                <p className="text-xs text-white font-medium">
                  Choose project image
                </p>

                <p className="text-[10px] text-slate-500 mt-1 truncate">
                  {newProject.image?.name || "PNG, JPG, WEBP (Max 5 MB)"}
                </p>
              </div>

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                required
                className="hidden"
                onChange={(e) =>
                  updateField("image", e.target.files?.[0] || null)
                }
              />
            </label>
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Tags (comma-separated)
            </label>

            <input
              type="text"
              placeholder="React, Next.js, Tailwind CSS"
              value={newProject.tags}
              onChange={(e) => updateField("tags", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300">
                GitHub Link
              </label>

              <input
                type="url"
                placeholder="https://github.com/..."
                value={newProject.githubUrl}
                onChange={(e) => updateField("githubUrl", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">
                Live Demo URL
              </label>

              <input
                type="url"
                placeholder="https://..."
                value={newProject.liveUrl}
                onChange={(e) => updateField("liveUrl", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Description
            </label>

            <textarea
              rows={3}
              maxLength={1000}
              placeholder="Brief summary of what this project does..."
              value={newProject.description}
              onChange={(e) => updateField("description", e.target.value)}
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 disabled:opacity-50">
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white shadow-lg shadow-purple-900/40 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2">
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Plus size={14} />
                  Add Project
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
