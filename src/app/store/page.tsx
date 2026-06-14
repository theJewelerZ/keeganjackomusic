import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/store");

export default function StorePage() {
  return (
    <PlaceholderPage
      eyebrow="Merch"
      title="Store"
      purpose="This page will hold confirmed merch products or a simple store placeholder once inventory, pricing, and fulfillment are approved."
      ctaLabel="Join Road Crew"
      ctaHref="/road-crew"
      confirmationItems={[
        "Merch inventory",
        "Product photos",
        "Pricing",
        "Commerce or fulfillment provider",
      ]}
    />
  );
}
