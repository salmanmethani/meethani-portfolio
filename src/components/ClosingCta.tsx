import { profile } from "@/content/site";
import { Button } from "./Button";

export function ClosingCta({ id, indent }: { id?: string; indent?: boolean }) {
  return (
    <section id={id} className="bg-signal py-32 text-paper">
      <div className={`mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)] ${indent ? "xl:pl-48" : ""}`}>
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
          <Button href="/contact" variant="outline">
            Other ways to reach me
          </Button>
        </div>
      </div>
    </section>
  );
}
