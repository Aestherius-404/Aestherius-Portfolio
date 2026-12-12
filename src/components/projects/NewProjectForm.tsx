"use client";
import { useActionState } from "react";
import { createProject } from "@/actions/projectActions";

const initialState = { ok: false, error: "" };

export default function NewProjectForm() {
  const [state, action, pending] = useActionState(createProject, initialState);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label>Title</label>
        <input name="title" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Slug</label>
        <input name="slug" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Description</label>
        <textarea name="description" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Content</label>
        <textarea name="content" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label htmlFor="image">Upload image (GIF, JPEG, PNG, or WebP; max 4 MB)</label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/gif,image/jpeg,image/png,image/webp"
          className="w-full border p-2 rounded"
        />
        <p className="text-sm text-gray-500">
          Select an image from your computer to upload it.
        </p>
      </div>
      <div>
        <label>Live URL</label>
        <input name="liveUrl" className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>GitHub URL</label>
        <input name="githubUrl" className="w-full border p-2 rounded" />
      </div>
      <div>
        <label>Tech Stack (comma separated)</label>
        <input name="techStack" className="w-full border p-2 rounded" />
      </div>
      <div>
        <input type="checkbox" name="featured" id="featured" />
        <label htmlFor="featured">Featured project</label>
      </div>

      <button disabled={pending} className="bg-black text-white px-4 py-2 rounded">
        {pending ? "Saving..." : "Create Project"}
      </button>

      {state.error && <p className="text-red-500">{state.error}</p>}
      {state.ok && <p className="text-green-600">Project created successfully</p>}
    </form>
  );
}
