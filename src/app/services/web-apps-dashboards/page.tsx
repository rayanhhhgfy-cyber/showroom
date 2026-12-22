import type { Metadata } from "next";
import { SeoPage, seoMetadata } from "@/components/SeoPage";

export const metadata: Metadata = seoMetadata("/services/web-apps-dashboards", "Web App and Dashboard Development", "Full-stack web apps and admin dashboards with real backends, authentication and databases, in Arabic and English, built by Rayyan Aljamal in Jordan for clients in Jordan and the Gulf.");

export default function Page() {
  return <SeoPage
    path="/services/web-apps-dashboards" eyebrow="Web apps" serviceName="Web app and dashboard development"
    title="Web apps and dashboards with real backends"
    intro="When a spreadsheet stops being enough, I build the web app that replaces it: accounts and roles, a real database, search and filters, reports, and an interface your team can use on a phone. Arabic RTL and English, based in Irbid, Jordan, for clients in Jordan, the Gulf and remote worldwide."
    sections={[
      { heading: "What I build", body: ["Internal tools and customer-facing apps share the same foundations: secure sign-in, data that cannot be edited from the browser console, and screens that stay fast as records grow. I build those foundations properly instead of faking them in the frontend."], bullets: ["Admin dashboards for orders, customers, inventory and content", "Point-of-sale and invoicing systems in Arabic, with local tax and currency rules", "Booking, attendance and management systems", "Progressive web apps that install on a phone and keep working offline", "APIs and integrations with the tools you already use"] },
      { heading: "Examples you can open", body: ["Daftari handles Arabic invoicing and accounting for Jordanian small businesses, including 16 percent VAT, clients, expenses and profit reports. Qassimha is an offline Arabic expense splitter that does exact fils math and explains every settlement. Salaty runs point of sale and management for game halls. Each project page below links to the live product."] },
      { heading: "Security is part of the build", body: ["Admin access is verified on the server, sessions are protected, secrets stay in server environment variables and never reach the browser, and unauthenticated requests to admin endpoints are refused. That is the difference between a demo and a system you can trust with customer data."] },
      { heading: "How we work", body: ["We map the screens, the data and who can see what, then I send a plan and a price the same week. You follow progress on a live link, test with real data, and launch includes a simple operating guide."] },
    ]}
    links={[
      { label: "Daftari دفتري", href: "/projects/daftari", note: "Arabic invoicing and accounting" },
      { label: "Qassimha قسّمها", href: "/projects/qassimha", note: "offline expense splitter PWA" },
      { label: "Salaty", href: "/projects/salaty", note: "POS and game hall management" },
      { label: "E-commerce websites", href: "/services/ecommerce-websites" },
      { label: "All projects", href: "/projects" },
    ]}
    faqs={[
      { q: "What stack do you use?", a: "Next.js, React, TypeScript, Node.js and PostgreSQL or similar databases, chosen to fit the project rather than the other way round." },
      { q: "Can the app work offline?", a: "Yes, where it makes sense. Qassimha is an installable PWA that autosaves locally and works fully offline." },
      { q: "Can it be Arabic RTL?", a: "Yes, Arabic-first with full English, including numbers, dates and currency formatting for your market." },
      { q: "Who owns the data?", a: "You do. The database and accounts are set up for your business, and exports are built in where you need them." },
    ]}
  />;
}
