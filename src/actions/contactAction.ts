// src/actions/contactAction.ts
"use server";
import prisma from "@/lib/prisma";
import { z } from "zod";

const MIN_FILL_TIME_MS = 3000;

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email address is too long")
    .pipe(z.email("Enter a valid email")),
  message: z.string().min(10, "Message is too short")
});

type ContactActionState = { ok: boolean; error?: string };

export async function saveContactMessage(
  _previousState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  // A filled hidden field is a strong spam signal; return success to avoid
  // telling simple bots that they were caught. Nothing is saved in this case.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { ok: true };
  }

  // This is only a spam deterrent: clients can edit hidden fields, so it is
  // not a security check. Missing or invalid timestamps are allowed through.
  const renderedAtValue = formData.get("renderedAt");
  const renderedAt =
    typeof renderedAtValue === "string" && renderedAtValue.trim() !== ""
      ? Number(renderedAtValue)
      : Number.NaN;
  const elapsedMs = Date.now() - renderedAt;
  if (
    Number.isFinite(renderedAt) &&
    elapsedMs >= 0 &&
    elapsedMs < MIN_FILL_TIME_MS
  ) {
    return { ok: true };
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? "")
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0].message };
  }

  try {
    await prisma.contactMessage.create({ data: parsed.data });
  } catch (error) {
    console.error("Failed to save contact message", error);
    return {
      ok: false,
      error: "Could not send your message. Please try again."
    };
  }

  return { ok: true };
}
