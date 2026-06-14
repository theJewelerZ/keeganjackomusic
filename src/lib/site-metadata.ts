import type { Metadata } from "next";

export const siteName = "Keegan Jacko Music";

export const defaultDescription =
  "Official website foundation for Keegan Jacko Music. Road-tested country with a rock edge.";

export const titleTemplate = `%s | ${siteName}`;

export const routeMetadata = {
  "/": {
    title: siteName,
    description:
      "Official website for Keegan Jacko Music. Road-tested country with a rock edge.",
  },
  "/about": {
    title: "About",
    description:
      "Learn about Keegan Jacko Music through the official website as confirmed artist story details become available.",
  },
  "/music": {
    title: "Music",
    description:
      "Explore music from Keegan Jacko Music through the official website as confirmed release details become available.",
  },
  "/tour": {
    title: "Tour",
    description:
      "Find tour date information for Keegan Jacko Music through the official website as confirmed details become available.",
  },
  "/video": {
    title: "Video",
    description:
      "Watch video from Keegan Jacko Music through the official website as confirmed video details become available.",
  },
  "/store": {
    title: "Store",
    description:
      "Find official store information for Keegan Jacko Music as confirmed details become available.",
  },
  "/road-crew": {
    title: "Road Crew",
    description:
      "Join the fan community for Keegan Jacko Music as confirmed Road Crew details become available.",
  },
  "/press": {
    title: "Press",
    description:
      "Find press and booking information for Keegan Jacko Music as confirmed official materials become available.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Contact Keegan Jacko Music through official website paths as confirmed contact details become available.",
  },
  "/booking": {
    title: "Booking",
    description:
      "Find booking information for Keegan Jacko Music as confirmed official booking details become available.",
  },
} satisfies Record<string, { title: string; description: string }>;

export function buildRouteMetadata(path: keyof typeof routeMetadata): Metadata {
  return routeMetadata[path];
}
