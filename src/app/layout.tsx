import type { Metadata, Viewport } from "next";
import { Gloock, IBM_Plex_Sans_Arabic, Onest, Spline_Sans_Mono } from "next/font/google";
import { SITE } from "@/data/site";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";
/** Gloock (a high-contrast serif) for her name and the headings, Onest for text, Spline Sans Mono for the build's labels, IBM Plex Sans Arabic for Arabic (all three faces in RTL — Gloock, Onest and Spline Sans Mono have no Arabic glyphs) */
const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const sans = Onest({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ar", display: "swap", preload: false });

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
    "مطور ويب إربد",
    "مطور مواقع الأردن",
    "تصميم متجر إلكتروني الأردن",
    "برمجة مواقع عربي إنجليزي",
    "ecommerce developer Jordan",
    "Arabic RTL website developer",
    "admin dashboard developer",
    "hire web developer Jordan",
    "how to hire a freelance web developer in Jordan for a business website",
    "best freelance developer to build an Arabic English ecommerce store in Jordan",
    "who can build a bilingual online store with cash on delivery in Jordan",
    "custom business website with admin dashboard and order tracking for Jordanian shops",
    "Arabic RTL website developer for small businesses in Irbid and Amman",
    "how much does it cost to build an online store website in Jordan",
    "freelance full stack developer for web apps dashboards and AI tools in Jordan",
    "مين بقدر يبنيلي متجر إلكتروني عربي إنجليزي مع دفع عند الاستلام بالأردن",
    "مطور مواقع في إربد لبناء موقع شركة أو متجر إلكتروني متكامل",
    "كيف أعمل موقع إلكتروني لشغلي بالأردن مع لوحة تحكم وتتبع طلبات",
  ],
  authors: [{ name: "Rayyan Aljamal", url: SITE_URL }],
  creator: "Rayyan Aljamal",
  publisher: "Noda",
  applicationName: "Rayyan Aljamal — Noda",
  category: "Web development",
  classification: "Freelance full-stack developer and web development agency in Irbid, Jordan",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: true, address: false, telephone: true },
  other: {
    "geo.region": "JO-IR",
    "geo.placename": "Irbid, Jordan",
    "geo.position": "32.5556;35.85",
    ICBM: "32.5556, 35.85",
    "og:see_also": "https://nashmi-store.vercel.app",
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      "ar-JO": `${SITE_URL}/ar/web-developer-irbid`,
      "x-default": SITE_URL,
    },
    types: {
      "text/plain": [
        { url: `${SITE_URL}/llms.txt`, title: "LLMs summary" },
        { url: `${SITE_URL}/llms-full.txt`, title: "LLMs full profile" },
        { url: `${SITE_URL}/ai.txt`, title: "AI access policy" },
        { url: `${SITE_URL}/projects.txt`, title: "Projects plain text" },
      ],
    },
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
      alternateName: ["ريان الجمل", "Rayyan Aljamal", "Noda"],
      url: SITE_URL,
      image: `${SITE_URL}/portrait.webp`,
      email: "rayanaljamal550@gmail.com",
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
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#noda`,
      name: "Noda",
      alternateName: "Noda web development agency",
      url: SITE_URL,
      logo: `${SITE_URL}/og-image.png`,
      image: `${SITE_URL}/og-image.png`,
      email: "rayanaljamal550@gmail.com",
      telephone: "+962788809843",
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
        ...["Jordan", "Saudi Arabia", "United Arab Emirates", "Kuwait", "Qatar", "Oman", "Bahrain"].map((name) => ({ "@type": "Country", name })),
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
          { "@type": "Offer", url: `${SITE_URL}/services/business-websites`, itemOffered: { "@type": "Service", name: "Business websites" } },
          { "@type": "Offer", url: `${SITE_URL}/services/ecommerce-websites`, itemOffered: { "@type": "Service", name: "E-commerce stores" } },
          { "@type": "Offer", url: `${SITE_URL}/services/web-apps-dashboards`, itemOffered: { "@type": "Service", name: "Web apps and dashboards" } },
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
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${arabic.variable}`}>
      <head>
        <link rel="me" href="https://github.com/rayanhhhgfy-cyber" />
        <link rel="me" href="https://www.linkedin.com/in/rayan-aljamal-2087963a8" />
        <link rel="me" href="https://www.instagram.com/ra.v25" />
        <link rel="me" href="https://x.com/RayyanAljamal" />
        <link rel="me" href="https://t.me/Rayyanall" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
