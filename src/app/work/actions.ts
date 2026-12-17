"use server";

import { cookies } from "next/headers";
import { accessCookieName, accessToken } from "@/lib/case-access";

export type UnlockState = { error?: string };

export async function unlockCaseStudy(_prev: UnlockState, formData: FormData): Promise<UnlockState> {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.CASE_STUDY_PASSWORD;
  if (!expected) {
    return { error: "Protected case studies aren't set up yet. Please email me for access." };
  }
  if (password !== expected) {
    return { error: "That password didn't work. Check it and try again, or ask me for access." };
  }
  (await cookies()).set(accessCookieName, await accessToken(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/work",
    maxAge: 60 * 60 * 24 * 30,
  });
  return {};
}
