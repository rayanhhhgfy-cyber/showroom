import type { Metadata } from "next";
import Link from "next/link";
import { WORK } from "@/data/site";
import { seoMetadata } from "@/components/SeoPage";

export const metadata: Metadata = {
  ...seoMetadata("/projects", "Projects by Rayyan Aljamal", "Live projects by Rayyan Aljamal: e-commerce stores, web apps, dashboards and AI tools in Arabic and English, built in Jordan for clients in Jordan and the Gulf."),
  alternates: { canonical: "https://rayyans-showroom.vercel.app/projects", languages: { en: "https://rayyans-showroom.vercel.app/projects", "ar-JO": "https://rayyans-showroom.vercel.app/ar/projects", "x-default": "https://rayyans-showroom.vercel.app/projects" } },
};

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects by Rayyan Aljamal",
    url: "https://rayyans-showroom.vercel.app/projects",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: WORK.length,
      itemListElement: WORK.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.name, url: `https://rayyans-showroom.vercel.app/projects/${w.id}` })),
    },
  };
  return (
    <main className="seo-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="seo-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Projects</span></nav>
      <p className="seo-eyebrow">Selected work</p>
      <h1>Live projects by Rayyan Aljamal</h1>
      <p className="seo-intro">E-commerce stores, web apps, dashboards and AI tools, in Arabic and English. Every project below has its own page and a link to the live site, so you can judge the real thing. This is a selected public portfolio.</p>
      <ul className="seo-projects">
        {WORK.map((w) => (
          <li key={w.id}>
            <Link href={`/projects/${w.id}`}>{w.name}</Link>
            <span>{w.kind}</span>
            <p>{w.what}</p>
            <p><a href={w.url} target="_blank" rel="noreferrer">Live site ↗</a> · <Link href={`/ar/projects/${w.id}`}>بالعربية</Link></p>
          </li>
        ))}
      </ul>
      <section className="seo-contact">
        <h2>Want something like this?</h2>
        <p>See <Link href="/services/ecommerce-websites">e-commerce websites</Link>, <Link href="/services/business-websites">business websites</Link> and <Link href="/services/web-apps-dashboards">web apps and dashboards</Link>, or message me on <a href="https://wa.me/962788809843">WhatsApp</a>.</p>
      </section>
    </main>
  );
}
