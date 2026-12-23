import type { MetadataRoute } from "next";
import { connection } from "next/server";
import prisma from "@/lib/prisma";
import { absoluteSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const projects = await prisma.project.findMany({
    select: { slug: true, updatedAt: true },
  });

  return [
    { url: absoluteSiteUrl("/") },
    { url: absoluteSiteUrl("/projects") },
    { url: absoluteSiteUrl("/about") },
    { url: absoluteSiteUrl("/contact") },
    ...projects.map((project) => ({
      url: absoluteSiteUrl(`/projects/${project.slug}`),
      lastModified: project.updatedAt,
    })),
  ];
}
