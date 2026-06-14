import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/contact");

export default function ContactPage() {
  return (
    <PlaceholderPage
      eyebrow="Contact"
      title="Contact"
      purpose="This page will route general fan messages, press/media requests, business inquiries, and booking paths once approved contacts are confirmed."
      ctaLabel="Book Keegan"
      ctaHref="/booking"
      confirmationItems={[
        "General contact email",
        "Press contact email",
        "Management contact email",
        "Message routing requirements",
      ]}
    />
  );
}
