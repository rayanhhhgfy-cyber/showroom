import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Rayyan Aljamal portfolio site: no binding offer, no guarantee, intellectual property, trademarks, and liability.",
  alternates: { canonical: "https://rayyans-showroom.vercel.app/terms", languages: { en: "https://rayyans-showroom.vercel.app/terms", "ar-JO": "https://rayyans-showroom.vercel.app/ar/terms", "x-default": "https://rayyans-showroom.vercel.app/terms" } },
};

export default function Page() {
  return <LegalPage kind="terms" />;
}
