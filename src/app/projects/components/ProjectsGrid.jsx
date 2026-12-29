import ProjectCard from "./ProjectCard";

export default function ProjectsGrid({
  projects = [],
  onDelete,
  isAdmin = false,
  deletingId = null,
}) {
  if (projects.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-slate-400">
        No projects found in this category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project._id || project.id}
          project={project}
          isAdmin={isAdmin}
          onDelete={onDelete}
          deleting={deletingId === project._id}
        />
      ))}
    </div>
  );
}
