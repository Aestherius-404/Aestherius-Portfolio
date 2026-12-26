import prisma from "@/lib/prisma";
import { connection } from "next/server";
import HomePageContent from "@/components/pages/HomePageContent";

async function getFeaturedProjects() {
  await connection();

  return prisma.project.findMany({
    where: { featured: true },
    orderBy: { createdAt: "desc" },
    take: 3
  });
}

export default async function Home() {
  const featuredProjects = await getFeaturedProjects();
  return <HomePageContent featuredProjects={featuredProjects} />;
}
