"use client";

import { useActionState } from "react";
import {
  confirmEarlyAccess,
  type SubscriptionActionState,
} from "@/actions/subscriptionAction";

const initialState: SubscriptionActionState = { ok: false };

export default function EarlyAccessConfirmPageContent({
  token,
}: {
  token?: string;
}) {
  const [state, formAction, pending] = useActionState(
    confirmEarlyAccess,
    initialState
  );

  return (
    <main className="mx-auto max-w-xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight text-brand-dark">
        Confirm early access
      </h1>
      {state.ok ? (
        <p aria-live="polite" className="mt-4 text-brand-text">
          {state.message}
        </p>
      ) : token ? (
        <>
          <p className="mt-4 text-brand-muted">
            Confirm your email to join the early-access list.
          </p>
          <form action={formAction} className="mt-6">
            <input type="hidden" name="token" value={token} />
            <button
              type="submit"
              disabled={pending}
              className="rounded-full bg-brand-teal px-5 py-3 font-semibold text-brand-dark transition-colors hover:bg-brand-teal-soft disabled:opacity-60"
            >
              {pending ? "Confirming..." : "Confirm subscription"}
            </button>
          </form>
          {state.error && (
            <p aria-live="polite" className="mt-4 text-red-700">
              {state.error}
            </p>
          )}
        </>
      ) : (
        <p className="mt-4 text-red-700">This confirmation link is invalid.</p>
      )}
    </main>
  );
}
