import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on Rayyan Aljamal's showroom. Browse live projects and services instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="seo-page">
      <p className="seo-eyebrow">404</p>
      <h1>This page could not be found</h1>
      <p className="seo-intro">The link may be old or mistyped. The work itself is still here:</p>
      <ul className="seo-links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/projects">All live projects</Link></li>
        <li><Link href="/services/ecommerce-websites">E-commerce websites</Link></li>
        <li><Link href="/services/business-websites">Business websites</Link></li>
        <li><Link href="/web-developer-jordan">Web developer in Jordan</Link></li>
        <li><Link href="/ar/web-developer-jordan">مطوّر ويب في الأردن</Link></li>
      </ul>
    </main>
  );
}
