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
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={project.id} />

      <div>
        <label>Title</label>
        <input name="title" defaultValue={project.title} required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Slug</label>
        <input name="slug" defaultValue={project.slug} required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Description</label>
        <textarea name="description" defaultValue={project.description} required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Content</label>
        <textarea name="content" defaultValue={project.content} required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Image URL</label>
        <input name="imageUrl" defaultValue={project.imageUrl ?? ""} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Live URL</label>
        <input name="liveUrl" defaultValue={project.liveUrl ?? ""} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>GitHub URL</label>
        <input name="githubUrl" defaultValue={project.githubUrl ?? ""} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Tech Stack (comma separated)</label>
        <input name="techStack" defaultValue={project.techStack.join(", ")} className="w-full border p-2 rounded" />
      </div>
      <div>
        <input type="checkbox" name="featured" id="featured" defaultChecked={project.featured} />
        <label htmlFor="featured">Featured project</label>
      </div>

      <button disabled={pending} className="bg-black text-white px-4 py-2 rounded">
        {pending ? "Saving..." : "Update Project"}
      </button>

      {state.error && <p className="text-red-500">{state.error}</p>}
      {state.ok && <p className="text-green-600">Project updated successfully</p>}
    </form>
  );
}
