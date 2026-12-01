import type { MetadataRoute } from "next";

// Canonical domain: the showroom URL is the one with the Search Console
// history and verification, so the sitemap lists it. Crew Colour is a
// single-page site (sections are anchors, not routes), so the homepage is
// the only crawlable URL.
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
  ];
}
