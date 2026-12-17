import Link from "next/link";
import { navItems, profile } from "@/content/site";
import { LocalTime } from "./LocalTime";

export function Footer() {
  return (
    <footer className="bg-night py-12 text-sm text-night-soft">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-[clamp(20px,4vw,64px)] md:grid-cols-3">
        <div>
          <p className="font-semibold text-night-text">{profile.name}</p>
          <p>
            Karachi, right now <LocalTime timezone={profile.timezone} />
          </p>
          <p>Replies within 24 hours</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-night-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 md:text-right">
          <li>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-night-text">
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-night-text">
              Instagram ↗
            </a>
          </li>
          <li>© 2026 {profile.name}</li>
        </ul>
      </div>
    </footer>
  );
}
