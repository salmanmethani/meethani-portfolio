import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, lede, children }: Props) {
  return (
    <section className="pb-16 pt-40">
      <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)]">
        <p className="eyebrow mb-6 text-ink-soft">{eyebrow}</p>
        <h1 className="display text-[clamp(56px,9vw,160px)]">{title}</h1>
        {lede ? (
          <p className="mt-8 max-w-2xl text-[clamp(18px,1.6vw,24px)] leading-snug text-ink-soft">{lede}</p>
        ) : null}
        {children ? <div className="mt-10 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
