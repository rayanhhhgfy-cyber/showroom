import type { Metadata } from "next";
import Link from "next/link";
import { SEO_PAGES } from "@/data/seo-pages";

const SITE_URL = "https://rayyans-showroom.vercel.app";

/** Arabic services index — the hreflang pair of /services, linking every
 * Arabic service/location page so none of them is orphaned. */
export const metadata: Metadata = {
  title: "خدمات تطوير المواقع",
  description:
    "مواقع أعمال ومتاجر إلكترونية وتطبيقات ويب ولوحات تحكم وألعاب وأدوات ذكاء اصطناعي، مبنية بسرعة ومنشورة فعلياً، بالعربية والإنجليزية، من ريان الجمل في إربد، الأردن.",
  alternates: {
    canonical: `${SITE_URL}/ar/services`,
    languages: { en: `${SITE_URL}/services`, "ar-JO": `${SITE_URL}/ar/services`, "x-default": `${SITE_URL}/services` },
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/ar/services`,
    title: "خدمات تطوير المواقع | Rayyan Aljamal",
    description: "مواقع ومتاجر وتطبيقات ويب وألعاب وأدوات ذكاء اصطناعي بالعربية والإنجليزية.",
    locale: "ar_JO",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ريان الجمل، مطوّر ويب متكامل في الأردن" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "خدمات تطوير المواقع | Rayyan Aljamal",
    description: "مواقع ومتاجر وتطبيقات ويب وألعاب وأدوات ذكاء اصطناعي بالعربية والإنجليزية.",
    images: ["/og-image.png"],
  },
};

export default function ServicesPageAr() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "خدمات تطوير المواقع — ريان الجمل",
    url: `${SITE_URL}/ar/services`,
    inLanguage: "ar-JO",
    about: { "@id": `${SITE_URL}/#person` },
  };
  return (
    <main className="seo-page" lang="ar" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="seo-crumb" aria-label="Breadcrumb"><Link href="/">الرئيسية</Link><span aria-hidden="true">/</span><span>الخدمات</span></nav>
      <p className="seo-eyebrow">الخدمات</p>
      <h1>خدمات تطوير مواقع بالعربية والإنجليزية</h1>
      <p className="seo-intro">أنا ريان الجمل، مطوّر ويب متكامل في إربد، الأردن، وNoda هي وكالتي لتطوير المواقع. أبني مواقع أعمال ومتاجر إلكترونية ولوحات تحكم وتطبيقات ويب وألعاب وأدوات ذكاء اصطناعي لعملاء في الأردن والخليج وحول العالم.</p>
      <ul className="seo-links">
        <li><Link href="/services/ecommerce-websites">متاجر إلكترونية</Link><span> — منتجات ومقاسات وسلة ودفع عند الاستلام وتتبع طلبات ولوحة تحكم</span></li>
        <li><Link href="/services/business-websites">مواقع شركات وأعمال</Link><span> — مواقع ثنائية اللغة وصفحات هبوط بأساسيات SEO وظهور في نتائج الذكاء الاصطناعي</span></li>
        <li><Link href="/services/web-apps-dashboards">تطبيقات ويب ولوحات تحكم</Link><span> — أنظمة متكاملة بخوادم وقواعد بيانات حقيقية</span></li>
        <li><Link href="/ar/web-developer-jordan">مطوّر ويب في الأردن</Link><span> — خدمة عملاء الأردن والخليج عن بُعد</span></li>
        <li><Link href="/ar/projects">كل المشاريع الحية</Link><span> — احكم على الشغل الحقيقي</span></li>
      </ul>
      <section>
        <h2>خدمات ومناطق خدمة</h2>
        <ul className="seo-links">
          {SEO_PAGES.map((p) => (
            <li key={`${p.kind}-${p.slug}`}><Link href={`/ar/${p.kind}/${p.slug}`}>{p.titleAr}</Link></li>
          ))}
        </ul>
      </section>
      <section className="seo-contact">
        <h2>عندك مشروع؟</h2>
        <p>احكيلي شو بدك تبني، وببعتلك خطة وسعر بنفس الأسبوع. العرض مجاني، والشغل بالعربي أو الإنجليزي.</p>
        <p><a href="mailto:rayanaljamal550@gmail.com">rayanaljamal550@gmail.com</a> · <a href="https://wa.me/962788809843">+962 788 809 843</a></p>
      </section>
    </main>
  );
}
