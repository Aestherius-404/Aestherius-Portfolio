import type { Project } from "@prisma/client";
import Link from "next/link";

export default function AdminProjectListPageContent({
  projects,
  wasDeleted,
}: {
  projects: Project[];
  wasDeleted: boolean;
}) {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link href="/admin/projects/new" className="rounded-full bg-brand-teal px-4 py-2 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft">
          New Project
        </Link>
      </div>
      {wasDeleted && (
        <p role="status" className="mb-6 rounded-xl border border-brand-border bg-brand-teal-soft p-3 text-brand-dark">
          Project deleted successfully.
        </p>
      )}
      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="flex items-center justify-between rounded-2xl border border-brand-border bg-brand-card p-4">
            <div>
              <p className="font-semibold text-brand-dark">{project.title}</p>
              <p className="text-sm text-brand-muted">slug: {project.slug}</p>
            </div>
            <div className="flex gap-4">
              <Link href={`/admin/projects/${project.id}`} className="font-medium text-brand-dark underline decoration-brand-teal underline-offset-4">
                Preview
              </Link>
              <Link href={`/admin/projects/${project.id}/edit`} className="font-medium text-brand-dark underline decoration-brand-teal underline-offset-4">
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
