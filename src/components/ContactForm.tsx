"use client";

import { useActionState } from "react";
import { type ContactState, sendMessage } from "@/app/contact/actions";
import { profile } from "@/content/site";

export const contactTopics = [
  "Product design",
  "Branding",
  "No-code website",
  "Campaign design",
  "Full-time role",
  "Something else",
];

const field =
  "mx-1 inline-block min-w-40 border-b-2 border-line bg-transparent px-1 pb-1 outline-none focus:border-signal";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-[28px] bg-paper-2 p-8">
        <p className="display text-5xl">Message sent.</p>
        <p className="mt-4 text-lg text-ink-soft">Thanks. It&apos;s in my inbox and I&apos;ll reply within 24 hours.</p>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};

  return (
    <form action={action} noValidate className="space-y-8">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="text-[clamp(22px,2.2vw,32px)] leading-[1.8]">
        Hi Salman, I&apos;m
        <label htmlFor="name" className="sr-only">
          Your name
        </label>
        <input id="name" name="name" placeholder="your name" required aria-invalid={!!err.name} className={field} />
        from
        <label htmlFor="company" className="sr-only">
          Company (optional)
        </label>
        <input id="company" name="company" placeholder="company (optional)" className={field} />.
      </p>
      {err.name ? <p className="text-sm text-red-700">{err.name}</p> : null}

      <fieldset>
        <legend className="mb-3 text-lg">I&apos;m here about (pick any)</legend>
        <div className="flex flex-wrap gap-2">
          {contactTopics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="checkbox" name="topics" value={t} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-signal">
                {t}
              </span>
            </label>
          ))}
        </div>
        {err.topics ? <p className="mt-2 text-sm text-red-700">{err.topics}</p> : null}
      </fieldset>

      <div>
        <label htmlFor="message" className="mb-2 block text-lg">
          Tell me a little more <span className="text-ink-soft">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded-2xl border border-line bg-transparent p-4 outline-none focus:border-ink"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-lg">
          Your email, so I can reply
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          aria-invalid={!!err.email}
          className="w-full max-w-md rounded-full border border-line bg-transparent px-5 py-3 outline-none focus:border-ink"
        />
        {err.email ? <p className="mt-2 text-sm text-red-700">{err.email}</p> : null}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-paper hover:bg-signal hover:text-ink disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-ink-soft">A few lines is plenty. I read every message myself.</p>
      </div>

      {state.message ? (
        <p role="alert" className="text-sm text-red-700">
          {state.message}{" "}
          <a className="underline" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
      ) : null}
    </form>
  );
}
