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
    <form action={formAction} className="space-y-5 rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8">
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
        <label htmlFor="name" className="mb-1 block font-medium text-brand-dark">Name</label>
        <input
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block font-medium text-brand-dark">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block font-medium text-brand-dark">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-brand-border bg-brand-bg p-3 text-brand-text focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-teal px-6 py-3 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send Message"}
      </button>
      {state.ok && (
        <p aria-live="polite" className="mt-4 font-medium text-brand-dark">
          Message saved successfully!
        </p>
      )}
      {state.error && (
        <p aria-live="polite" className="mt-4 font-medium text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
