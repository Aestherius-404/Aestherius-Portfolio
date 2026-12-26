import type { Project } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import EarlyAccessForm from "@/components/ui/EarlyAccessForm";

export default function HomePageContent({
  featuredProjects,
}: {
  featuredProjects: Project[];
}) {
  const firstImageProjectId = featuredProjects.find(
    (project) => project.imageUrl
  )?.id;

  return (
    <main className="min-h-screen">
      <section className="px-6 py-20 sm:py-28">
        <div className="max-w-5xl mx-auto">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-brand-muted">
            Full-stack developer
          </p>
          <h1 className="text-5xl font-bold tracking-tight text-brand-dark sm:text-6xl">
            Hi, I’m Jonas
            <span aria-hidden="true" className="ml-2 inline-block h-3 w-3 rounded-full bg-brand-amber align-top" />
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-muted">
            Building thoughtful web apps with Next.js, Prisma &amp; Supabase.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/projects" className="rounded-full bg-brand-teal px-6 py-3 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft">
              View Projects
            </Link>
            <Link href="/contact" className="rounded-full border border-brand-border px-6 py-3 font-semibold text-brand-dark transition-colors hover:border-brand-teal">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">A few things I’ve built</p>
              <h2 className="text-3xl font-bold tracking-tight text-brand-dark">Featured Work</h2>
            </div>
            <Link href="/projects" className="font-semibold text-brand-dark underline decoration-brand-teal decoration-2 underline-offset-4 transition-colors hover:decoration-brand-dark">
              All projects
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link href={`/projects/${project.slug}`} key={project.id} className="group rounded-2xl border border-brand-border bg-brand-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="mb-4 inline-flex rounded-full bg-brand-amber-soft px-3 py-1 text-xs font-semibold text-brand-dark">
                  Featured
                </span>
                {project.imageUrl && (
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    width={400}
                    height={220}
                    sizes="(min-width: 1024px) 280px, (min-width: 768px) calc(33.33vw - 72px), calc(100vw - 88px)"
                    loading={project.id === firstImageProjectId ? "eager" : "lazy"}
                    fetchPriority={project.id === firstImageProjectId ? "high" : undefined}
                    unoptimized
                    className="h-48 w-full rounded-xl object-cover"
                  />
                )}
                <h3 className="mt-4 text-xl font-semibold text-brand-dark decoration-brand-teal decoration-2 underline-offset-4 group-hover:underline">{project.title}</h3>
                <p className="mt-2 line-clamp-2 text-brand-muted">{project.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-brand-muted">
            Early access
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark">
            Be first to try what I build
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-brand-muted">
            wanna be one of the first ones to see and try my new products!. With just your email address can you be part of our community, where by you can get an early access to my created software and projects 
          </p>
          <EarlyAccessForm />
        </div>
      </section>
    </main>
  );
}
