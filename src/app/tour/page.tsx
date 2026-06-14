import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/tour");

export default function TourPage() {
  return (
    <PlaceholderPage
      eyebrow="Live dates"
      title="Tour"
      purpose="This page will list confirmed upcoming shows, ticket links, venue details, past notable shows, and region filters."
      ctaLabel="Join Road Crew"
      ctaHref="/road-crew"
      confirmationItems={[
        "Upcoming tour dates",
        "Venue details",
        "Ticket or event links",
        "Past notable shows",
      ]}
    />
  );
}
