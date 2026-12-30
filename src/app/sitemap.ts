import type { MetadataRoute } from "next";
import { WORK } from "@/data/site";
import { SEO_PAGES } from "@/data/seo-pages";

const SITE_URL = "https://rayyans-showroom.vercel.app";
/** Date the sitewide metadata/AI files last changed. Google uses lastmod
 * (and ignores changefreq/priority), so keep this honest: bump it when
 * content or metadata actually changes, not on every deploy. */
const UPDATED = "2026-12-30";
const pair = (en: string, ar: string) => ({
  languages: { en: `${SITE_URL}${en}`, "ar-JO": `${SITE_URL}${ar}`, "x-default": `${SITE_URL}${en}` },
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/og-image.png`, ...WORK.slice(0, 8).filter((w) => w.img).map((w) => `${SITE_URL}${w.img}`)],
      alternates: { languages: { en: SITE_URL, "ar-JO": `${SITE_URL}/ar/web-developer-irbid`, "x-default": SITE_URL } },
    },
    { url: `${SITE_URL}/services`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9, alternates: pair("/services", "/ar/services") },
    { url: `${SITE_URL}/ar/services`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9, alternates: pair("/services", "/ar/services") },
    { url: `${SITE_URL}/projects`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.95, alternates: pair("/projects", "/ar/projects") },
    { url: `${SITE_URL}/ar/projects`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.95, alternates: pair("/projects", "/ar/projects") },
    { url: `${SITE_URL}/services/ecommerce-websites`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services/business-websites`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services/web-apps-dashboards`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/web-developer-jordan`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: `${SITE_URL}/web-developer-jordan`, "ar-JO": `${SITE_URL}/ar/web-developer-jordan`, "x-default": `${SITE_URL}/web-developer-jordan` } } },
    { url: `${SITE_URL}/ar/web-developer-jordan`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: `${SITE_URL}/web-developer-jordan`, "ar-JO": `${SITE_URL}/ar/web-developer-jordan`, "x-default": `${SITE_URL}/web-developer-jordan` } } },
    ...WORK.flatMap((w) => [
      {
        url: `${SITE_URL}/projects/${w.id}`,
        lastModified: UPDATED,
        changeFrequency: "monthly" as const,
        priority: w.id === "nashmi" ? 0.95 : 0.8,
        images: w.img ? [`${SITE_URL}${w.img}`] : undefined,
        alternates: { languages: { en: `${SITE_URL}/projects/${w.id}`, "ar-JO": `${SITE_URL}/ar/projects/${w.id}`, "x-default": `${SITE_URL}/projects/${w.id}` } },
      },
      {
        url: `${SITE_URL}/ar/projects/${w.id}`,
        lastModified: UPDATED,
        changeFrequency: "monthly" as const,
        priority: w.id === "nashmi" ? 0.95 : 0.8,
        images: w.img ? [`${SITE_URL}${w.img}`] : undefined,
        alternates: { languages: { en: `${SITE_URL}/projects/${w.id}`, "ar-JO": `${SITE_URL}/ar/projects/${w.id}`, "x-default": `${SITE_URL}/projects/${w.id}` } },
      },
    ]),
    ...SEO_PAGES.flatMap((p) => [
      { url: `${SITE_URL}/${p.kind}/${p.slug}`, lastModified: UPDATED, changeFrequency: "monthly" as const, priority: 0.85, alternates: { languages: { en: `${SITE_URL}/${p.kind}/${p.slug}`, "ar-JO": `${SITE_URL}/ar/${p.kind}/${p.slug}`, "x-default": `${SITE_URL}/${p.kind}/${p.slug}` } } },
      { url: `${SITE_URL}/ar/${p.kind}/${p.slug}`, lastModified: UPDATED, changeFrequency: "monthly" as const, priority: 0.85, alternates: { languages: { en: `${SITE_URL}/${p.kind}/${p.slug}`, "ar-JO": `${SITE_URL}/ar/${p.kind}/${p.slug}`, "x-default": `${SITE_URL}/${p.kind}/${p.slug}` } } },
    ]),
    { url: `${SITE_URL}/privacy`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.3, alternates: pair("/privacy", "/ar/privacy") },
    { url: `${SITE_URL}/ar/privacy`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.3, alternates: pair("/privacy", "/ar/privacy") },
    { url: `${SITE_URL}/terms`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.3, alternates: pair("/terms", "/ar/terms") },
    { url: `${SITE_URL}/ar/terms`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.3, alternates: pair("/terms", "/ar/terms") },
    {
      url: `${SITE_URL}/ar/web-developer-irbid`,
      lastModified: UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: { en: SITE_URL, "ar-JO": `${SITE_URL}/ar/web-developer-irbid`, "x-default": SITE_URL } },
    },
  ];
}
