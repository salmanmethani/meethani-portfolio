import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { LocalTime } from "@/components/LocalTime";
import { PageHero } from "@/components/PageHero";
import { WhatsAppStarter } from "@/components/WhatsAppStarter";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a 30-minute call with Salman Methani, send a message or start a WhatsApp chat.",
};

const callAgenda = [
  { who: "You", what: "What you're building, or who you're hiring." },
  { who: "Me", what: "Where I can help, and how I'd start." },
  { who: "Both", what: "A clear next step, whichever way it goes." },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title={<>Have something<br />in mind?</>}
        lede="Building something new, hiring for a role, or looking for a design partner? Pick whichever way suits you."
      />

      {/* Route 1: book a call */}
      <section id="call" className="pb-16">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <div className="grid gap-10 rounded-[28px] bg-signal p-[clamp(28px,4vw,56px)] text-paper lg:grid-cols-2">
            <div>
              <p className="eyebrow opacity-80">01 · Call, 30 minutes on video</p>
              <h2 className="display mt-4 text-[clamp(44px,5vw,80px)]">Book a call.</h2>
              <p className="mt-4 max-w-md opacity-90">Open slots show in your own time zone.</p>
              <div className="mt-8">
                <Button href={profile.bookingUrl} variant="light" external>
                  Pick a time ↗
                </Button>
              </div>
            </div>
            <dl className="space-y-6 self-end">
              {callAgenda.map((row) => (
                <div key={row.who} className="grid grid-cols-[80px_1fr] gap-4 border-t border-paper/30 pt-4">
                  <dt className="font-semibold">{row.who}</dt>
                  <dd className="opacity-90">{row.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Route 2: write */}
      <section id="write" className="pb-16">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-[clamp(20px,4vw,64px)] lg:grid-cols-[1fr_2fr] [&>*]:min-w-0">
          <div>
            <p className="eyebrow text-signal">02 · Write, two minutes</p>
            <h2 className="display mt-4 text-[clamp(44px,5vw,80px)]">Send a message.</h2>
            <p className="mt-4 text-ink-soft">Half an idea is enough. Working it out together is part of the job.</p>
            <dl className="mt-10 space-y-4 text-sm">
              <div>
                <dt className="text-ink-soft">Email</dt>
                <dd>
                  <a className="underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-soft">Right now in Karachi</dt>
                <dd>
                  <LocalTime timezone={profile.timezone} />
                </dd>
              </div>
              <div>
                <dt className="text-ink-soft">Replies</dt>
                <dd>Usually within 24 hours</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-[28px] border border-line p-[clamp(24px,3vw,48px)]">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Route 3: WhatsApp */}
      <section id="whatsapp" className="bg-night py-24 text-night-text">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-[clamp(20px,4vw,64px)] lg:grid-cols-[1fr_2fr] [&>*]:min-w-0">
          <div>
            <p className="eyebrow text-night-soft">03 · Quick question</p>
            <h2 className="display mt-4 text-[clamp(44px,5vw,80px)]">Skip the form.</h2>
            <p className="mt-4 text-night-soft">Pick a topic, tweak the first line if you like, and it opens in WhatsApp.</p>
          </div>
          <WhatsAppStarter />
        </div>
      </section>
    </main>
  );
}
