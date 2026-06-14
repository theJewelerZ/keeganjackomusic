import { PlaceholderPage } from "@/components/site/placeholder-page";
import { buildRouteMetadata } from "@/lib/site-metadata";

export const metadata = buildRouteMetadata("/road-crew");

export default function RoadCrewPage() {
  return (
    <PlaceholderPage
      eyebrow="Fan community"
      title="Road Crew"
      purpose="This page will become the owned fan-club funnel for email and optional SMS capture, location segmentation, and release or show alerts."
      ctaLabel="Contact Team"
      ctaHref="/contact"
      confirmationItems={[
        "Signup incentive",
        "CRM provider",
        "SMS consent language",
        "Fan segmentation requirements",
      ]}
    />
  );
}
