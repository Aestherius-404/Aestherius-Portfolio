import { createClient } from "npm:@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const encoder = new TextEncoder();
const verificationLifetimeMs = 24 * 60 * 60 * 1000;
const resendCooldownMs = 60 * 1000;

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function requiredEnv(name: string) {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`${name} is required`);
  return value;
}

function constantTimeEqual(left: string, right: string) {
  const leftBytes = encoder.encode(left);
  const rightBytes = encoder.encode(right);
  if (leftBytes.length !== rightBytes.length) return false;
  let difference = 0;
  for (let index = 0; index < leftBytes.length; index += 1) {
    difference |= leftBytes[index] ^ rightBytes[index];
  }
  return difference === 0;
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashToken(token: string) {
  return bytesToHex(
    new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(token))),
  );
}

async function createUnsubscribeSignature(id: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(requiredEnv("UNSUBSCRIBE_SECRET")),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(id));
  return bytesToHex(new Uint8Array(signature));
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return bytesToHex(bytes);
}

async function sendVerificationEmail(email: string, token: string, id: string) {
  const siteUrl = requiredEnv("SITE_URL");
  const confirmationUrl = new URL("/early-access/confirm", siteUrl);
  confirmationUrl.searchParams.set("token", token);
  const unsubscribeUrl = new URL("/early-access/unsubscribe", siteUrl);
  unsubscribeUrl.searchParams.set("id", id);
  unsubscribeUrl.searchParams.set(
    "token",
    await createUnsubscribeSignature(id),
  );

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${requiredEnv("RESEND_API_KEY")}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: requiredEnv("RESEND_FROM"),
      to: [email],
      subject: "Confirm your early-access signup",
      html: `<p>Confirm your email to join the early-access list.</p><p><a href="${confirmationUrl}">Confirm subscription</a></p><p>If you didn’t request this, you can <a href="${unsubscribeUrl}">remove this address</a>.</p>`,
      text: `Confirm your email to join the early-access list: ${confirmationUrl}\n\nIf you didn’t request this, remove this address: ${unsubscribeUrl}`,
    }),
  });

  if (!response.ok) {
    console.error("Resend rejected verification email", response.status);
    throw new Error("Email provider rejected the verification email");
  }
}

async function subscribe(emailValue: unknown, consentValue: unknown) {
  if (typeof emailValue !== "string" || consentValue !== true) {
    return jsonResponse({ ok: false, error: "Invalid signup details." }, 400);
  }

  const email = emailValue.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, error: "Enter a valid email address." }, 400);
  }

  const { data: existing, error: lookupError } = await supabase
    .from("EmailSubscription")
    .select("id,status,verificationSentAt")
    .eq("email", email)
    .maybeSingle();

  if (lookupError) throw lookupError;
  if (existing?.status === "ACTIVE") return jsonResponse({ ok: true });

  if (
    existing?.verificationSentAt &&
    Date.now() - new Date(existing.verificationSentAt).getTime() < resendCooldownMs
  ) {
    return jsonResponse({ ok: true });
  }

  const token = randomToken();
  const now = new Date();
  const values = {
    email,
    status: "PENDING",
    source: "homepage",
    consentedAt: now.toISOString(),
    consentVersion: "early-access-v1",
    verifiedAt: null,
    verificationTokenHash: await hashToken(token),
    verificationExpiresAt: new Date(
      now.getTime() + verificationLifetimeMs,
    ).toISOString(),
    verificationSentAt: now.toISOString(),
    unsubscribedAt: null,
    updatedAt: now.toISOString(),
  };

  const { data: subscription, error: saveError } = existing
    ? await supabase
        .from("EmailSubscription")
        .update(values)
        .eq("id", existing.id)
        .neq("status", "ACTIVE")
        .select("id")
        .maybeSingle()
    : await supabase
        .from("EmailSubscription")
        .insert({ ...values, id: crypto.randomUUID() })
        .select("id")
        .single();

  if (saveError) throw saveError;
  if (!subscription) return jsonResponse({ ok: true });

  try {
    await sendVerificationEmail(email, token, subscription.id);
  } catch (error) {
    const { error: rollbackError } = await supabase
      .from("EmailSubscription")
      .update({
        verificationTokenHash: null,
        verificationExpiresAt: null,
        verificationSentAt: null,
      })
      .eq("id", subscription.id)
      .eq("verificationTokenHash", await hashToken(token));
    if (rollbackError) console.error("Could not clear failed verification", rollbackError);
    throw error;
  }

  return jsonResponse({ ok: true });
}

async function confirm(tokenValue: unknown) {
  if (typeof tokenValue !== "string" || !/^[\da-f]{64}$/i.test(tokenValue)) {
    return jsonResponse({ ok: false, error: "This link is invalid or expired." }, 400);
  }

  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("EmailSubscription")
    .update({
      status: "ACTIVE",
      verifiedAt: now,
      subscribedAt: now,
      verificationTokenHash: null,
      verificationExpiresAt: null,
      updatedAt: now,
    })
    .eq("verificationTokenHash", await hashToken(tokenValue))
    .eq("status", "PENDING")
    .gt("verificationExpiresAt", now)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  if (!data) return jsonResponse({ ok: false, error: "This link is invalid or expired." }, 400);
  return jsonResponse({ ok: true, message: "Your email is confirmed." });
}

async function unsubscribe(idValue: unknown, tokenValue: unknown) {
  if (
    typeof idValue !== "string" ||
    typeof tokenValue !== "string" ||
    !constantTimeEqual(
      await createUnsubscribeSignature(idValue),
      tokenValue,
    )
  ) {
    return jsonResponse({ ok: false, error: "This unsubscribe link is invalid." }, 400);
  }

  const { data, error } = await supabase
    .from("EmailSubscription")
    .update({
      status: "UNSUBSCRIBED",
      unsubscribedAt: new Date().toISOString(),
      verificationTokenHash: null,
      verificationExpiresAt: null,
      updatedAt: new Date().toISOString(),
    })
    .eq("id", idValue)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  if (!data) return jsonResponse({ ok: false, error: "This subscription could not be found." }, 404);
  return jsonResponse({ ok: true, message: "This email address has been unsubscribed." });
}

Deno.serve(async (request) => {
  try {
    if (request.method === "POST") {
      if (!constantTimeEqual(
        request.headers.get("x-internal-secret") ?? "",
        requiredEnv("INTERNAL_ACTION_SECRET"),
      )) {
        return jsonResponse({ ok: false, error: "Unauthorized." }, 401);
      }

      const body = await request.json();
      if (body.action === "subscribe") {
        return await subscribe(body.email, body.consent);
      }
      if (body.action === "confirm") {
        return confirm(body.token);
      }
      if (body.action === "unsubscribe") {
        return unsubscribe(body.id, body.token);
      }

      return jsonResponse({ ok: false, error: "Unknown action." }, 400);
    }

    return jsonResponse({ ok: false, error: "Not found." }, 404);
  } catch (error) {
    console.error("Early-access function failed", error);
    return jsonResponse(
      { ok: false, error: "The request could not be completed." },
      500,
    );
  }
});
