import Link from "next/link";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

type Props = {
  searchParams: Promise<{ deleted?: string | string[] }>;
};

export default async function ProjectListPage({ searchParams }: Props) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link href="/admin/projects/new" className="rounded-full bg-brand-teal px-4 py-2 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft">
          New Project
        </Link>
      </div>
      {deleted === "1" && (
        <p role="status" className="mb-6 rounded-xl border border-brand-border bg-brand-teal-soft p-3 text-brand-dark">
          Project deleted successfully.
        </p>
      )}
      <div className="space-y-4">
        {projects.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-2xl border border-brand-border bg-brand-card p-4">
            <div>
              <p className="font-semibold text-brand-dark">{p.title}</p>
              <p className="text-sm text-brand-muted">slug: {p.slug}</p>
            </div>
            <div className="flex gap-4">
              <Link href={`/admin/projects/${p.id}`} className="font-medium text-brand-dark underline decoration-brand-teal underline-offset-4">
                Preview
              </Link>
              <Link href={`/admin/projects/${p.id}/edit`} className="font-medium text-brand-dark underline decoration-brand-teal underline-offset-4">
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
