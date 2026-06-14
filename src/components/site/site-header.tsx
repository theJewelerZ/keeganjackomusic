import Link from "next/link";

const primaryNavItems = [
  { label: "Home", href: "/" },
  { label: "Music", href: "/music" },
  { label: "Tour", href: "/tour" },
  { label: "Video", href: "/video" },
  { label: "Store", href: "/store" },
  { label: "Road Crew", href: "/road-crew" },
  { label: "Press", href: "/press" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-background/90 backdrop-blur-md">
      <div className="kjm-container-wide flex min-h-20 flex-col justify-center gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Link
          className="group flex items-center gap-3"
          href="/"
          aria-label="Keegan Jacko Music home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-surface font-heading text-lg font-black text-primary transition-colors group-hover:border-primary">
            KJ
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-2xl font-black uppercase leading-none tracking-[var(--tracking-heading)]">
              Keegan Jacko
            </span>
            <span className="kjm-eyebrow text-xs leading-none">Music</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold uppercase tracking-[0.08em] text-text-muted">
            {primaryNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap gap-3">
          <Link className="kjm-button-primary text-xs" href="/road-crew">
            Join Road Crew
          </Link>
          <Link className="kjm-button-secondary text-xs" href="/booking">
            Book Keegan
          </Link>
        </div>
      </div>
    </header>
  );
}
