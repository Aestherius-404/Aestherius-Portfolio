import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import EditProjectForm from "@/components/projects/EditProjectForm";


type Props = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const project = await prisma.project.findUniqueOrThrow({ where: { id } });

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Edit Project</h1>
      <EditProjectForm project={project} />
    </div>
  );
}
