"use client";

import { useActionState } from "react";
import { saveContactMessage } from "@/actions/contactAction";

const initialState: Parameters<typeof saveContactMessage>[0] = { ok: false };

export default function ContactForm({ renderedAt }: { renderedAt: number }) {
  const [state, formAction, pending] = useActionState(
    saveContactMessage,
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">
      {/* Hidden from people and keyboard navigation; automated bots may fill it. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* The server uses this to reject submissions made almost immediately. */}
      <input type="hidden" name="renderedAt" value={renderedAt} />

      <div>
        <label htmlFor="name" className="block mb-1">Name</label>
        <input
          id="name"
          name="name"
          required
          className="w-full border p-3 rounded"
        />
      </div>
      <div>
        <label htmlFor="email" className="block mb-1">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border p-3 rounded"
        />
      </div>
      <div>
        <label htmlFor="message" className="block mb-1">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border p-3 rounded"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="bg-black text-white px-6 py-3 rounded"
      >
        {pending ? "Sending..." : "Send Message"}
      </button>
      {state.ok && (
        <p aria-live="polite" className="mt-4 text-green-600">
          Message saved successfully!
        </p>
      )}
      {state.error && (
        <p aria-live="polite" className="mt-4 text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
