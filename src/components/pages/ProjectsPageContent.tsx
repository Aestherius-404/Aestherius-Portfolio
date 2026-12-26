import type { Project } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";

export default function ProjectsPageContent({
  projects,
}: {
  projects: Project[];
}) {
  const firstImageProjectId = projects.find((project) => project.imageUrl)?.id;

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">Selected work</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight text-brand-dark">Projects</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link href={`/projects/${project.slug}`} key={project.id} className="group rounded-2xl border border-brand-border bg-brand-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            {project.imageUrl && <Image
              src={project.imageUrl}
              alt={project.title}
              width={500}
              height={280}
              sizes="(min-width: 1100px) 460px, (min-width: 768px) calc(50vw - 76px), calc(100vw - 88px)"
              loading={project.id === firstImageProjectId ? "eager" : "lazy"}
              fetchPriority={project.id === firstImageProjectId ? "high" : undefined}
              unoptimized
              className="h-52 w-full rounded-xl object-cover"
            />}
            <h2 className="mt-4 text-2xl font-semibold text-brand-dark decoration-brand-teal decoration-2 underline-offset-4 group-hover:underline">{project.title}</h2>
            <p className="mt-2 text-brand-muted">{project.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
