import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/press");

export default function PressPage() {
  return (
    <PlaceholderPage
      eyebrow="EPK"
      title="Press"
      purpose="This page will provide approved EPK materials for venues, media, promoters, and industry contacts."
      ctaLabel="Book Keegan"
      ctaHref="/booking"
      confirmationItems={[
        "Press photos",
        "Approved bios",
        "Logo files",
        "One-sheet, stage plot, and tech rider",
      ]}
    />
  );
}
