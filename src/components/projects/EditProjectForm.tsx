"use client";
import { useActionState } from "react";
import { updateProject } from "@/actions/projectActions";

type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  imageUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  techStack: string[];
  featured: boolean;
};

export default function EditProjectForm({ project }: { project: Project }) {
  const initialState = { ok: false, error: "" };
  const [state, action, pending] = useActionState(updateProject, initialState);

  return (
    <form action={action} className="space-y-4 rounded-2xl border border-brand-border bg-brand-card p-6">
      <input type="hidden" name="id" value={project.id} />

      <div>
        <label className="mb-1 block font-medium text-brand-dark">Title</label>
        <input name="title" defaultValue={project.title} required className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">Slug</label>
        <input name="slug" defaultValue={project.slug} required className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">Description</label>
        <textarea name="description" defaultValue={project.description} required className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">Content</label>
        <textarea name="content" defaultValue={project.content} required className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">Image URL</label>
        <input name="imageUrl" defaultValue={project.imageUrl ?? ""} className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label htmlFor="image" className="mb-1 block font-medium text-brand-dark">Replace image (GIF, JPEG, PNG, or WebP; max 4 MB)</label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/gif,image/jpeg,image/png,image/webp"
          className="w-full rounded-lg border border-brand-border bg-brand-bg p-2 text-brand-text"
        />
        <p className="mt-1 text-sm text-brand-muted">
          New uploads are resized and compressed to WebP.
        </p>
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">Live URL</label>
        <input name="liveUrl" defaultValue={project.liveUrl ?? ""} className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">GitHub URL</label>
        <input name="githubUrl" defaultValue={project.githubUrl ?? ""} className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <label className="mb-1 block font-medium text-brand-dark">Tech Stack (comma separated)</label>
        <input name="techStack" defaultValue={project.techStack.join(", ")} className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
      </div>
      <div>
        <input type="checkbox" name="featured" id="featured" defaultChecked={project.featured} className="accent-brand-teal" />
        <label htmlFor="featured" className="ml-2 font-medium text-brand-dark">Featured project</label>
      </div>

      <button disabled={pending} className="rounded-full bg-brand-teal px-5 py-2.5 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "Saving..." : "Update Project"}
      </button>

      {state.error && <p className="text-red-700">{state.error}</p>}
      {state.ok && <p className="font-medium text-brand-dark">Project updated successfully</p>}
    </form>
  );
}
