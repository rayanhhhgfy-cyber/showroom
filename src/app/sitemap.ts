import type { MetadataRoute } from "next";
import { WORK } from "@/data/site";

// Canonical domain: the showroom URL is the one with the Search Console
// history and verification, so the sitemap lists it. The homepage plus one
// detail page per project (/projects/<slug>).
// No lastModified: the page changes only when the code changes, and a
// build-time stamp on the URL is a false signal. lastModified is optional,
// and no date beats a wrong one.
const SITE_URL = "https://rayyans-showroom.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/services`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...WORK.map((w) => ({
      url: `${SITE_URL}/projects/${w.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Arabic versions of the project pages (same content, Arabic UI).
    ...WORK.map((w) => ({
      url: `${SITE_URL}/ar/projects/${w.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/ar/web-developer-irbid`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
