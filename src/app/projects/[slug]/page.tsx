// src/app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import { cache } from "react";
import prisma from "@/lib/prisma";
import { absoluteSiteUrl } from "@/lib/site-url";
import Image from "next/image";
import Link from "next/link";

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
  if (!project) return <div className="rounded-2xl border border-brand-border bg-brand-card p-20 text-center text-2xl text-brand-dark">Oops! We don’t have that one yet.<br />Stay tuned for more!</div>;

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/projects" className="mb-6 inline-block text-brand-muted underline decoration-brand-teal underline-offset-4 transition-colors hover:text-brand-dark">← Back to projects</Link>
      <article className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8">
        <h1 className="text-4xl font-bold tracking-tight text-brand-dark">{project.title}</h1>
        {project.imageUrl && <Image
          src={project.imageUrl}
          alt={project.title}
          width={900}
          height={500}
          sizes="(min-width: 896px) 768px, calc(100vw - 112px)"
          loading="eager"
          fetchPriority="high"
          unoptimized
          className="mt-6 w-full rounded-xl"
        />}
        <p className="mt-6 text-lg leading-relaxed text-brand-text">{project.description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-teal px-5 py-2.5 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft">Live Demo</a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-brand-border px-5 py-2.5 font-semibold text-brand-dark transition-colors hover:border-brand-teal">GitHub</a>}
        </div>
      </article>
    </main>
  );
}
