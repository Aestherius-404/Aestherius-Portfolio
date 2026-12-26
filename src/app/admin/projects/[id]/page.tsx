import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import AdminProjectPreviewPageContent from "@/components/pages/AdminProjectPreviewPageContent";

type Props = { params: Promise<{ id: string }> };

export default async function ProjectPreviewPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  const project = await prisma.project.findUniqueOrThrow({ where: { id } });

  return <AdminProjectPreviewPageContent project={project} />;
}
