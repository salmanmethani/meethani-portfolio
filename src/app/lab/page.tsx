import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHero } from "@/components/PageHero";
import { labItems } from "@/content/site";

export const metadata: Metadata = {
  title: "Lab",
  description: "Templates, GitHub projects and automation guides by Salman Methani.",
};

export default function LabPage() {
  return (
    <main>
      <PageHero
        eyebrow="Lab"
        title="Things I make on the side."
        lede="Templates, small tools and guides from outside client work. New ones show up here first."
      />
      <section className="pb-32">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <ul className="grid gap-6 md:grid-cols-3">
            {labItems.map((item) => (
              <li key={item.kind} className="flex min-h-72 flex-col rounded-[28px] border border-dashed border-line p-8">
                <p className="eyebrow text-signal-ink">{item.kind}</p>
                <p className="mt-4 text-lg">{item.text}</p>
                <p className="mt-auto pt-8 text-sm text-ink-soft">Coming soon</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCta />
    </main>
  );
}
