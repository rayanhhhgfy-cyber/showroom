import type { Metadata } from "next";
import { LangProvider } from "@/i18n";
import { FixedNav } from "@/components/Smooth";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";

const SITE_URL = "https://rayyans-showroom.vercel.app";

/** The services section as its own page, for the /services URL Google already knows. Same tiles, same
 * design — only the address is new. */
export const metadata: Metadata = {
  title: "Web Development Services",
  description:
    "Websites, web apps, games and AI tools, built fast and shipped live — in Arabic and English.",
  alternates: { canonical: `${SITE_URL}/services`, languages: { en: `${SITE_URL}/services`, "ar-JO": `${SITE_URL}/ar/services`, "x-default": `${SITE_URL}/services` } },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services`,
    title: "Web Development Services | Rayyan Aljamal",
    description:
      "Websites, web apps, games and AI tools, built fast and shipped live — in Arabic and English.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Rayyan Aljamal, full-stack developer in Jordan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Services | Rayyan Aljamal",
    description:
      "Websites, web apps, games and AI tools, built fast and shipped live — in Arabic and English.",
    images: ["/og-image.png"],
  },
};

export default function ServicesPage() {
  return (
    <LangProvider>
      <FixedNav />
      <main suppressHydrationWarning>
        <Services />
        <Contact />
      </main>
    </LangProvider>
  );
}
