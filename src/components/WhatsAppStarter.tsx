"use client";

import { useState } from "react";
import { profile } from "@/content/site";

const starters: Record<string, string> = {
  "A project": "Hi Salman, I have a project I'd like to talk about.",
  "A role": "Hi Salman, I'm hiring for a design role and wanted to reach out.",
  "Career advice": "Hi Salman, I'd love some advice on my design career.",
  "Just saying hi": "Hi Salman, just wanted to say hi.",
};

export function WhatsAppStarter() {
  const [topic, setTopic] = useState("A project");
  const [text, setText] = useState(starters["A project"]);

  return (
    <div className="space-y-4">
      <div role="group" aria-label="It's about" className="flex flex-wrap gap-2">
        {Object.keys(starters).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => {
              setTopic(t);
              setText(starters[t]);
            }}
            className={`rounded-full border px-4 py-2 text-sm font-medium ${
              topic === t ? "border-night-text bg-night-text text-night" : "border-night-line hover:border-night-text"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <label htmlFor="wa-text" className="block text-sm text-night-soft">
        Your first message
      </label>
      <textarea
        id="wa-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="w-full rounded-2xl border border-night-line bg-transparent p-4 outline-none focus:border-night-text"
      />
      <a
        href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex rounded-full bg-night-text px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-night hover:bg-signal hover:text-paper"
      >
        Open WhatsApp ↗
      </a>
    </div>
  );
}
