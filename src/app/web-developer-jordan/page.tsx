import type { Metadata } from "next";
import { SeoPage, seoMetadata } from "@/components/SeoPage";

export const metadata: Metadata = {
  ...seoMetadata("/web-developer-jordan", "Web Developer in Jordan for Businesses and Stores", "Rayyan Aljamal is a full-stack web developer in Irbid, Jordan building bilingual business websites, e-commerce stores, dashboards and web apps for clients in Jordan and the Gulf."),
  alternates: { canonical: "https://rayyans-showroom.vercel.app/web-developer-jordan", languages: { en: "https://rayyans-showroom.vercel.app/web-developer-jordan", "ar-JO": "https://rayyans-showroom.vercel.app/ar/web-developer-jordan", "x-default": "https://rayyans-showroom.vercel.app/web-developer-jordan" } },
};

export default function Page() {
  return <SeoPage
    path="/web-developer-jordan" eyebrow="Jordan and the Gulf" serviceName="Web development in Jordan and the Gulf"
    title="Web developer in Jordan, working across the Gulf"
    intro="I am Rayyan Aljamal, a full-stack developer based in Irbid, Jordan. I build business websites, e-commerce stores, dashboards and web apps in Arabic and English for clients in Amman, Irbid and across Jordan, and remotely for businesses in Saudi Arabia, the UAE, Kuwait, Qatar, Oman and Bahrain."
    sections={[
      { heading: "Why local context matters", body: ["Jordanian and Gulf customers buy differently: Arabic first, WhatsApp before email, cash on delivery, delivery by governorate or city, prices in dinars, riyals or dirhams, and everything on a phone. A site built with those habits in mind converts better than a translated template, and the admin side matches how a small team here actually works."] },
      { heading: "What I build", body: ["One developer, end to end: design, frontend, backend, database, deployment and the guide for running it. No hand-offs where details get lost."], bullets: ["E-commerce stores with admin panels, order tracking and cash on delivery", "Business websites and landing pages in Arabic and English", "Dashboards, POS, invoicing and internal tools", "Installable web apps that work offline", "AI tools such as chat, voice and vision features"] },
      { heading: "Proof, not promises", body: ["The projects page lists live work you can open: NASHMI, a bilingual clothing store with delivery across Jordan; Racket Lab, a padel store in JOD; Daftari, Arabic invoicing with Jordanian VAT; and Blue Lens, built for a company in Kuwait. Judge the real sites, on your phone, before we talk."] },
    ]}
    links={[
      { label: "E-commerce websites", href: "/services/ecommerce-websites" },
      { label: "Business websites", href: "/services/business-websites" },
      { label: "Web apps and dashboards", href: "/services/web-apps-dashboards" },
      { label: "All projects", href: "/projects" },
      { label: "بالعربية: مطوّر ويب في الأردن", href: "/ar/web-developer-jordan" },
    ]}
    faqs={[
      { q: "Where are you based?", a: "Irbid, Jordan. I work with clients across Jordan and remotely in the Gulf and worldwide, in Arabic and English." },
      { q: "How do we communicate?", a: "WhatsApp on +962 788 809 843, Telegram, or email. You follow the build on a live link as it comes together." },
      { q: "How much does a project cost?", a: "Each project is quoted on its own after a short call. The plan and price arrive the same week, and the quote is free." },
      { q: "Can you rebuild my existing site?", a: "Yes. We keep what works, fix what loses customers, and migrate content and URLs carefully so search visibility is not thrown away." },
    ]}
  />;
}
