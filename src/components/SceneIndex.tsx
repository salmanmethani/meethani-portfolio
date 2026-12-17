"use client";

import { useEffect, useState } from "react";
import { scenes } from "@/content/site";

// Dots on the left edge, one per homepage scene; the current one fills in.
export function SceneIndex() {
  const [active, setActive] = useState<string>(scenes[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const scene of scenes) {
      const el = document.getElementById(scene.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Scenes" className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <ol className="flex flex-col gap-4">
        {scenes.map((scene) => {
          const on = active === scene.id;
          return (
            <li key={scene.id}>
              <a
                href={`#${scene.id}`}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-3"
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                    on ? "scale-110 border-signal bg-signal" : "border-ink/40 bg-paper group-hover:border-ink"
                  }`}
                />
                <span className="pointer-events-none rounded-[4px] bg-ink px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {scene.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
