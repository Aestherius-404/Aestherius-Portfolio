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
        <Link href="/admin/projects/new" className="bg-black text-white px-4 py-2 rounded">
          New Project
        </Link>
      </div>
      {deleted === "1" && (
        <p role="status" className="mb-6 rounded border border-green-300 bg-green-50 p-3 text-green-800">
          Project deleted successfully.
        </p>
      )}
      <div className="space-y-4">
        {projects.map((p) => (
          <div key={p.id} className="border p-4 rounded-lg flex justify-between items-center">
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-gray-500">slug: {p.slug}</p>
            </div>
            <div className="flex gap-4">
              <Link href={`/admin/projects/${p.id}`} className="underline">
                Preview
              </Link>
              <Link href={`/admin/projects/${p.id}/edit`} className="underline">
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
