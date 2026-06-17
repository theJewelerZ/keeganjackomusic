"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { siteNavItems } from "./site-nav";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="kjm-mobile-nav">
      <button
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-strong)] px-4 font-label text-sm font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:border-primary focus-visible:text-primary focus-visible:outline-none"
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((current) => !current)}
      >
        Menu
      </button>

      {isOpen ? (
        <nav
          id={menuId}
          className="mt-4 rounded-kjmLg border border-[var(--border-subtle)] bg-surface p-4 shadow-stage"
          aria-label="Mobile navigation"
        >
          <ul className="grid gap-2 text-sm font-bold uppercase tracking-[0.08em] text-text-soft">
            {siteNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="block rounded-kjmSm px-3 py-3 transition-colors hover:bg-surface-muted hover:text-primary focus-visible:bg-surface-muted focus-visible:text-primary focus-visible:outline-none"
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                className="mt-2 block rounded-full bg-primary px-4 py-3 text-center text-blacktop transition-colors hover:bg-primary-hover focus-visible:bg-primary-hover focus-visible:outline-none"
                href="/road-crew"
                onClick={() => setIsOpen(false)}
              >
                Join Road Crew
              </Link>
            </li>
            <li>
              <Link
                className="block rounded-full border border-[var(--border-strong)] px-4 py-3 text-center text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:border-primary focus-visible:text-primary focus-visible:outline-none"
                href="/booking"
                onClick={() => setIsOpen(false)}
              >
                Book Keegan
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
