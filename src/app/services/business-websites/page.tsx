import type { Metadata } from "next";
import { SeoPage, seoMetadata } from "@/components/SeoPage";

export const metadata: Metadata = seoMetadata("/services/business-websites", "Business Website Development in Jordan", "Fast, bilingual business websites and landing pages for companies in Jordan and the Gulf, with SEO foundations, WhatsApp contact and real content, built by Rayyan Aljamal.");

export default function Page() {
  return <SeoPage
    path="/services/business-websites" eyebrow="Business websites" serviceName="Business website development"
    title="Business websites that explain, convince and convert"
    intro="A business website has one job: a visitor who has never heard of you should understand what you do, trust it, and know how to reach you, within a minute, on a phone. I build those sites in Arabic and English for companies in Jordan and the Gulf, based in Irbid and working remotely."
    sections={[
      { heading: "What goes into the site", body: ["Real content about your services, written for customers rather than search engines, with the technical foundations search engines and AI assistants need to understand and recommend the business correctly."], bullets: ["Service pages that answer the questions customers actually ask", "WhatsApp, phone and email contact that works in one tap", "Arabic RTL and English versions with correct language tags", "Titles, descriptions, canonical URLs and Open Graph cards for sharing", "Structured data describing the business, services and FAQs", "Fast loading on mobile, with compressed images and no heavy clutter"] },
      { heading: "Examples", body: ["Blue Lens is a bilingual marketing agency site built for a Kuwaiti company, with services and a free diagnosis offer. Tall Order and Tumble are restaurant and coffee sites in English and Arabic with booking and a working shop. Open them from the links below and judge the work directly."] },
      { heading: "SEO and AI visibility, honestly", body: ["No one can promise a ranking. What can be done properly is everything under your control: crawlable pages, unique useful content per service, internal links between related pages, a sitemap, fast pages, and machine-readable summaries such as llms.txt so AI assistants quote your business accurately instead of guessing. That is how this site itself is built."] },
    ]}
    links={[
      { label: "Blue Lens", href: "/projects/blue-lens", note: "agency site for a Kuwaiti company" },
      { label: "Tall Order", href: "/projects/tall-order", note: "bilingual restaurant site with booking" },
      { label: "Tumble", href: "/projects/tumble", note: "coffee shop site with a working shop" },
      { label: "E-commerce websites", href: "/services/ecommerce-websites" },
      { label: "All projects", href: "/projects" },
    ]}
    faqs={[
      { q: "How much does a business website cost?", a: "Every project is priced on its own. Tell me what you are making and I will send a plan and a price the same week; the quote is free." },
      { q: "Can you write the Arabic and English content?", a: "Yes, in natural Jordanian-friendly Arabic and clear English, based on what your business actually offers." },
      { q: "Will the site show up on Google?", a: "The technical foundations are built in: indexable pages, sitemap, structured data and fast mobile pages. Rankings then depend on content quality and competition, which we plan together." },
      { q: "Do you work with Gulf companies?", a: "Yes, remotely, in Arabic and English, with contact over WhatsApp and email." },
    ]}
  />;
}
