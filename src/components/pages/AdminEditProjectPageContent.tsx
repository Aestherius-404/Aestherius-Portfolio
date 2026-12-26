import type { Project } from "@prisma/client";
import DeleteProjectButton from "@/components/projects/DeleteProjectButton";
import EditProjectForm from "@/components/projects/EditProjectForm";

export default function AdminEditProjectPageContent({
  project,
}: {
  project: Project;
}) {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Edit Project</h1>
      <EditProjectForm project={project} />
      <DeleteProjectButton id={project.id} title={project.title} />
    </div>
  );
}
