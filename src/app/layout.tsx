import type { Metadata, Viewport } from "next";
import { Gloock, IBM_Plex_Sans_Arabic, Onest, Spline_Sans_Mono } from "next/font/google";
import { FAQ, SITE, WORK } from "@/data/site";
import "./globals.css";
/** Gloock (a high-contrast serif) for her name and the headings, Onest for text, Spline Sans Mono for the build's labels, IBM Plex Sans Arabic for Arabic (all three faces in RTL — Gloock, Onest and Spline Sans Mono have no Arabic glyphs) */
const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const sans = Onest({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["latin", "arabic"], weight: ["400", "500", "600", "700"], variable: "--font-ar", display: "swap" });

/** Canonical domain: the showroom URL carries the Search Console history
    and verification, so it is the canonical for both deployments
    (rayyans-showroom.vercel.app and crew-colour.vercel.app serve this code). */
const SITE_URL = "https://rayyans-showroom.vercel.app";

/** Invisible-layer copy only (meta/OG descriptions, never rendered on the page):
    positions both identities — Rayyan the freelance developer, and Noda his agency. */
const META_DESCRIPTION =
  "Rayyan Aljamal is a freelance full-stack developer in Irbid, Jordan — and Noda is his web development agency. Custom business websites, e-commerce stores, dashboards and web apps, built fast and shipped live, in Arabic and English.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: `%s | Rayyan Aljamal`,
  },
  description: META_DESCRIPTION,
  keywords: [
    "Rayyan Aljamal",
    "Noda",
    "web development agency Jordan",
    "website developer Irbid",
    "web developer Irbid Jordan",
    "freelance web developer Irbid",
    "ecommerce website Jordan",
    "full-stack developer",
    "web developer",
    "Next.js developer",
    "React developer",
    "React Native",
    "TypeScript",
    "Node.js",
    "Roblox developer",
    "AI tools",
    "portfolio",
    "Jordan",
    "Irbid",
    "freelance web developer",
  ],
  authors: [{ name: "Rayyan Aljamal", url: SITE_URL }],
  creator: "Rayyan Aljamal",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE.title,
    title: SITE.title,
    description: META_DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["ar_JO"],
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rayyan Aljamal — full-stack developer in Irbid, Jordan · Noda web development agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: META_DESCRIPTION,
    images: ["/og-image.png"],
    creator: "@RayyanAljamal",
  },
  verification: {
    // Same code as the previous showroom site: it verifies the
    // rayyans-showroom.vercel.app property in Google Search Console.
    google: "KIpKrlzr_GNSYa_Bke6e10VykUu5o8uAjC_lJTLvGi4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
export const viewport: Viewport = { themeColor: "#eef0f3" };

/* Apply the saved language before first paint so Arabic visitors never
   see the page flash in English. Mirrors the choice in src/i18n.ts. */
const LANG_SCRIPT = `(function(){try{var l=localStorage.getItem("crew-colour-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Rayyan Aljamal",
      url: SITE_URL,
      jobTitle: "Full-Stack Developer",
      telephone: "+962788809843",
      description:
        "Rayyan Aljamal is a full-stack developer and website builder in Irbid, Jordan who builds bilingual web applications, business sites, games and AI tools.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Irbid",
        addressRegion: "Irbid",
        addressCountry: "JO",
      },
      worksFor: { "@id": `${SITE_URL}/#noda` },
      memberOf: { "@id": `${SITE_URL}/#noda` },
      sameAs: [
        "https://github.com/rayanhhhgfy-cyber",
        "https://www.linkedin.com/in/rayan-aljamal-2087963a8",
        "https://www.instagram.com/ra.v25",
        "https://x.com/RayyanAljamal",
        "https://dev.to/rayan_aljamal_f93e2a391d0",
        "https://t.me/Rayyanall",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "React Native",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
        "Roblox Studio",
        "Luau",
      ],
      knowsLanguage: ["en", "ar"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#noda`,
      name: "Noda",
      url: SITE_URL,
      description:
        "Noda is the web development agency of Rayyan Aljamal, based in Irbid, Jordan. Custom business websites, e-commerce stores, web apps and dashboards, built fast and shipped live, in Arabic and English.",
      founder: { "@id": `${SITE_URL}/#person` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Irbid",
        addressRegion: "Irbid",
        addressCountry: "JO",
      },
      areaServed: [
        { "@type": "City", name: "Irbid" },
        { "@type": "Country", name: "Jordan" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+962788809843",
        email: "rayanaljamal550@gmail.com",
        availableLanguage: ["en", "ar"],
      },
      knowsLanguage: ["en", "ar"],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web development services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business websites" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce stores" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web apps and dashboards" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing pages" } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.title,
      description: SITE.description,
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: ["en", "ar"],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SITE.title,
      about: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Projects by Rayyan Aljamal",
      itemListElement: WORK.map((p, i) => ({
        "@type": "SoftwareApplication",
        position: i + 1,
        name: p.name,
        url: p.url,
        applicationCategory: "WebApplication",
        author: { "@id": `${SITE_URL}/#person` },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${arabic.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
