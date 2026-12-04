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
  return {
    title: `${w.name} | Rayyan Aljamal`,
    description: w.what,
    alternates: { canonical: `${SITE_URL}/projects/${w.id}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/projects/${w.id}`,
      title: `${w.name} | Rayyan Aljamal`,
      description: w.what,
      images: w.img ? [{ url: w.img, alt: w.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${w.name} | Rayyan Aljamal`,
      description: w.what,
      images: w.img ? [w.img] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = WORK.find((p) => p.id === slug);
  if (!w) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: w.name,
    url: w.url,
    applicationCategory: "WebApplication",
    author: { "@id": `${SITE_URL}/#person` },
    ...(w.img ? { image: `${SITE_URL}${w.img}` } : {}),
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
