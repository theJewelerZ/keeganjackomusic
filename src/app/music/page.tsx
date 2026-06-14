import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/music");

export default function MusicPage() {
  return (
    <PlaceholderPage
      eyebrow="Catalog hub"
      title="Music"
      purpose="This page will organize confirmed releases, streaming links, cover art, credits, lyrics if approved, and behind-the-song notes."
      ctaLabel="Join Road Crew"
      ctaHref="/road-crew"
      confirmationItems={[
        "Final streaming links",
        "Rights-cleared cover art",
        "Full credits and ISRCs",
        "Lyrics approval",
      ]}
    />
  );
}
