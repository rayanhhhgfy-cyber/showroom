import { notFound } from "next/navigation";
import { SEO_PAGES } from "@/data/seo-pages";
import { SeoPage, seoMetadata } from "@/components/SeoPage";

export function seoEntry(slug: string, kind: "services" | "locations") {
  return SEO_PAGES.find((p) => p.slug === slug && p.kind === kind);
}
export function seoParams(kind: "services" | "locations") {
  return SEO_PAGES.filter((p) => p.kind === kind).map((p) => ({ slug: p.slug }));
}
export function seoEntryMetadata(slug: string, kind: "services" | "locations", ar = false) {
  const p = seoEntry(slug, kind);
  if (!p) return {};
  const path = `${ar ? "/ar" : ""}/${kind}/${p.slug}`;
  const base = seoMetadata(path, ar ? p.titleAr : p.title, ar ? p.descAr : p.desc, ar);
  return {
    ...base,
    alternates: {
      canonical: `https://rayyans-showroom.vercel.app${path}`,
      languages: {
        en: `https://rayyans-showroom.vercel.app/${kind}/${p.slug}`,
        "ar-JO": `https://rayyans-showroom.vercel.app/ar/${kind}/${p.slug}`,
        "x-default": `https://rayyans-showroom.vercel.app/${kind}/${p.slug}`,
      },
    },
  };
}

export function SeoEntryPage({ slug, kind, ar = false }: { slug: string; kind: "services" | "locations"; ar?: boolean }) {
  const p = seoEntry(slug, kind);
  if (!p) notFound();
  const sameKind = SEO_PAGES.filter((x) => x.kind === p.kind && x.slug !== p.slug);
  const start = Math.max(0, SEO_PAGES.findIndex((x) => x.slug === p.slug));
  const related = [...sameKind.slice(start), ...sameKind.slice(0, start)].slice(0, 4);
  return (
    <SeoPage
      lang={ar ? "ar" : "en"}
      path={`${ar ? "/ar" : ""}/${kind}/${p.slug}`}
      eyebrow={ar ? (kind === "services" ? "خدمة" : "منطقة خدمة") : kind === "services" ? "Service" : "Service area"}
      serviceName={ar ? p.titleAr : p.title}
      title={ar ? p.titleAr : p.title}
      intro={ar ? p.introAr : p.intro}
      sections={[
        { heading: ar ? "ليش هاد بيفرق" : "Why this matters", body: [ar ? p.focusAr : p.focus], bullets: ar ? p.bulletsAr : p.bullets },
        { heading: ar ? "شغل حقيقي" : "Real work", body: [ar ? p.exampleAr : p.example] },
        {
          heading: ar ? "كيف بنشتغل" : "How we work",
          body: [ar
            ? "بنحكي نص ساعة عن شو بدك تبني، وببعتلك خطة وسعر بنفس الأسبوع. بتتابع الشغل على رابط حي، وبنفحصه على تلفون حقيقي قبل الإطلاق، وبيوصلك دليل بسيط للتشغيل."
            : "We talk for half an hour about what you are making, and I send a plan and a price the same week. You follow the build on a live link, we test it on a real phone before launch, and you get a simple operating guide."],
        },
      ]}
      links={[
        { label: ar ? "مثال حي" : "Live example", href: ar && p.exampleHref.startsWith("/projects/") ? `/ar${p.exampleHref}` : p.exampleHref },
        { label: ar ? "كل المشاريع" : "All projects", href: ar ? "/ar/projects" : "/projects" },
        { label: ar ? "كل الخدمات" : "All services", href: ar ? "/ar/services" : "/services" },
        ...related.map((r) => ({ label: ar ? r.titleAr : r.title, href: `${ar ? "/ar" : ""}/${r.kind}/${r.slug}` })),
      ]}
      faqs={[
        { q: ar ? p.faqQAr : p.faqQ, a: ar ? p.faqAAr : p.faqA },
        {
          q: ar ? "كيف بنبدأ؟" : "How do we start?",
          a: ar ? "راسلني واتساب على ‎+962 788 809 843‎ أو إيميل، وبنحكي نص ساعة وببعتلك خطة وسعر بنفس الأسبوع. العرض مجاني." : "Message me on WhatsApp at +962 788 809 843 or by email. We talk for half an hour and I send a plan and a price the same week; the quote is free.",
        },
      ]}
    />
  );
}
