import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  external?: boolean;
};

const styles = {
  solid: "bg-signal text-paper hover:bg-ink",
  outline: "border border-current hover:bg-ink hover:text-paper hover:border-ink",
  light: "bg-night-text text-night hover:bg-signal hover:text-paper",
};

export function Button({ href, children, variant = "solid", external }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
