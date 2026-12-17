import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "accent";
  external?: boolean;
};

const styles = {
  solid: "bg-ink text-paper hover:bg-signal hover:text-ink",
  outline: "border border-current hover:bg-ink hover:text-paper hover:border-ink",
  accent: "bg-signal text-ink hover:bg-ink hover:text-paper",
  light: "bg-night-text text-night hover:bg-signal hover:text-ink",
};

const base =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal";

export function Button({ href, children, variant = "solid", external }: Props) {
  const className = `${base} ${styles[variant]}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={className}
    >
      {children}
    </a>
  );
}
