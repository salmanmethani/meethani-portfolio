"use server";

import { headers } from "next/headers";

export type ContactState = { status: "idle" | "sent" | "error"; message?: string; fieldErrors?: Record<string, string> };

const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_PER_WINDOW;
}

const fallback = "That didn't send. Please email me directly and I'll pick it up from there.";

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "")) return { status: "sent" };

  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const topics = formData.getAll("topics").map(String);

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Add your name so I know who's writing.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Add an email I can reply to.";
  if (topics.length === 0) fieldErrors.topics = "Pick at least one topic.";
  if (message.length > 5000) fieldErrors.message = "Keep it under 5,000 characters.";
  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return { status: "error", message: "Too many messages in a short time. Please try again later." };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  if (!apiKey || !to) return { status: "error", message: fallback };

  const text = [
    `From: ${name}${company ? `, ${company}` : ""} <${email}>`,
    `About: ${topics.join(", ")}`,
    "",
    message || "(no message)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `New enquiry from ${name}: ${topics.join(", ")}`,
        text,
      }),
    });
    if (!res.ok) return { status: "error", message: fallback };
  } catch {
    return { status: "error", message: fallback };
  }
  return { status: "sent" };
}
