import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHero } from "@/components/PageHero";
import { faq, process, profile, services } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Product design, branding, no-code websites and campaign design by Salman Methani.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title={<>Design that<br />ships.</>}
        lede="Pick the sentence closest to your problem. I'll design it, and often build it too."
      >
        <Button href={profile.bookingUrl} external>
          Book a 30-min call ↗
        </Button>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <nav aria-label="Services" className="mb-12 flex flex-wrap gap-2">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-ink"
              >
                {s.problem}
              </a>
            ))}
          </nav>
          <ul className="divide-y divide-line border-y border-line">
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className="grid scroll-mt-28 gap-6 py-12 lg:grid-cols-[80px_1fr_1fr]">
                <span className="font-semibold tabular-nums text-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-[clamp(24px,2.4vw,36px)] font-semibold leading-tight">&ldquo;{s.problem}&rdquo;</p>
                  <h2 className="display mt-4 text-5xl">{s.name}</h2>
                </div>
                <div className="self-end">
                  <p className="eyebrow text-ink-soft">You get</p>
                  <p className="mt-2 text-lg">{s.youGet}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2 py-24">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <h2 className="display mb-12 text-[clamp(44px,6vw,96px)]">How it works</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, i) => (
              <li key={item.step} className="border-t border-ink pt-6">
                <span className="text-sm font-semibold tabular-nums text-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                <p className="display mt-2 text-4xl">{item.step}</p>
                <p className="mt-2 text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-3xl px-[clamp(20px,4vw,64px)]">
          <h2 className="display mb-10 text-[clamp(44px,6vw,96px)]">Questions</h2>
          <div className="divide-y divide-line border-y border-line">
            {faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {item.q}
                  <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </main>
  );
}
