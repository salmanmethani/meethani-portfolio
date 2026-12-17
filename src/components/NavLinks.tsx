"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/content/site";


export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="hidden items-center gap-1 rounded-full border border-line bg-paper/80 px-2 py-1.5 backdrop-blur md:flex"
    >
      {navItems.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active ? "bg-ink text-paper" : "hover:bg-ink hover:text-paper"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
