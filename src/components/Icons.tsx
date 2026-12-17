// Small inline icons, drawn to a 24px grid.
type P = { className?: string };

export function StarMark({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 1.5c.9 7.6 4.9 11.6 12.5 12.5v2c-7.6.9-11.6 4.9-12.5 12.5h-2c-.9-7.6-4.9-11.6-12.5-12.5v-2C9.1 13.1 13.1 9.1 14 1.5h2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h2.9v1.7c.5-.9 1.7-2 3.6-2 3.4 0 4.5 2.1 4.5 5.3V21h-3v-6.3c0-1.6-.3-3-2.1-3-1.8 0-2.4 1.3-2.4 3V21H9V9Z" />
    </svg>
  );
}

export function ArrowDown({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 4v15m0 0-6-6m6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
