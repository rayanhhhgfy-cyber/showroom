import type { Metadata } from "next";
import { SeoPage, seoMetadata } from "@/components/SeoPage";

export const metadata: Metadata = seoMetadata("/services/ecommerce-websites", "E-commerce Website Development in Jordan and the Gulf", "Arabic and English e-commerce stores for Jordan and Gulf businesses: products, sizes and colours, cart, checkout, cash on delivery, order tracking and an admin panel, built by Rayyan Aljamal.");

export default function Page() {
  return <SeoPage
    path="/services/ecommerce-websites" eyebrow="E-commerce" serviceName="E-commerce website development"
    title="E-commerce websites for Jordan and Gulf businesses"
    intro="I build Arabic-first and bilingual online stores that a small team can actually run: clear product pages, sizes and colours, stock, cart, checkout, delivery areas, cash on delivery, order tracking and an admin panel for products and orders. Based in Irbid, Jordan, working remotely with stores across Jordan and the Gulf."
    sections={[
      { heading: "What a store needs to sell", body: ["A store is not a catalogue with a checkout button. Customers need to find the right size fast on a phone, trust the price and delivery fee before they order, and know what happens after they press confirm. The admin side needs the same care: adding a product, changing stock, and moving an order from preparation to delivery should take seconds, not a developer."], bullets: ["Product pages with sizes, colours, stock and clear photos", "Cart and checkout designed for mobile first", "Cash on delivery and delivery fees by area, where the business needs them", "Order status and tracking the customer can check without calling", "Admin panel for products, categories, discount codes, orders and settings", "Arabic RTL and English, with the language switcher on every page"] },
      { heading: "Recent store work", body: ["NASHMI is a live Arabic and English store for a Jordanian sports clothing brand, with sizes S to XXL, delivery across Jordan, customer order tracking saved on the device, and an admin panel backed by a server database so order and customer data never sit in the browser. Racket Lab is a padel store priced in Jordanian dinars with cash on delivery across Jordan. Both are linked below so you can open the real thing instead of a mockup."] },
      { heading: "Built to be found, and to load fast", body: ["Every store ships with proper titles and descriptions, canonical URLs, Open Graph cards for WhatsApp and social sharing, a sitemap, and structured data that describes the business and its products in a format search engines and AI assistants can read. Images are compressed and pages are tested at phone width, because that is where most customers will meet your store."] },
      { heading: "How we work", body: ["We talk for half an hour about what you sell, how you deliver, and how you take payment. I send a plan and a price the same week. You watch the store come together on a live link, we test real orders end to end, and launch includes a simple guide for running the admin panel."] },
    ]}
    links={[
      { label: "NASHMI نشمي", href: "/projects/nashmi", note: "live bilingual clothing store with admin panel and order tracking" },
      { label: "Racket Lab", href: "/projects/racket-lab", note: "padel store in JOD with cash on delivery" },
      { label: "All projects", href: "/projects" },
      { label: "Web apps and dashboards", href: "/services/web-apps-dashboards" },
    ]}
    faqs={[
      { q: "Can the store be in Arabic and English?", a: "Yes. Arabic RTL is the default where the audience is Arabic-speaking, with a full English version and a language switcher on every page." },
      { q: "Do you support cash on delivery?", a: "Yes, including delivery fees by governorate or area, and order statuses from preparation through out for delivery to delivered." },
      { q: "Can I add products myself?", a: "Yes. The admin panel covers products, sizes, colours, stock, categories, discount codes, orders and store settings, with server-side login." },
      { q: "Do you work with stores outside Jordan?", a: "Yes, remotely across the Gulf and worldwide, in Arabic and English. Currency, delivery areas and payment methods are set up for your market." },
    ]}
  />;
}
