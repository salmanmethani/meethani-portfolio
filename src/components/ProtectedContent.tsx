import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { accessCookieName, accessToken } from "@/lib/case-access";
import { UnlockForm } from "./UnlockForm";

export async function ProtectedContent({ slug, children }: { slug: string; children: ReactNode }) {
  const expected = process.env.CASE_STUDY_PASSWORD;
  const cookie = (await cookies()).get(accessCookieName)?.value;
  if (expected && cookie === (await accessToken(expected))) {
    return <>{children}</>;
  }
  return <UnlockForm slug={slug} />;
}
