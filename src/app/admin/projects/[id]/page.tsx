import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import DeleteProjectButton from "@/components/projects/DeleteProjectButton";

type Props = { params: Promise<{ id: string }> };

export default async function ProjectPreviewPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const project = await prisma.project.findUniqueOrThrow({ where: { id } });

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6">
        <h1 className="text-2xl font-bold text-brand-dark">{project.title}</h1>
        <p className="mt-1 text-brand-muted">Slug: {project.slug}</p>
        <div className="mt-6">
          <Link href={`/admin/projects/${id}/edit`} className="rounded-full bg-brand-teal px-4 py-2 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft">
            Edit this project
          </Link>
          <DeleteProjectButton id={project.id} title={project.title} />
        </div>
      </div>
    </div>
  );
}
