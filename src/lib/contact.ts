"use server";

import { headers } from "next/headers";
import { profile } from "@/data/profile";
import { siteUrl } from "@/i18n/config";

export type ContactResult =
  "sent" | "invalid" | "limited" | "inactive" | "error";

// Best effort: each server instance keeps its own window.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const recent = new Map<string, number[]>();

function isLimited(key: string) {
  const now = Date.now();
  const times = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(key, [...times, now]);
  if (recent.size > 5000) recent.clear();
  return false;
}

const text = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value.trim() : "";

async function sendWithResend(
  apiKey: string,
  message: { name: string; email: string; body: string },
): Promise<ContactResult> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || profile.email],
      reply_to: message.email,
      subject: `New portfolio message from ${message.name}`,
      text: `${message.body}\n\n— ${message.name} <${message.email}>`,
    }),
    signal: AbortSignal.timeout(15000),
  });
  return response.ok ? "sent" : "error";
}

async function sendWithFormSubmit(message: {
  name: string;
  email: string;
  body: string;
}): Promise<ContactResult> {
  const response = await fetch(
    `https://formsubmit.co/ajax/${process.env.CONTACT_TO || profile.email}`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Origin: siteUrl,
        Referer: `${siteUrl}/`,
      },
      body: JSON.stringify({
        name: message.name,
        email: message.email,
        message: message.body,
        _subject: "New portfolio message",
      }),
      signal: AbortSignal.timeout(15000),
    },
  );
  const result = await response.json().catch(() => ({}));
  if (/activat|confirm your email/i.test(result.message ?? ""))
    return "inactive";
  return response.ok && String(result.success) === "true" ? "sent" : "error";
}

export async function sendContactMessage(
  fields: FormData,
): Promise<ContactResult> {
  // Bots fill the hidden field; pretend it worked.
  if (text(fields.get("_honey"))) return "sent";

  const message = {
    name: text(fields.get("name")),
    email: text(fields.get("email")),
    body: text(fields.get("message")),
  };
  if (
    !message.name ||
    message.name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email) ||
    message.email.length > 254 ||
    !message.body ||
    message.body.length > 5000
  ) {
    return "invalid";
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0].trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";
  if (isLimited(ip)) return "limited";

  try {
    const apiKey = process.env.RESEND_API_KEY;
    return apiKey
      ? await sendWithResend(apiKey, message)
      : await sendWithFormSubmit(message);
  } catch {
    return "error";
  }
}
