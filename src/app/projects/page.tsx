// src/app/projects/page.tsx
import prisma from "@/lib/prisma";
import { connection } from "next/server";
import ProjectsPageContent from "@/components/pages/ProjectsPageContent";

async function getAllProjects() {
  await connection();

  return prisma.project.findMany({
    orderBy: { createdAt: "desc" }
  });
}

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  return <ProjectsPageContent projects={projects} />;
}
