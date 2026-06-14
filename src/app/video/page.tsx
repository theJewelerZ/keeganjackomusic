import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/video");

export default function VideoPage() {
  return (
    <PlaceholderPage
      eyebrow="Video proof"
      title="Video"
      purpose="This page will curate approved official videos, live clips, covers, interviews, and short-form video highlights without heavy third-party feeds."
      ctaLabel="Join Road Crew"
      ctaHref="/road-crew"
      confirmationItems={[
        "Approved video URLs",
        "Featured video selection",
        "Rights-cleared thumbnails",
        "YouTube subscribe destination",
      ]}
    />
  );
}
