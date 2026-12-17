"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "@/content/site";
import { InstagramIcon, LinkedInIcon, StarMark } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Close the menu after navigating to another page.
  if (open && openedAt !== null && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    setOpen((o) => !o);
    setOpenedAt(pathname);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !open ? "bg-paper/85 backdrop-blur" : ""
        }`}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-[clamp(20px,4vw,64px)] py-4">
          <Link href="/" className="flex items-center gap-2.5 justify-self-start" aria-label="Salman Methani, home">
            <StarMark className="h-8 w-8 text-signal" />
            <span className="leading-none">
              <span className={`block text-[15px] font-extrabold uppercase tracking-tight ${open ? "text-night-text" : ""}`}>
                Salman Methani
              </span>
              <span className={`mt-1 block text-xs font-semibold ${open ? "text-night-soft" : "text-ink-soft"}`}>
                Product Designer
              </span>
            </span>
          </Link>

          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={toggle}
            className="group grid h-12 w-12 place-items-center rounded-[4px] border border-line bg-paper shadow-[0_6px_20px_rgb(35_34_32/0.08)] transition-colors hover:border-ink"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-[2px] w-5 bg-ink transition-transform duration-300 ${
                  open ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-[2px] w-5 bg-ink transition-transform duration-300 ${
                  open ? "top-[5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>

          <div className="flex items-center gap-4 justify-self-end">
            <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={`hidden sm:block ${open ? "text-night-soft hover:text-night-text" : "text-ink-soft hover:text-ink"}`}>
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`hidden sm:block ${open ? "text-night-soft hover:text-night-text" : "text-ink-soft hover:text-ink"}`}>
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
            <a
              href={profile.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-[4px] bg-signal px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper md:inline-flex"
            >
              Book a call
            </a>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-40 bg-night text-night-text"
      >
        <div className="mx-auto flex h-full max-w-[1600px] flex-col justify-between px-[clamp(20px,4vw,64px)] pb-10 pt-32">
          <nav aria-label="Main">
            <ol className="space-y-1">
              {[{ href: "/", label: "Home" }, ...navItems].map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="menu-item" style={{ animationDelay: `${60 + i * 50}ms` }}>
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline gap-6"
                    >
                      <span className="w-8 text-sm tabular-nums text-night-soft">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`display text-[clamp(48px,8vw,120px)] transition-colors group-hover:text-signal-on-night ${
                          active ? "text-signal-on-night" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-night-line pt-6 text-sm text-night-soft">
            <a href={`mailto:${profile.email}`} className="hover:text-night-text">
              {profile.email}
            </a>
            <div className="flex gap-6">
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-night-text">
                LinkedIn ↗
              </a>
              <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-night-text">
                Instagram ↗
              </a>
              <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-signal-on-night hover:text-night-text">
                Book a call ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
