import Link from "next/link";
import { MobileNav } from "./mobile-nav";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-background/90 backdrop-blur-md">
      <div className="kjm-container-wide flex min-h-20 flex-col justify-center gap-4 py-4">
        <div className="flex items-center justify-between gap-4">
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
                Keegan Jacko Music
              </span>
              <span className="kjm-eyebrow text-xs leading-none">
                Official site
              </span>
            </span>
          </Link>

          <MobileNav />
        </div>

        <div className="kjm-desktop-header items-center justify-between gap-6">
          <SiteNav />

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link className="kjm-button-primary text-xs" href="/road-crew">
              Join Road Crew
            </Link>
            <Link className="kjm-button-secondary text-xs" href="/booking">
              Book Keegan
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
