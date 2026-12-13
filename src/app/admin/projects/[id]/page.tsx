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
      <h1 className="text-2xl font-bold">{project.title}</h1>
      <p className="text-gray-500">Slug: {project.slug}</p>
      <div className="mt-6">
        <Link href={`/admin/projects/${id}/edit`} className="bg-black text-white px-4 py-2 rounded">
          Edit this project
        </Link>
        <DeleteProjectButton id={project.id} title={project.title} />
      </div>
    </div>
  );
}
