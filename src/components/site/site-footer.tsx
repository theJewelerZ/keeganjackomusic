import Link from "next/link";
import { siteNavItems } from "./site-nav";

const socialPlaceholders = [
  "Facebook",
  "Instagram",
  "YouTube",
  "Spotify",
  "Apple Music",
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-blacktop/60">
      <div className="kjm-container-wide grid gap-10 py-12 lg:grid-cols-[1.1fr_0.8fr_1fr]">
        <div>
          <p className="kjm-eyebrow mb-4">Official artist platform</p>
          <p className="font-heading text-4xl font-black uppercase tracking-[var(--tracking-heading)]">
            Keegan Jacko Music
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-text-muted">
            Road-tested country with a rock edge.
          </p>
          <p className="mt-8 text-xs uppercase tracking-[0.12em] text-text-muted">
            Copyright {currentYear} Keegan Jacko Music.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="mb-4 font-label text-sm font-bold uppercase tracking-[var(--tracking-label)] text-text-soft">
            Explore
          </p>
          <ul className="grid gap-3 text-sm text-text-muted">
            {siteNavItems.map((link) => (
              <li key={link.href}>
                <Link
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 font-label text-sm font-bold uppercase tracking-[var(--tracking-label)] text-text-soft">
            Social
          </p>
          <ul className="grid gap-3 text-sm leading-6 text-text-muted">
            {socialPlaceholders.map((platform) => (
              <li key={platform}>
                {platform}: NEEDS ARTIST CONFIRMATION
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
