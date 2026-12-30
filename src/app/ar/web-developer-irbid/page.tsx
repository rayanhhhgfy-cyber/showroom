import type { Metadata } from "next";
import { ABOUT } from "@/data/site";
import { LangProvider } from "@/i18n";
import { FixedNav } from "@/components/Smooth";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";

const SITE_URL = "https://rayyans-showroom.vercel.app";

/** Arabic landing page for "web developer in Irbid": who he is, what he does, and how to reach him —
 * the same About, Services and Contact sections as the homepage, in Arabic. */
export const metadata: Metadata = {
  title: "مطوّر ويب في إربد",
  description: ABOUT.leadAr,
  alternates: { canonical: `${SITE_URL}/ar/web-developer-irbid`, languages: { en: SITE_URL, "ar-JO": `${SITE_URL}/ar/web-developer-irbid`, "x-default": SITE_URL } },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/ar/web-developer-irbid`,
    title: "مطوّر ويب في إربد | ريان الجمل",
    description: ABOUT.leadAr,
    locale: "ar_JO",
  },
  twitter: {
    card: "summary_large_image",
    title: "مطوّر ويب في إربد | ريان الجمل",
    description: ABOUT.leadAr,
  },
};

export default function WebDeveloperIrbidAr() {
  return (
    <LangProvider initial="ar">
      <FixedNav />
      <main suppressHydrationWarning>
        <About />
        <Services />
        <Contact />
      </main>
    </LangProvider>
  );
}
