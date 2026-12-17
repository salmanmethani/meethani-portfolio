import { ArrowDown } from "./Icons";

// Circular "scroll for the story" badge; the ring of text rotates slowly.
export function ScrollBadge({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a href={href} aria-label="Scroll for the story" className={`group relative block h-36 w-36 ${className}`}>
      <svg viewBox="0 0 160 160" className="badge-spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-ring" d="M80 80m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0" />
        </defs>
        <circle cx="80" cy="80" r="78" fill="none" stroke="currentColor" strokeOpacity="0.25" />
        <text fontSize="11.5" fontWeight="700" fill="currentColor">
          <textPath href="#badge-ring" textLength="384" lengthAdjust="spacing">SCROLL FOR THE STORY · SCROLL FOR THE STORY ·</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full bg-signal text-ink transition-transform duration-300 group-hover:scale-110">
        <ArrowDown className="h-6 w-6" />
      </span>
    </a>
  );
}
