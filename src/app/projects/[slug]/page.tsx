// src/app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import { cache } from "react";
import prisma from "@/lib/prisma";
import { absoluteSiteUrl } from "@/lib/site-url";
import ProjectDetailPageContent from "@/components/pages/ProjectDetailPageContent";

type Props = { params: Promise<{ slug: string }> };

const getProjectBySlug = cache(async (slug: string) => {
  return prisma.project.findUnique({ where: { slug } });
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const image = project.imageUrl ?? absoluteSiteUrl("/opengraph-image");

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url: absoluteSiteUrl(`/projects/${project.slug}`),
      images: [{ url: image, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  return <ProjectDetailPageContent project={project} />;
}
