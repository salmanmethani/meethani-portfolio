"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { accentClasses, projects } from "@/content/site";

// Small floating project tiles that drift with the pointer (desktop only).
const placements = [
  { left: "0%", top: "0%", depth: 18, rotate: -3 },
  { left: "44%", top: "52%", depth: 30, rotate: 2 },
];

export function HeroTiles() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={root} className="relative h-48 w-72">
      {projects.slice(0, 2).map((project, i) => {
        const p = placements[i];
        return (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="hero-tile group absolute block w-36"
            style={
              {
                left: p.left,
                top: p.top,
                "--depth": p.depth,
                "--rot": `${p.rotate}deg`,
                animationDelay: `${700 + i * 150}ms`,
              } as React.CSSProperties
            }
          >
            <span
              className={`flex aspect-[4/3] items-end p-3 shadow-[0_20px_50px_rgb(35_34_32/0.18)] transition-transform duration-300 group-hover:scale-105 ${accentClasses[project.accent]}`}
            >
              <span className="display text-xl leading-none">{project.title}</span>
            </span>
            <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft opacity-0 transition-opacity group-hover:opacity-100">
              View case study →
            </span>
          </Link>
        );
      })}
    </div>
  );
}
