import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Quotes } from "@/components/Quotes";
import { FAQSection } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { CaseStudies, Packages, Testimonials } from "@/components/AuditSections";
import { Smooth, FixedNav } from "@/components/Smooth";
import { Selection } from "@/components/Selection";
import { LangProvider } from "@/i18n";
import { FAQ, WORK } from "@/data/site";

const SITE_URL = "https://rayyans-showroom.vercel.app";
/* Homepage-only schema: profile, project list and FAQ live here, not in the
   root layout, so project and service pages do not repeat them. */
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL,
      name: "Rayyan Aljamal — full-stack developer in Jordan",
      mainEntity: {
        "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Rayyan Aljamal", alternateName: "ريان الجمل",
        url: SITE_URL, image: `${SITE_URL}/og-image.png`, jobTitle: "Full-Stack Developer",
        email: "rayanaljamal550@gmail.com", telephone: "+962788809843",
        address: { "@type": "PostalAddress", addressLocality: "Irbid", addressCountry: "JO" },
        sameAs: ["https://github.com/rayanhhhgfy-cyber", "https://www.linkedin.com/in/rayan-aljamal-2087963a8"],
      },
    },
    {
      "@type": "ItemList", name: "Projects by Rayyan Aljamal", numberOfItems: WORK.length,
      itemListElement: WORK.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "SoftwareApplication", "@id": `${SITE_URL}/projects/${p.id}#project`, name: p.name, description: p.what, url: p.url, sameAs: [`${SITE_URL}/projects/${p.id}`, `${SITE_URL}/ar/projects/${p.id}`], image: p.img ? `${SITE_URL}${p.img}` : undefined, applicationCategory: p.kind === "Store" ? "BusinessApplication" : "WebApplication", operatingSystem: "Web browser", inLanguage: ["en", "ar"], author: { "@id": `${SITE_URL}/#person` } } })),
    },
    { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

/**
 * A designer's portfolio whose hero is built live by a crowd of coloured multiplayer cursors, and every section
 * below builds itself the same way as it scrolls in.
 * In order: the hero, the clients strip, selected work, about, services, the process, kind words, contact.
 * All the words, projects and numbers are in src/data/site.ts; the fixed UI strings are in src/i18n.ts.
 * The main carries suppressHydrationWarning: the saved language is applied before first paint, and the first
 * client render may already be Arabic while the server rendered English — React patches the text, no warning.
 */
export default function Page() {
  return (
    <LangProvider>
      <link rel="preload" as="image" href="/portrait.webp" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <Smooth />
      <FixedNav />
      <main suppressHydrationWarning>
        <Hero />
        <Clients />
        <CaseStudies />
        <Work />
        <About />
        <Services />
        <Packages />
        <Process />
        <Quotes />
        <Testimonials />
        <FAQSection />
        <Contact />
      </main>
      <Selection />
    </LangProvider>
  );
}
