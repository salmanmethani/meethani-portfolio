import type { Metadata } from "next";
import { ClosingCta } from "@/components/ClosingCta";
import { PageHero } from "@/components/PageHero";
import { WorkGrid } from "@/components/WorkGrid";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Product, campaign and web projects by Salman Methani, including the Cloudways platform.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHero
        eyebrow="Selected work"
        title="Work."
        lede="Product design for a cloud platform, campaigns that launched it, and websites built end to end. Each one shows the problem, my role and the outcome."
      />
      <section className="pb-32">
        <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
          <WorkGrid projects={projects} />
        </div>
      </section>
      <ClosingCta />
    </main>
  );
}
