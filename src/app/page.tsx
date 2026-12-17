import { Button } from "@/components/Button";
import { ClosingCta } from "@/components/ClosingCta";
import { HeroTiles } from "@/components/HeroTiles";
import { ScrollBadge } from "@/components/ScrollBadge";
import Link from "next/link";
import { SceneIndex } from "@/components/SceneIndex";
import {
  brands,
  journey,
  origin,
  process,
  profile,
  accentClasses,
  projects,
  services,
  stats,
  testimonials,
} from "@/content/site";

const wrap = "mx-auto w-full max-w-[1600px] px-[clamp(20px,4vw,64px)]";
const sceneLeft = "xl:pl-48";

export default function Home() {
  return (
    <>
      <SceneIndex />

      <main>
        {/* 01 Intro */}
        <section id="intro" className="relative flex flex-col overflow-hidden pt-28 lg:min-h-svh">
          <div className={`${wrap} relative z-10`}>
            <h1 className="display hero-title text-[clamp(56px,11.2vw,200px)] leading-[0.86]">
              <span className="line"><span>I started with</span></span>
              <span className="line"><span>brands. Now I</span></span>
              <span className="line">
                <span>
                  design <span className="text-signal">products.</span>
                </span>
              </span>
            </h1>
          </div>

          <div className={`${wrap} relative z-10 mt-12 pb-12 lg:mt-auto lg:pt-10`}>
            <div className="hero-fade max-w-xl" style={{ animationDelay: "550ms" }}>
              <p className="text-[clamp(17px,1.4vw,22px)] leading-snug text-ink-soft">
                {profile.role} at {profile.company}, based in {profile.location}. {profile.years} years designing
                brands, campaigns and SaaS products.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#work" variant="accent">
                  See the work ↓
                </Button>
                <Button href={profile.bookingUrl} variant="outline" external>
                  Book a call ↗
                </Button>
              </div>
            </div>
          </div>

          {/* Floating project tiles and the scroll badge, between the copy and the portrait */}
          <div className="absolute bottom-[120px] left-[42%] z-10 hidden lg:block">
            <HeroTiles />
          </div>
          <div className="hero-fade absolute bottom-10 left-[64%] z-20 hidden lg:block" style={{ animationDelay: "900ms" }}>
            <ScrollBadge href="#origin" />
          </div>

          {/* Portrait slot: replace with a transparent cut-out PNG at public/portrait.png */}
          <div
            aria-hidden="true"
            className="hero-portrait pointer-events-none absolute bottom-0 right-[clamp(20px,4vw,64px)] hidden h-[64svh] w-[min(32vw,500px)] lg:block"
          >
            <svg viewBox="0 0 400 520" className="h-full w-full text-paper-2" preserveAspectRatio="xMidYMax meet">
              <circle cx="210" cy="150" r="92" fill="currentColor" />
              <path d="M40 520c0-150 70-250 170-250s170 100 170 250Z" fill="currentColor" />
              <text x="210" y="420" textAnchor="middle" fontSize="13" fontWeight="600" letterSpacing="2" fill="rgb(35 34 32 / 0.45)">
                YOUR PORTRAIT HERE
              </text>
            </svg>
          </div>
        </section>

        {/* 02 Origin (signature scroll scene in Phase 3) */}
        <section id="origin" className="py-32">
          <div className={`${wrap} ${sceneLeft} grid gap-12 lg:grid-cols-2`}>
            <div>
              <p className="eyebrow mb-6 text-signal-ink">2013 · Where it started</p>
              <h2 className="display text-[clamp(56px,9vw,150px)]">{origin.heading}</h2>
              <ul className="mt-10 flex flex-wrap gap-2">
                {origin.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-line px-4 py-2 text-sm font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8 self-end text-[clamp(18px,1.6vw,24px)] leading-snug">
              <p className="text-ink-soft">{origin.intro}</p>
              <p>{origin.turn}</p>
            </div>
          </div>
        </section>

        {/* 03 Journey (pinned horizontal timeline in Phase 3) */}
        <section id="journey" className="border-t border-line py-32">
          <div className={`${wrap} ${sceneLeft}`}>
            <p className="eyebrow mb-6 text-ink-soft">Journey</p>
            <h2 className="display mb-16 text-[clamp(44px,6vw,96px)]">Then I crossed into product.</h2>
            <ol className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {journey.map((stop) => (
                <li key={stop.year} className="flex min-h-64 flex-col justify-between bg-paper p-8">
                  <span className="text-sm font-semibold tabular-nums text-signal-ink">{stop.year}</span>
                  <div>
                    <p className="display text-[clamp(56px,6vw,104px)]">{stop.word}</p>
                    <p className="mt-3 text-sm text-ink-soft">
                      {stop.role}, {stop.org}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 Proof */}
        <section id="proof" className="bg-paper-2 py-24">
          <div className={`${wrap} ${sceneLeft}`}>
            <p className="eyebrow mb-10 text-ink-soft">Teams I&apos;ve designed with</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {brands.map((brand) => (
                <li key={brand} className="display text-[clamp(32px,4vw,64px)] text-ink/80">
                  {brand}
                </li>
              ))}
            </ul>
            <dl className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-sm text-ink-soft">{stat.label}</dt>
                  <dd className="display text-[clamp(64px,7vw,120px)]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 05 Selected work (pinned carousel in Phase 3) */}
        <section id="work" className="bg-night py-32 text-night-text">
          <div className={`${wrap} ${sceneLeft}`}>
            <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-night-line pb-6">
              <div>
                <p className="eyebrow mb-6 text-night-soft">Selected work</p>
                <h2 className="display text-[clamp(44px,6vw,96px)]">Work I&apos;d show you first.</h2>
              </div>
              <p className="display text-4xl tabular-nums">
                <span className="text-signal-on-night">01</span> / {String(projects.length).padStart(2, "0")}
              </p>
            </div>
            <ul className="grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group flex h-full flex-col rounded-[28px] bg-night-2 p-6 transition-colors hover:bg-[#3a3834]"
                  >
                    <div className={`mb-8 aspect-[4/3] rounded-2xl transition-transform duration-500 group-hover:scale-[0.98] ${accentClasses[project.accent]}`} aria-hidden="true" />
                    <p className="eyebrow text-signal-on-night">
                      {project.tag}
                      {project.isProtected ? " · Password protected" : ""}
                    </p>
                    <h3 className="display mt-3 text-5xl">{project.title}</h3>
                    <p className="mt-4 text-night-soft group-hover:text-night-text">{project.summary}</p>
                    <p className="mt-auto pt-8 text-sm font-semibold uppercase tracking-[0.1em]">
                      Read the case study →
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Button href="/work" variant="light">
                All work →
              </Button>
            </div>
          </div>
        </section>

        {/* 06 Services and process */}
        <section id="services" className="py-32">
          <div className={`${wrap} ${sceneLeft}`}>
            <p className="eyebrow mb-6 text-ink-soft">How I can help</p>
            <h2 className="display mb-16 text-[clamp(44px,6vw,96px)]">Which one sounds like you?</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {services.map((service) => (
                <li key={service.name} className="rounded-[28px] border border-line p-8">
                  <p className="text-[clamp(22px,2vw,30px)] font-semibold leading-tight">
                    &ldquo;{service.problem}&rdquo;
                  </p>
                  <p className="eyebrow mt-8 text-signal-ink">{service.name}</p>
                  <p className="mt-2 text-ink-soft">{service.youGet}</p>
                </li>
              ))}
            </ul>
            <ol className="mt-20 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((item, i) => (
                <li key={item.step}>
                  <span className="text-sm font-semibold tabular-nums text-signal-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="display mt-2 text-4xl">{item.step}</p>
                  <p className="mt-2 text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 07 Testimonials */}
        <section id="words" className="bg-night py-32 text-night-text">
          <div className={`${wrap} ${sceneLeft}`}>
            <p className="eyebrow mb-6 text-night-soft">What people say</p>
            <h2 className="display mb-16 text-[clamp(44px,6vw,96px)]">Don&apos;t take my word for it.</h2>
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.name} className="flex flex-col rounded-[28px] bg-night-2 p-8">
                  <blockquote className="text-[clamp(20px,1.6vw,26px)] font-medium leading-snug">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="mt-auto pt-8 text-sm">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-night-soft">{t.title}</p>
                    <p className="text-night-soft">{t.relation}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Button href={profile.recommendationsUrl} variant="light" external>
                Read them on LinkedIn ↗
              </Button>
            </div>
          </div>
        </section>

        {/* 08 Closing CTA */}
        <ClosingCta id="next" indent />
      </main>

    </>
  );
}
