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
    ...WORK.map((w) => ({
      url: `${SITE_URL}/projects/${w.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
