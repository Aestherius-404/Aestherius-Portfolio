// src/app/projects/page.tsx
import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";

async function getAllProjects() {
  await connection();

  return prisma.project.findMany({
    orderBy: { createdAt: "desc" }
  });
}

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const firstImageProjectId = projects.find((project) => project.imageUrl)?.id;

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">Selected work</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight text-brand-dark">Projects</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <Link href={`/projects/${p.slug}`} key={p.id} className="group rounded-2xl border border-brand-border bg-brand-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            {p.imageUrl && <Image
              src={p.imageUrl}
              alt={p.title}
              width={500}
              height={280}
              sizes="(min-width: 1100px) 460px, (min-width: 768px) calc(50vw - 76px), calc(100vw - 88px)"
              loading={p.id === firstImageProjectId ? "eager" : "lazy"}
              fetchPriority={p.id === firstImageProjectId ? "high" : undefined}
              unoptimized
              className="h-52 w-full rounded-xl object-cover"
            />}
            <h2 className="mt-4 text-2xl font-semibold text-brand-dark decoration-brand-teal decoration-2 underline-offset-4 group-hover:underline">{p.title}</h2>
            <p className="mt-2 text-brand-muted">{p.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
