import Link from "next/link";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  purpose: string;
  ctaLabel: string;
  ctaHref: string;
  confirmationItems: string[];
};

export function PlaceholderPage({
  eyebrow,
  title,
  purpose,
  ctaLabel,
  ctaHref,
  confirmationItems,
}: PlaceholderPageProps) {
  return (
    <section className="kjm-section">
      <div className="kjm-container">
        <div className="kjm-card kjm-grain overflow-hidden px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <p className="kjm-eyebrow mb-5">{eyebrow}</p>
          <h1 className="kjm-heading max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-text-soft">
            {purpose}
          </p>
          <div className="mt-10">
            <Link className="kjm-button-primary" href={ctaHref}>
              {ctaLabel}
            </Link>
          </div>
        </div>

        <section
          className="mt-8 rounded-kjmLg border border-[var(--border-subtle)] bg-surface/70 p-6 sm:p-8"
          aria-labelledby={`${title.toLowerCase().replaceAll(" ", "-")}-needs`}
        >
          <p
            id={`${title.toLowerCase().replaceAll(" ", "-")}-needs`}
            className="mb-5 font-label text-sm font-bold uppercase tracking-[var(--tracking-label)] text-primary"
          >
            Needs Artist Confirmation
          </p>
          <ul className="grid gap-3 text-sm leading-6 text-text-muted sm:grid-cols-2">
            {confirmationItems.map((item) => (
              <li key={item}>NEEDS ARTIST CONFIRMATION: {item}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
