import Link from "next/link";

export const siteNavItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Music", href: "/music" },
  { label: "Tour", href: "/tour" },
  { label: "Video", href: "/video" },
  { label: "Store", href: "/store" },
  { label: "Road Crew", href: "/road-crew" },
  { label: "Press", href: "/press" },
  { label: "Contact", href: "/contact" },
];

type SiteNavProps = {
  className?: string;
};

export function SiteNav({ className = "" }: SiteNavProps) {
  return (
    <nav className={className} aria-label="Primary navigation">
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold uppercase tracking-[0.08em] text-text-muted">
        {siteNavItems.map((item) => (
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
  );
}
