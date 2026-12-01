import type { Metadata, Viewport } from "next";
import { Gloock, Onest, Rubik, Spline_Sans_Mono } from "next/font/google";
import { SITE, WORK } from "@/data/site";
import "./globals.css";
/** Gloock (a high-contrast serif) for her name and the headings, Onest for text, Spline Sans Mono for the build's labels, Rubik for Arabic */
const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const sans = Onest({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const arabic = Rubik({ subsets: ["latin", "arabic"], weight: ["400", "500", "600", "700", "800"], variable: "--font-ar", display: "swap" });

/** Canonical domain: the showroom URL carries the Search Console history
    and verification, so it is the canonical for both deployments
    (rayyans-showroom.vercel.app and crew-colour.vercel.app serve this code). */
const SITE_URL = "https://rayyans-showroom.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: `%s | Rayyan Aljamal`,
  },
  description: SITE.description,
  keywords: [
    "Rayyan Aljamal",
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
    description: SITE.description,
    locale: "en_US",
    images: [
      {
        url: "/about.jpg",
        width: 1290,
        height: 1720,
        alt: "Rayyan Aljamal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/about.jpg"],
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
        "Rayyan Aljamal is a full-stack developer and website builder in Jordan who builds bilingual web applications, business sites, games and AI tools.",
      address: {
        "@type": "PostalAddress",
        addressCountry: "JO",
      },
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
