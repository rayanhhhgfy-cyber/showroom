import Link from "next/link";
import { LegalFooter } from "@/components/LegalFooter";

const SITE_URL = "https://rayyans-showroom.vercel.app";

export type SeoSection = { heading: string; body: string[]; bullets?: string[] };
export type SeoFaq = { q: string; a: string };
export type SeoLink = { label: string; href: string; note?: string };

export function SeoPage(props: {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
  links: SeoLink[];
  serviceName: string;
  lang?: "en" | "ar";
}) {
  const ar = props.lang === "ar";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}${props.path}#page`,
        url: `${SITE_URL}${props.path}`,
        name: props.title,
        description: props.intro,
        inLanguage: ar ? "ar-JO" : "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        author: { "@id": `${SITE_URL}/#person` },
        dateModified: "2026-12-30",
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#quick-answer", "#faq"] },
      },
      {
        "@type": "Service",
        name: props.serviceName,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: ["Jordan", "Saudi Arabia", "United Arab Emirates", "Kuwait", "Qatar", "Oman", "Bahrain"].map((name) => ({ "@type": "Country", name })),
        availableLanguage: ["Arabic", "English"],
        url: `${SITE_URL}${props.path}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ar ? "الرئيسية" : "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: props.title, item: `${SITE_URL}${props.path}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: props.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <main className="seo-page" lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="seo-crumb" aria-label="Breadcrumb">
        <Link href="/">{ar ? "الرئيسية" : "Home"}</Link><span aria-hidden="true">/</span><span>{props.eyebrow}</span>
      </nav>
      <p className="seo-eyebrow">{props.eyebrow}</p>
      <h1>{props.title}</h1>
      <p className="seo-intro" id="quick-answer">{props.intro}</p>
      <p className="seo-cta">
        <a href="https://wa.me/962788809843">{ar ? "ابدأ على واتساب" : "Start on WhatsApp"}</a>
        <Link href="/projects">{ar ? "شاهد المشاريع" : "See live projects"}</Link>
      </p>
      {props.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.body.map((p) => <p key={p}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        </section>
      ))}
      <section>
        <h2>{ar ? "أمثلة وروابط مفيدة" : "Examples and useful links"}</h2>
        <ul className="seo-links">
          {props.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link>{l.note ? <span> — {l.note}</span> : null}</li>)}
        </ul>
      </section>
      <section id="faq">
        <h2>{ar ? "أسئلة شائعة" : "Frequently asked questions"}</h2>
        {props.faqs.map((f, i) => <article key={f.q} id={`faq-${i + 1}`}><h3>{f.q}</h3><p>{f.a}</p></article>)}
      </section>
      <section className="seo-contact">
        <h2>{ar ? "عندك مشروع؟" : "Have a project in mind?"}</h2>
        <p>{ar ? "احكيلي شو بدك تبني، وببعتلك خطة وسعر بنفس الأسبوع. العرض مجاني، والشغل بالعربي أو الإنجليزي." : "Tell me what you are making and I will send a plan and a price the same week. The quote is free, and we can work in Arabic or English."}</p>
        <p><a href="mailto:rayanaljamal550@gmail.com">rayanaljamal550@gmail.com</a> · <a href="https://wa.me/962788809843">+962 788 809 843</a></p>
      </section>
      <nav aria-label={ar ? "روابط داخلية" : "Related pages"}>
        <ul className="seo-links">
          <li><Link href={ar ? "/ar/services" : "/services"}>{ar ? "كل الخدمات" : "All services"}</Link></li>
          <li><Link href={ar ? "/ar/projects" : "/projects"}>{ar ? "كل المشاريع" : "All live projects"}</Link></li>
          <li><Link href={ar ? "/ar/web-developer-jordan" : "/web-developer-jordan"}>{ar ? "مطوّر ويب في الأردن" : "Web developer in Jordan"}</Link></li>
        </ul>
      </nav>
      <LegalFooter ar={ar} />
    </main>
  );
}

export function seoMetadata(path: string, title: string, description: string, ar = false) {
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: {
      type: "website" as const,
      url: `${SITE_URL}${path}`,
      title: `${title} | Rayyan Aljamal`,
      description,
      locale: ar ? "ar_JO" : "en_US",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Rayyan Aljamal, full-stack developer in Jordan" }],
    },
    twitter: { card: "summary_large_image" as const, title: `${title} | Rayyan Aljamal`, description, images: ["/og-image.png"] },
  };
}
