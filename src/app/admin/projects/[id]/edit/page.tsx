import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import AdminEditProjectPageContent from "@/components/pages/AdminEditProjectPageContent";

type Props = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const project = await prisma.project.findUniqueOrThrow({ where: { id } });

  return <AdminEditProjectPageContent project={project} />;
}
