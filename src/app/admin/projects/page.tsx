import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import AdminProjectListPageContent from "@/components/pages/AdminProjectListPageContent";

type Props = {
  searchParams: Promise<{ deleted?: string | string[] }>;
};

export default async function ProjectListPage({ searchParams }: Props) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return <AdminProjectListPageContent projects={projects} wasDeleted={deleted === "1"} />;
}
