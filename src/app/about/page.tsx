import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHero } from "@/components/PageHero";
import { about, journey, profile, testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Salman Methani: 13 years from brand and campaign design to product design at DigitalOcean (Cloudways).",
};

export default function AboutPage() {
  const lead = testimonials[1];
  return (
    <main>
      <PageHero eyebrow="About" title={<>I made things look good.<br />Then I made them work.</>} lede={about.intro}>
        <Button href="/work">See the work</Button>
        <Button href={profile.bookingUrl} variant="outline" external>
          Book a call ↗
        </Button>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-[clamp(20px,4vw,64px)] lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-night">
            <Image
              src="/images/about-portrait.webp"
              alt="Portrait of Salman Methani in a dark crew-neck, studio light"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <div className="space-y-6 text-[clamp(18px,1.5vw,22px)] leading-relaxed">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-12 divide-y divide-line border-y border-line">
              {about.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[140px_1fr] gap-4 py-4">
                  <dt className="text-sm text-ink-soft">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <p className="eyebrow mb-8 text-ink-soft">Off the clock</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              { src: "/images/about-city.webp", alt: "Salman sitting on a railing in the city" },
              { src: "/images/about-studio.webp", alt: "Salman in a cap, black and white studio portrait" },
              { src: "/images/about-silhouette.webp", alt: "Salman in profile, rim-lit silhouette" },
            ].map((photo) => (
              <li key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-paper-2">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <h2 className="display mb-12 text-[clamp(44px,6vw,96px)]">Career</h2>
          <ol className="divide-y divide-line border-y border-line">
            {journey.map((stop) => (
              <li key={stop.year} className="grid gap-2 py-6 sm:grid-cols-[120px_1fr_1fr] sm:items-baseline">
                <span className="font-semibold tabular-nums text-signal-ink">{stop.year}</span>
                <span className="display text-4xl">{stop.role}</span>
                <span className="text-ink-soft sm:text-right">{stop.org}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-night py-24 text-night-text">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <blockquote className="display max-w-5xl text-[clamp(40px,5vw,80px)]">&ldquo;{lead.quote}&rdquo;</blockquote>
          <p className="mt-6 text-night-soft">
            {lead.name}, {lead.relation}
          </p>
        </div>
      </section>

      <ClosingCta />
    </main>
  );
}
