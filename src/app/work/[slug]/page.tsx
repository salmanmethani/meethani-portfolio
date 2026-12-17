import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClosingCta } from "@/components/ClosingCta";
import { ProtectedContent } from "@/components/ProtectedContent";
import { type Project, accentClasses, projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

function CaseBody({ project }: { project: Project }) {
  return (
    <div className="space-y-20">
      <section>
        <h2 className="eyebrow mb-4 text-signal-ink">The problem</h2>
        <p className="text-[clamp(20px,1.8vw,28px)] leading-snug">{project.problem}</p>
      </section>
      <section>
        <h2 className="eyebrow mb-4 text-signal-ink">Key decisions</h2>
        <ol className="space-y-4">
          {project.decisions.map((d, i) => (
            <li key={d} className="flex gap-6 border-t border-line pt-4 text-lg">
              <span className="font-semibold tabular-nums text-signal-ink">{String(i + 1).padStart(2, "0")}</span>
              <span>{d}</span>
            </li>
          ))}
        </ol>
      </section>
      <div className="grid gap-4 md:grid-cols-2" aria-hidden="true">
        <div className="aspect-[4/3] rounded-[28px] bg-paper-2" />
        <div className="aspect-[4/3] rounded-[28px] bg-paper-2" />
      </div>
      <section>
        <h2 className="eyebrow mb-4 text-signal-ink">Outcome</h2>
        <p className="text-lg">{project.outcome}</p>
      </section>
      <section>
        <h2 className="eyebrow mb-4 text-signal-ink">What I learned</h2>
        <p className="text-lg">{project.learned}</p>
      </section>
    </div>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main>
      <section className="pb-16 pt-40">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <p className="eyebrow mb-6 text-ink-soft">
            Case study · {project.tag}
          </p>
          <h1 className="display text-[clamp(56px,9vw,160px)]">{project.title}</h1>
          <p className="mt-8 max-w-2xl text-[clamp(18px,1.6vw,24px)] leading-snug text-ink-soft">
            {project.summary}
          </p>
          <dl className="mt-12 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-ink-soft">Role</dt>
              <dd className="mt-1 font-medium">{project.role}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Team</dt>
              <dd className="mt-1 font-medium">{project.team}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Year</dt>
              <dd className="mt-1 font-medium">{project.year}</dd>
            </div>
          </dl>
        </div>
      </section>
      <div className="mx-auto mb-20 max-w-[1600px] px-[clamp(20px,4vw,64px)]">
        <div className={`aspect-[16/9] rounded-[28px] ${accentClasses[project.accent]}`} aria-hidden="true" />
      </div>
      <div className="mx-auto max-w-3xl px-[clamp(20px,4vw,64px)] pb-32">
        {project.isProtected ? (
          <Suspense fallback={<p className="text-ink-soft">Checking access…</p>}>
            <ProtectedContent slug={project.slug}>
              <CaseBody project={project} />
            </ProtectedContent>
          </Suspense>
        ) : (
          <CaseBody project={project} />
        )}
      </div>
      <ClosingCta />
    </main>
  );
}
