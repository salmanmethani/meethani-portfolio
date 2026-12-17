"use client";

import { useEffect, useState } from "react";
import { scenes } from "@/content/site";

// Fixed list of homepage scenes; highlights the one in view.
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
    <nav
      aria-label="Scenes"
      className="fixed left-[clamp(20px,4vw,64px)] top-1/2 z-40 hidden -translate-y-1/2 mix-blend-difference xl:block"
    >
      <ol className="space-y-2 text-xs font-medium uppercase tracking-[0.12em] text-white">
        {scenes.map((scene, i) => (
          <li key={scene.id}>
            <a
              href={`#${scene.id}`}
              aria-current={active === scene.id ? "true" : undefined}
              className={`flex items-center gap-3 transition-opacity duration-300 ${
                active === scene.id ? "opacity-100" : "opacity-40 hover:opacity-80"
              }`}
            >
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span
                className={`h-px bg-current transition-all duration-300 ${
                  active === scene.id ? "w-8" : "w-3"
                }`}
              />
              <span className={active === scene.id ? "" : "sr-only"}>{scene.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
