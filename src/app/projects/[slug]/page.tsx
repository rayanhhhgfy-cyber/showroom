import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WORK } from "@/data/site";
import { LangProvider } from "@/i18n";
import { ProjectDetail } from "./ProjectDetail";

const SITE_URL = "https://rayyans-showroom.vercel.app";

/** One static page per project, from the same data the homepage grid uses. */
export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = WORK.find((p) => p.id === slug);
  if (!w) return {};
  const ogImage = w.img && !w.img.endsWith(".svg") ? w.img : "/og-image.png";
  return {
    title: `${w.name} | Rayyan Aljamal`,
    description: w.what,
    alternates: { canonical: `${SITE_URL}/projects/${w.id}`, languages: { en: `${SITE_URL}/projects/${w.id}`, "ar-JO": `${SITE_URL}/ar/projects/${w.id}`, "x-default": `${SITE_URL}/projects/${w.id}` } },
    keywords: [w.name, w.kind, "Rayyan Aljamal", "Noda", "web developer Jordan", "مطور ويب الأردن"],
    openGraph: {
      type: "article",
      url: `${SITE_URL}/projects/${w.id}`,
      title: `${w.name} | Rayyan Aljamal`,
      description: w.what,
      images: [{ url: ogImage, alt: w.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${w.name} | Rayyan Aljamal`,
      description: w.what,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = WORK.find((p) => p.id === slug);
  if (!w) notFound();
  const pageUrl = `${SITE_URL}${""}/projects/${w.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${w.name} | Rayyan Aljamal`,
        description: w.what,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/projects/${w.id}#project` },
        primaryImageOfPage: w.img ? { "@type": "ImageObject", url: `${SITE_URL}${w.img}`, caption: `${w.name} live screenshot` } : undefined,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Rayyan Aljamal", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: w.name, item: pageUrl },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/projects/${w.id}#project`,
        name: w.name,
        description: w.what,
        url: w.url,
        sameAs: [`${SITE_URL}/projects/${w.id}`, `${SITE_URL}/ar/projects/${w.id}`],
        applicationCategory: w.kind === "Store" ? "BusinessApplication" : "WebApplication",
        operatingSystem: "Web browser",
        inLanguage: ["en", "ar"],
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        ...(w.img ? { image: `${SITE_URL}${w.img}`, screenshot: `${SITE_URL}${w.img}` } : {}),
      },
    ],
  };
  return (
    <LangProvider title={{ en: `${w.name} | Rayyan Aljamal`, ar: `${w.name} | Rayyan Aljamal` }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetail w={w} />
    </LangProvider>
  );
}
