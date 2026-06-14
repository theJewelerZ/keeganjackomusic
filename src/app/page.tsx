import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/");

export default function Home() {
  return (
    <section className="kjm-section">
      <div className="kjm-container">
        <div className="kjm-card kjm-grain overflow-hidden px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
          <p className="kjm-eyebrow mb-5">Official foundation</p>
          <h1 className="kjm-heading max-w-4xl text-6xl sm:text-7xl lg:text-8xl">
            Keegan Jacko Music
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-text-soft sm:text-2xl">
            Road-tested country with a rock edge.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a className="kjm-button-primary" href="/road-crew">
              Join Road Crew
            </a>
            <a className="kjm-button-secondary" href="/video">
              Watch Video
            </a>
          </div>
          <p className="mt-10 max-w-xl text-sm leading-6 text-text-muted">
            Site foundation active. Full content requires artist confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
