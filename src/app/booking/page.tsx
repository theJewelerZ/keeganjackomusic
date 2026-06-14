import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/booking");

export default function BookingPage() {
  return (
    <PlaceholderPage
      eyebrow="Booking"
      title="Booking"
      purpose="This page will support professional booking inquiries once the booking contact, required fields, and submission workflow are confirmed."
      ctaLabel="Join Road Crew"
      ctaHref="/road-crew"
      confirmationItems={[
        "Booking email",
        "Management contact",
        "Required booking form fields",
        "Budget and event-type handling",
      ]}
    />
  );
}
