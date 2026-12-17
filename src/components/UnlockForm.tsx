"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { type UnlockState, unlockCaseStudy } from "@/app/work/actions";
import { profile } from "@/content/site";

export function UnlockForm({ slug }: { slug: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlockCaseStudy, {});
  const submitted = useRef(false);

  useEffect(() => {
    if (submitted.current && !pending && !state.error) router.refresh();
  }, [pending, state, router]);

  return (
    <div className="rounded-[28px] border border-line p-8">
      <p className="eyebrow mb-3 text-signal-ink">Password protected</p>
      <p className="text-lg">
        This case study covers work under NDA. Enter the password I shared with you, or{" "}
        <a className="underline" href={`mailto:${profile.email}?subject=Access to ${slug}`}>
          ask me for access
        </a>
        .
      </p>
      <form
        action={action}
        onSubmit={() => {
          submitted.current = true;
        }}
        className="mt-6 flex flex-wrap gap-3"
      >
        <label htmlFor="password" className="sr-only">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="off"
          className="min-w-64 flex-1 rounded-full border border-line bg-paper px-5 py-3 outline-none focus:border-ink"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-paper hover:bg-signal hover:text-ink disabled:opacity-60"
        >
          {pending ? "Checking…" : "Unlock case study"}
        </button>
      </form>
      {state.error ? (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}
    </div>
  );
}
