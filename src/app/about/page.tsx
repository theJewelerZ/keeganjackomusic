import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/about");

export default function AboutPage() {
  return (
    <PlaceholderPage
      eyebrow="Artist story"
      title="About"
      purpose="This page will hold the approved short bio, long bio, origin story, sound description, and press-ready artist narrative."
      ctaLabel="Join Road Crew"
      ctaHref="/road-crew"
      confirmationItems={[
        "Artist-approved biography",
        "Preferred heritage wording",
        "Current residence or base",
        "Current band lineup",
      ]}
    />
  );
}
