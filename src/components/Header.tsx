import Link from "next/link";
import { profile } from "@/content/site";
import { Button } from "./Button";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-[clamp(20px,4vw,64px)] py-4">
        <Link href="/" className="font-semibold leading-none tracking-tight">
          <span className="block text-base">Salman</span>
          <span className="block text-base">Methani</span>
        </Link>
        <NavLinks />
        <Button href={profile.bookingUrl} variant="accent" external>
          Book a call
        </Button>
      </div>
    </header>
  );
}
