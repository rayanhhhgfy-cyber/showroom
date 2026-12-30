import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Rayyan Aljamal portfolio site: analytics, cookies, contact details, and your rights.",
  alternates: { canonical: "https://rayyans-showroom.vercel.app/privacy", languages: { en: "https://rayyans-showroom.vercel.app/privacy", "ar-JO": "https://rayyans-showroom.vercel.app/ar/privacy", "x-default": "https://rayyans-showroom.vercel.app/privacy" } },
};

export default function Page() {
  return <LegalPage kind="privacy" />;
}
