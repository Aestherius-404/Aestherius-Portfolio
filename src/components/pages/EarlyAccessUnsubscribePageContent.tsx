"use client";

import { useActionState } from "react";
import {
  unsubscribeFromEarlyAccess,
  type SubscriptionActionState,
} from "@/actions/subscriptionAction";

const initialState: SubscriptionActionState = { ok: false };

export default function EarlyAccessUnsubscribePageContent({
  id,
  token,
}: {
  id?: string;
  token?: string;
}) {
  const [state, formAction, pending] = useActionState(
    unsubscribeFromEarlyAccess,
    initialState
  );

  return (
    <main className="mx-auto max-w-xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight text-brand-dark">
        Unsubscribe
      </h1>
      {state.ok ? (
        <p aria-live="polite" className="mt-4 text-brand-text">
          {state.message}
        </p>
      ) : id && token ? (
        <>
          <p className="mt-4 text-brand-muted">
            Stop receiving early-access updates at this email address?
          </p>
          <form action={formAction} className="mt-6">
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="token" value={token} />
            <button
              type="submit"
              disabled={pending}
              className="rounded-full border border-brand-border px-5 py-3 font-semibold text-brand-dark transition-colors hover:border-brand-teal disabled:opacity-60"
            >
              {pending ? "Unsubscribing..." : "Unsubscribe"}
            </button>
          </form>
          {state.error && (
            <p aria-live="polite" className="mt-4 text-red-700">
              {state.error}
            </p>
          )}
        </>
      ) : (
        <p className="mt-4 text-red-700">This unsubscribe link is invalid.</p>
      )}
    </main>
  );
}
