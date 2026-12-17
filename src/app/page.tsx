import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { LocalTime } from "@/components/LocalTime";
import { SceneIndex } from "@/components/SceneIndex";
import {
  brands,
  journey,
  origin,
  process,
  profile,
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
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to the work
      </a>
      <Header />
      <SceneIndex />

      <main>
        {/* 01 Intro */}
        <section id="intro" className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-32">
          <div className={`${wrap} ${sceneLeft} grid gap-10 pb-16 lg:grid-cols-[1fr_auto] lg:items-end`}>
            <div>
              <p className="eyebrow mb-6 text-ink-soft">
                {profile.role} · {profile.location}
              </p>
              <h1 className="display text-[clamp(64px,9.5vw,170px)]">
                I started
                <br />
                with brands.
                <br />
                <span className="text-signal">Now I design</span>
                <br />
                products.
              </h1>
              <p className="mt-8 max-w-xl text-[clamp(18px,1.6vw,24px)] leading-snug text-ink-soft">
                {profile.role} at {profile.company}. {profile.years} years designing brands,
                campaigns and SaaS products, and building them with no-code and AI.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="#work">See the work ↓</Button>
                <Button href={profile.bookingUrl} variant="outline" external>
                  Book a 30-min call ↗
                </Button>
              </div>
            </div>
            <div
              aria-label="Portrait placeholder"
              className="hidden aspect-[3/4] w-[clamp(220px,22vw,360px)] items-end rounded-[28px] bg-paper-2 p-5 text-xs uppercase tracking-[0.12em] text-ink-soft lg:flex"
            >
              Portrait goes here
            </div>
          </div>
          <a
            href="#origin"
            className="block border-y border-line py-3 text-sm font-semibold uppercase tracking-[0.14em]"
          >
            <span className="flex w-max marquee-track" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className="px-6">
                  Scroll for the story ·
                </span>
              ))}
            </span>
            <span className="sr-only">Scroll for the story</span>
          </a>
        </section>

        {/* 02 Origin (signature scroll scene in Phase 3) */}
        <section id="origin" className="py-32">
          <div className={`${wrap} ${sceneLeft} grid gap-12 lg:grid-cols-2`}>
            <div>
              <p className="eyebrow mb-6 text-signal">2013 · Where it started</p>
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
                  <span className="text-sm font-semibold tabular-nums text-signal">{stop.year}</span>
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
                  <a
                    href={`#work`}
                    className="group flex h-full flex-col rounded-[28px] bg-night-2 p-6 transition-colors hover:bg-signal"
                  >
                    <div className="mb-8 aspect-[4/3] rounded-2xl bg-night-line" aria-hidden="true" />
                    <p className="eyebrow text-signal-on-night group-hover:text-night-text">
                      {project.tag}
                      {project.isProtected ? " · Password protected" : ""}
                    </p>
                    <h3 className="display mt-3 text-5xl">{project.title}</h3>
                    <p className="mt-4 text-night-soft group-hover:text-night-text">{project.summary}</p>
                    <p className="mt-auto pt-8 text-sm font-semibold uppercase tracking-[0.1em]">
                      Read the case study →
                    </p>
                  </a>
                </li>
              ))}
            </ul>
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
                  <p className="eyebrow mt-8 text-signal">{service.name}</p>
                  <p className="mt-2 text-ink-soft">{service.youGet}</p>
                </li>
              ))}
            </ul>
            <ol className="mt-20 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((item, i) => (
                <li key={item.step}>
                  <span className="text-sm font-semibold tabular-nums text-signal">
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
        <section id="next" className="bg-signal py-32 text-paper">
          <div className={`${wrap} ${sceneLeft}`}>
            <p className="eyebrow mb-6 opacity-80">Get in touch</p>
            <h2 className="display text-[clamp(64px,11vw,190px)]">
              Let&apos;s build
              <br />
              the next thing.
            </h2>
            <p className="mt-8 max-w-xl text-[clamp(18px,1.6vw,24px)] leading-snug opacity-90">
              Half an idea is enough. Book a call, message me on WhatsApp or send an email.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={profile.bookingUrl} variant="light" external>
                Book a 30-min call ↗
              </Button>
              <Button href={profile.whatsappUrl} variant="outline" external>
                WhatsApp ↗
              </Button>
              <Button href={`mailto:${profile.email}`} variant="outline">
                {profile.email}
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night py-10 text-sm text-night-soft">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}>
          <p>
            Karachi, right now <LocalTime timezone={profile.timezone} /> · Replies within 24 hours
          </p>
          <ul className="flex gap-6">
            <li>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-night-text">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-night-text">
                Instagram ↗
              </a>
            </li>
          </ul>
          <p>© 2026 {profile.name}</p>
        </div>
      </footer>
    </>
  );
}
