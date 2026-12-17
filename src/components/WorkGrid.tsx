"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/site";

const filters = ["All", "Product", "Campaign", "Web"] as const;
type Filter = (typeof filters)[number];

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.tag === filter);

  return (
    <>
      <div role="group" aria-label="Filter the work" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.tag === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                filter === f ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              {f} <span className="tabular-nums opacity-60">{count}</span>
            </button>
          );
        })}
      </div>
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="group flex h-full flex-col rounded-[28px] border border-line p-6 transition-colors hover:border-ink"
            >
              <div className="mb-8 aspect-[4/3] rounded-2xl bg-paper-2" aria-hidden="true" />
              <p className="eyebrow text-signal">
                {project.tag} · {project.year}
                {project.isProtected ? " · Password protected" : ""}
              </p>
              <h2 className="display mt-3 text-5xl">{project.title}</h2>
              <p className="mt-4 text-ink-soft">{project.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="text-ink-soft">Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Team</dt>
                  <dd>{project.team}</dd>
                </div>
              </dl>
              <p className="mt-auto pt-8 text-sm font-semibold uppercase tracking-[0.1em] group-hover:text-signal">
                Read the case study →
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
