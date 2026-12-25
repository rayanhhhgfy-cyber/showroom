import type { Metadata } from "next";
import Link from "next/link";
import { WORK } from "@/data/site";

const SITE_URL = "https://rayyans-showroom.vercel.app";

/** Arabic index of all projects — the hreflang pair of /projects, so Arabic
 * searchers and AI assistants land on a real Arabic listing, not a toggle. */
export const metadata: Metadata = {
  title: "مشاريع ريان الجمل",
  description:
    "مشاريع حية من ريان الجمل: متاجر إلكترونية وتطبيقات ويب ولوحات تحكم وأدوات ذكاء اصطناعي بالعربية والإنجليزية، مبنية في الأردن لعملاء في الأردن والخليج.",
  alternates: {
    canonical: `${SITE_URL}/ar/projects`,
    languages: { en: `${SITE_URL}/projects`, "ar-JO": `${SITE_URL}/ar/projects`, "x-default": `${SITE_URL}/projects` },
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/ar/projects`,
    title: "مشاريع ريان الجمل | Rayyan Aljamal",
    description:
      "مشاريع حية: متاجر إلكترونية وتطبيقات ويب ولوحات تحكم وأدوات ذكاء اصطناعي بالعربية والإنجليزية.",
    locale: "ar_JO",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ريان الجمل، مطوّر ويب متكامل في الأردن" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "مشاريع ريان الجمل | Rayyan Aljamal",
    description: "مشاريع حية: متاجر إلكترونية وتطبيقات ويب ولوحات تحكم وأدوات ذكاء اصطناعي بالعربية والإنجليزية.",
    images: ["/og-image.png"],
  },
};

export default function ProjectsPageAr() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "مشاريع ريان الجمل",
    url: `${SITE_URL}/ar/projects`,
    inLanguage: "ar-JO",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: WORK.length,
      itemListElement: WORK.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.name, url: `${SITE_URL}/ar/projects/${w.id}` })),
    },
  };
  return (
    <main className="seo-page" lang="ar" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="seo-crumb" aria-label="Breadcrumb"><Link href="/">الرئيسية</Link><span aria-hidden="true">/</span><span>المشاريع</span></nav>
      <p className="seo-eyebrow">أعمال مختارة</p>
      <h1>مشاريع حية من ريان الجمل</h1>
      <p className="seo-intro">متاجر إلكترونية وتطبيقات ويب ولوحات تحكم وأدوات ذكاء اصطناعي، بالعربية والإنجليزية. لكل مشروع صفحته الخاصة ورابطه الحي، عشان تحكم على الشغل الحقيقي بنفسك. هاي مختارات من أعماله العامة.</p>
      <ul className="seo-projects">
        {WORK.map((w) => (
          <li key={w.id}>
            <Link href={`/ar/projects/${w.id}`}>{w.name}</Link>
            <span>{w.kind}</span>
            <p>{w.whatAr}</p>
            <p><a href={w.url} target="_blank" rel="noreferrer">الموقع الحي ↗</a> · <Link href={`/projects/${w.id}`}>English</Link></p>
          </li>
        ))}
      </ul>
      <section className="seo-contact">
        <h2>بدك شي زي هيك؟</h2>
        <p>شوف <Link href="/ar/services">الخدمات</Link> و<Link href="/ar/web-developer-jordan">مطوّر ويب في الأردن</Link>، أو راسلني على <a href="https://wa.me/962788809843">واتساب</a>.</p>
      </section>
    </main>
  );
}
