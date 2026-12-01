import type { Metadata, Viewport } from "next";
import { Gloock, Onest, Rubik, Spline_Sans_Mono } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";
/** Gloock (a high-contrast serif) for her name and the headings, Onest for text, Spline Sans Mono for the build's labels, Rubik for Arabic */
const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const sans = Onest({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const arabic = Rubik({ subsets: ["latin", "arabic"], weight: ["400", "500", "600", "700", "800"], variable: "--font-ar", display: "swap" });
export const metadata: Metadata = { title: SITE.title, description: SITE.description };
export const viewport: Viewport = { themeColor: "#eef0f3" };

/* Apply the saved language before first paint so Arabic visitors never
   see the page flash in English. Mirrors the choice in src/i18n.ts. */
const LANG_SCRIPT = `(function(){try{var l=localStorage.getItem("crew-colour-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${arabic.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
