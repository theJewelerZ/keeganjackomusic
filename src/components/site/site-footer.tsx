import Link from "next/link";

const footerLinks = [
  { label: "Music", href: "/music" },
  { label: "Tour", href: "/tour" },
  { label: "Video", href: "/video" },
  { label: "Road Crew", href: "/road-crew" },
  { label: "Press / EPK", href: "/press" },
  { label: "Booking", href: "/booking" },
];

const confirmationItems = [
  "Booking contact: NEEDS ARTIST CONFIRMATION",
  "Management contact: NEEDS ARTIST CONFIRMATION",
  "Press contact: NEEDS ARTIST CONFIRMATION",
  "Official social links: NEEDS ARTIST CONFIRMATION",
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-blacktop/60">
      <div className="kjm-container-wide grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p className="kjm-eyebrow mb-4">Official artist hub</p>
          <p className="font-heading text-4xl font-black uppercase tracking-[var(--tracking-heading)]">
            Keegan Jacko Music
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-text-muted">
            Road-tested country with a rock edge. Full artist biography,
            booking details, social links, and press assets require artist
            confirmation.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="mb-4 font-label text-sm font-bold uppercase tracking-[var(--tracking-label)] text-text-soft">
            Explore
          </p>
          <ul className="grid gap-3 text-sm text-text-muted">
            {footerLinks.map((link) => (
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
            Confirmation Needed
          </p>
          <ul className="grid gap-3 text-sm leading-6 text-text-muted">
            {confirmationItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
