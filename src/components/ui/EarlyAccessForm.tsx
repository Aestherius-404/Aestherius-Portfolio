"use client";

import { useActionState } from "react";
import {
  subscribeToEarlyAccess,
  type SubscriptionActionState,
} from "@/actions/subscriptionAction";

const initialState: SubscriptionActionState = { ok: false };

export default function EarlyAccessForm() {
  const [state, formAction, pending] = useActionState(
    subscribeToEarlyAccess,
    initialState
  );

  return (
    <form
      action={formAction}
      className="mt-4 flex flex-col gap-3 sm:max-w-xl"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="subscription-website">Website</label>
        <input
          id="subscription-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="subscription-email">
          Email address
        </label>
        <input
          id="subscription-email"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 rounded-md border border-brand-border bg-brand-card px-4 py-2 text-brand-dark placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-teal"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-brand-teal px-4 py-2 font-semibold text-brand-dark transition-colors hover:bg-brand-dark hover:text-brand-teal disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Joining..." : "Join early access"}
        </button>
      </div>
      <label className="flex items-start gap-2 text-sm text-brand-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 accent-brand-teal"
        />
        <span>
          I agree to receive early-access updates about new products and
          projects by email.
        </span>
      </label>
      {state.ok && (
        <p aria-live="polite" className="font-medium text-brand-dark">
          {state.message}
        </p>
      )}
      {state.error && (
        <p aria-live="polite" className="font-medium text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
