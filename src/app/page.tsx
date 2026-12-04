import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Quotes } from "@/components/Quotes";
import { FAQSection } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Smooth, FixedNav } from "@/components/Smooth";
import { Selection } from "@/components/Selection";
import { LangProvider } from "@/i18n";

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
      <Smooth />
      <FixedNav />
      <main suppressHydrationWarning>
        <Hero />
        <Clients />
        <Work />
        <About />
        <Services />
        <Process />
        <Quotes />
        <FAQSection />
        <Contact />
      </main>
      <Selection />
      <div className="status sec-status" aria-live="polite"><i /><span className="st-text" /><span className="st-bar"><b /></span></div>
    </LangProvider>
  );
}
