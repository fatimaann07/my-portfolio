"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

import ProjectsHeader from "./components/ProjectsHeader";
import ProjectCategories from "./components/ProjectCategories";
import ProjectsGrid from "./components/ProjectsGrid";
import AddProjectButton from "./components/AddProjectButton";
import ProjectsPagination from "./components/ProjectsPagination";
import AddProjectModal from "./components/AddProjectModal";
import { emptyProject } from "./components/projectData";

export default function ProjectsSection() {
  const { data: session, status } = useSession();

  const isAdmin = status === "authenticated" && session?.user?.role === "admin";

  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    ...emptyProject,
    image: null,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  // Fetch projects
  const fetchProjects = useCallback(async () => {
    try {
      const response = await fetch("/api/projects", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch projects.");
      }

      setProjects(data.projects || []);
    } catch (err) {
      console.error("Fetch projects error:", err);
      setError(err.message || "Failed to load projects.");
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    const loadProjects = async () => {
      try {
        const response = await fetch("/api/projects", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch projects.");
        }

        if (!ignore) {
          setProjects(data.projects || []);
        }
      } catch (err) {
        console.error("Fetch projects error:", err);

        if (!ignore) {
          setError(err.message || "Failed to load projects.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProjects();

    return () => {
      ignore = true;
    };
  }, []);

  // Add project
  const handleAddProject = async (e) => {
    e.preventDefault();

    if (!isAdmin) {
      setError("Only administrators can add projects.");
      return;
    }

    if (!newProject.title.trim()) {
      setError("Project title is required.");
      return;
    }

    if (!(newProject.image instanceof File)) {
      setError("Please select a project image.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      // Upload image
      const imageFormData = new FormData();
      imageFormData.append("image", newProject.image);

      const uploadResponse = await fetch("/api/projects/upload", {
        method: "POST",
        body: imageFormData,
      });

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadData.message || "Project image upload failed.");
      }

      // Save project
      const projectData = {
        title: newProject.title.trim(),
        category: newProject.category,
        featured: newProject.featured,
        image: uploadData.url,
        publicId: uploadData.publicId,
        resourceType: uploadData.resourceType || "image",
        tags: newProject.tags
          ? newProject.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [],
        githubUrl: newProject.githubUrl.trim(),
        liveUrl: newProject.liveUrl.trim(),
        description: newProject.description.trim(),
      };

      const createResponse = await fetch("/api/projects/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      });

      const createData = await createResponse.json();

      if (!createResponse.ok) {
        throw new Error(createData.message || "Failed to save project.");
      }

      await fetchProjects();

      setIsModalOpen(false);
      setNewProject({
        ...emptyProject,
        image: null,
      });

      alert("Project added successfully!");
    } catch (err) {
      console.error("Add project error:", err);
      setError(err.message || "Failed to add project.");
    } finally {
      setSubmitting(false);
    }
  };

  // Delete project
  const handleDeleteProject = async (id, title) => {
    if (!isAdmin || !id) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${title}"?`,
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setError("");

      const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete project.");
      }

      setProjects((prev) => prev.filter((project) => project._id !== id));

      alert("Project deleted successfully!");
    } catch (err) {
      console.error("Delete project error:", err);
      setError(err.message || "Failed to delete project.");
    } finally {
      setDeletingId(null);
    }
  };

  // Filter projects
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="min-h-screen bg-[#07090e] text-slate-200 selection:bg-purple-600/30 selection:text-purple-300 font-sans antialiased py-12">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 lg:hidden">
          <Link
            href="/skills"
            className="hover:text-slate-200 transition-colors">
            Back
          </Link>

          <ChevronRight size={13} className="text-slate-600" />

          <span className="text-purple-400 font-medium">Projects</span>
        </div>

        {/* Header */}
        <ProjectsHeader />

        {/* Categories */}
        <ProjectCategories
          activeCategory={activeCategory}
          setActiveCategory={(category) => {
            setActiveCategory(category);
            setCurrentPage(1);
          }}
        />

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 px-4 py-3 text-sm text-rose-300">
            {error}
          </div>
        )}

        {/* Projects Grid */}
        {loading ? (
          <p className="py-12 text-center text-sm text-slate-400">
            Loading projects...
          </p>
        ) : (
          <ProjectsGrid
            projects={filteredProjects}
            isAdmin={isAdmin}
            onDelete={handleDeleteProject}
            deletingId={deletingId}
          />
        )}

        {/* Admin-only Add Project Button */}
        {isAdmin && (
          <AddProjectButton
            onClick={() => {
              setError("");
              setIsModalOpen(true);
            }}
          />
        )}

        {/* Pagination */}
        <ProjectsPagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>

      {/* Admin-only Add Project Modal */}
      {isAdmin && (
        <AddProjectModal
          isOpen={isModalOpen}
          onClose={() => {
            if (!submitting) {
              setIsModalOpen(false);
            }
          }}
          newProject={newProject}
          setNewProject={setNewProject}
          onSubmit={handleAddProject}
          loading={submitting}
        />
      )}
    </section>
  );
}
