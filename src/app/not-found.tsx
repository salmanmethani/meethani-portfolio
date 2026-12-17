import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70svh] items-end pb-24 pt-40">
      <div className="mx-auto w-full max-w-[1600px] px-[clamp(20px,4vw,64px)]">
        <p className="eyebrow mb-6 text-ink-soft">404</p>
        <h1 className="display text-[clamp(56px,9vw,160px)]">This page doesn&apos;t exist.</h1>
        <div className="mt-10 flex gap-3">
          <Button href="/">Go home</Button>
          <Button href="/work" variant="outline">
            See the work
          </Button>
        </div>
      </div>
    </main>
  );
}
