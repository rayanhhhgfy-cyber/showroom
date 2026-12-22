import type { MetadataRoute } from "next";
import { WORK } from "@/data/site";
import { SEO_PAGES } from "@/data/seo-pages";

const SITE_URL = "https://rayyans-showroom.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/og-image.png`, ...WORK.slice(0, 8).filter((w) => w.img).map((w) => `${SITE_URL}${w.img}`)],
      alternates: { languages: { en: SITE_URL, "ar-JO": `${SITE_URL}/ar/web-developer-irbid`, "x-default": SITE_URL } },
    },
    { url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/projects`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/services/ecommerce-websites`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services/business-websites`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services/web-apps-dashboards`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/web-developer-jordan`, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: `${SITE_URL}/web-developer-jordan`, "ar-JO": `${SITE_URL}/ar/web-developer-jordan`, "x-default": `${SITE_URL}/web-developer-jordan` } } },
    { url: `${SITE_URL}/ar/web-developer-jordan`, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: `${SITE_URL}/web-developer-jordan`, "ar-JO": `${SITE_URL}/ar/web-developer-jordan`, "x-default": `${SITE_URL}/web-developer-jordan` } } },
    ...WORK.flatMap((w) => [
      {
        url: `${SITE_URL}/projects/${w.id}`,
        changeFrequency: "monthly" as const,
        priority: w.id === "nashmi" ? 0.95 : 0.8,
        images: w.img ? [`${SITE_URL}${w.img}`] : undefined,
        alternates: { languages: { en: `${SITE_URL}/projects/${w.id}`, "ar-JO": `${SITE_URL}/ar/projects/${w.id}`, "x-default": `${SITE_URL}/projects/${w.id}` } },
      },
      {
        url: `${SITE_URL}/ar/projects/${w.id}`,
        changeFrequency: "monthly" as const,
        priority: w.id === "nashmi" ? 0.95 : 0.8,
        images: w.img ? [`${SITE_URL}${w.img}`] : undefined,
        alternates: { languages: { en: `${SITE_URL}/projects/${w.id}`, "ar-JO": `${SITE_URL}/ar/projects/${w.id}`, "x-default": `${SITE_URL}/projects/${w.id}` } },
      },
    ]),
    ...SEO_PAGES.flatMap((p) => [
      { url: `${SITE_URL}/${p.kind}/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.85, alternates: { languages: { en: `${SITE_URL}/${p.kind}/${p.slug}`, "ar-JO": `${SITE_URL}/ar/${p.kind}/${p.slug}`, "x-default": `${SITE_URL}/${p.kind}/${p.slug}` } } },
      { url: `${SITE_URL}/ar/${p.kind}/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.85, alternates: { languages: { en: `${SITE_URL}/${p.kind}/${p.slug}`, "ar-JO": `${SITE_URL}/ar/${p.kind}/${p.slug}`, "x-default": `${SITE_URL}/${p.kind}/${p.slug}` } } },
    ]),
    {
      url: `${SITE_URL}/ar/web-developer-irbid`,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: { en: SITE_URL, "ar-JO": `${SITE_URL}/ar/web-developer-irbid`, "x-default": SITE_URL } },
    },
  ];
}
