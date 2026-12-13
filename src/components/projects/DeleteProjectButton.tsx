"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteProject } from "@/actions/projectActions";

function DeleteSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-red-700 text-white px-4 py-2 rounded disabled:opacity-50"
    >
      {pending ? "Deleting..." : "Delete permanently"}
    </button>
  );
}

export default function DeleteProjectButton({
  id,
  title
}: {
  id: string;
  title: string;
}) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="mt-8 border border-red-700 text-red-700 px-4 py-2 rounded"
      >
        Delete project
      </button>
    );
  }

  return (
    <div className="mt-8 rounded border border-red-300 bg-red-50 p-4">
      <p className="font-semibold text-red-800">Delete “{title}”?</p>
      <p className="mt-1 text-sm text-red-700">
        This permanently removes the project from the portfolio. This action cannot be undone.
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="border px-4 py-2 rounded"
        >
          Cancel
        </button>
        <form action={deleteProject.bind(null, id)}>
          <DeleteSubmitButton />
        </form>
      </div>
    </div>
  );
}
