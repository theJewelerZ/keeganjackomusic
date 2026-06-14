import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keegan Jacko Music",
  description: "Road-tested country with a rock edge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
