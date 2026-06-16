import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { defaultDescription, siteName, titleTemplate } from "@/lib/site-metadata";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: titleTemplate,
  },
  description: defaultDescription,
  openGraph: {
    title: siteName,
    description: defaultDescription,
    siteName,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteName,
    description: defaultDescription,
  },
  // TODO: Add Open Graph images after approved artist assets exist in the repo.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
