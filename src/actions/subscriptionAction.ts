"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254, "Email address is too long")
  .pipe(z.email("Enter a valid email address"));

export type SubscriptionActionState = {
  ok: boolean;
  error?: string;
  message?: string;
};

async function callSubscriptionFunction(
  body: Record<string, string | boolean>
): Promise<{ ok: boolean; error?: string; message?: string }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const functionSecret = process.env.SUBSCRIPTION_FUNCTION_SECRET;

  if (!supabaseUrl || !publishableKey || !functionSecret) {
    throw new Error("Early-access subscription service is not configured");
  }

  const response = await fetch(
    `${supabaseUrl}/functions/v1/early-access`,
    {
      method: "POST",
      headers: {
        apikey: publishableKey,
        "content-type": "application/json",
        "x-internal-secret": functionSecret,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    }
  );
  const result = await response.json() as {
    ok: boolean;
    error?: string;
    message?: string;
  };

  if (!response.ok || !result.ok) {
    return {
      ok: false,
      error: result.error ?? "Could not complete the request.",
    };
  }

  return result;
}

export async function subscribeToEarlyAccess(
  _previousState: SubscriptionActionState,
  formData: FormData
): Promise<SubscriptionActionState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return {
      ok: true,
      message: "If this address needs confirmation, we’ll email you a link.",
    };
  }

  const parsedEmail = emailSchema.safeParse(formData.get("email"));
  if (!parsedEmail.success) {
    return { ok: false, error: parsedEmail.error.issues[0].message };
  }

  if (formData.get("consent") !== "on") {
    return {
      ok: false,
      error: "Please agree to receive early-access updates before subscribing.",
    };
  }

  try {
    const result = await callSubscriptionFunction({
      action: "subscribe",
      email: parsedEmail.data,
      consent: true,
    });
    if (!result.ok) return result;
    return {
      ok: true,
      message: "If this address needs confirmation, we’ll email you a link.",
    };
  } catch (error) {
    console.error("Could not request early-access subscription", error);
    return {
      ok: false,
      error: "Could not subscribe right now. Please try again.",
    };
  }
}

export async function confirmEarlyAccess(
  _previousState: SubscriptionActionState,
  formData: FormData
): Promise<SubscriptionActionState> {
  const token = formData.get("token");
  if (typeof token !== "string" || !/^[\da-f]{64}$/i.test(token)) {
    return { ok: false, error: "This confirmation link is invalid or expired." };
  }

  try {
    const result = await callSubscriptionFunction({ action: "confirm", token });
    if (!result.ok) return result;
    revalidatePath("/admin");
    revalidatePath("/admin/subscribers");
    return {
      ok: true,
      message: "Your email is confirmed. You’re on the early-access list.",
    };
  } catch (error) {
    console.error("Could not confirm early-access subscription", error);
    return {
      ok: false,
      error: "Could not confirm right now. Please try again.",
    };
  }
}

export async function unsubscribeFromEarlyAccess(
  _previousState: SubscriptionActionState,
  formData: FormData
): Promise<SubscriptionActionState> {
  const id = formData.get("id");
  const token = formData.get("token");
  if (
    typeof id !== "string" ||
    typeof token !== "string" ||
    !/^[\da-f]{64}$/i.test(token)
  ) {
    return { ok: false, error: "This unsubscribe link is invalid." };
  }

  try {
    const result = await callSubscriptionFunction({
      action: "unsubscribe",
      id,
      token,
    });
    if (!result.ok) return result;
    revalidatePath("/admin");
    revalidatePath("/admin/subscribers");
    return { ok: true, message: "This email address has been unsubscribed." };
  } catch (error) {
    console.error("Could not unsubscribe from early access", error);
    return {
      ok: false,
      error: "Could not unsubscribe right now. Please try again.",
    };
  }
}
