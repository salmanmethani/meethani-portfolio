import { profile } from "@/content/site";
import { Button } from "./Button";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#journey", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#next", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-[clamp(20px,4vw,64px)] py-4">
        <a href="#intro" className="leading-none font-semibold tracking-tight">
          <span className="block text-base">Salman</span>
          <span className="block text-base">Methani</span>
        </a>
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full border border-line bg-paper/80 px-2 py-1.5 backdrop-blur md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium hover:bg-ink hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button href={profile.bookingUrl} external>
          Book a call
        </Button>
      </div>
    </header>
  );
}
