import { socialLinks, type SocialNetwork } from "@/lib/social";
import "./social-links.css";

function Icon({ network }: { network: SocialNetwork }) {
  switch (network) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.55h.05c.53-1 1.83-1.85 3.77-1.85 4.03 0 4.78 2.47 4.78 5.68V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4V9.75Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M13.9 21.5v-8.2h2.77l.42-3.22H13.9V8.03c0-.93.26-1.57 1.6-1.57h1.7V3.58a22.6 22.6 0 0 0-2.48-.13c-2.46 0-4.14 1.5-4.14 4.25v2.38H7.8v3.22h2.78v8.2h3.32Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
          <circle cx="12" cy="12" r="3.9" />
          <circle
            cx="17.2"
            cy="6.8"
            r="0.6"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fillRule="evenodd"
            d="M21.58 7.19a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.5 2.5 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.5 2.5 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M16.6 2.5h-3.3v12.8a2.8 2.8 0 1 1-2.04-2.7V9.25a6.15 6.15 0 1 0 5.34 6.1V8.9a7.5 7.5 0 0 0 4.3 1.36V6.97A4.3 4.3 0 0 1 16.6 2.67V2.5Z" />
        </svg>
      );
  }
}

/** Round icon links to Darasoft's social profiles. */
export function SocialLinks({
  label,
  tone = "light",
  className = "",
}: {
  /** Accessible name of the list, already translated. */
  label: string;
  /** "light" on pale backgrounds, "dark" on the footer and mobile menu. */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <ul
      className={`socialLinks socialLinks-${tone} ${className}`.trim()}
      aria-label={label}
    >
      {socialLinks.map((link) => (
        <li key={link.network}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener"
            aria-label={link.name}
            title={link.name}
          >
            <Icon network={link.network} />
          </a>
        </li>
      ))}
    </ul>
  );
}
