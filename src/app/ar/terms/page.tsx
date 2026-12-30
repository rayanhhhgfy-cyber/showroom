import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description: "شروط استخدام موقع معرض أعمال ريان الجمل: مش عرض ملزم، بدون ضمان، الملكية الفكرية والعلامات التجارية والمسؤولية.",
  alternates: { canonical: "https://rayyans-showroom.vercel.app/ar/terms", languages: { en: "https://rayyans-showroom.vercel.app/terms", "ar-JO": "https://rayyans-showroom.vercel.app/ar/terms", "x-default": "https://rayyans-showroom.vercel.app/terms" } },
};

export default function Page() {
  return <LegalPage kind="terms" ar />;
}
