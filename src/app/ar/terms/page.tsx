import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description: "شروط استخدام موقع معرض أعمال ريان الجمل: مش عرض ملزم، بدون ضمان، الملكية الفكرية والعلامات التجارية والمسؤولية.",
  alternates: { canonical: "https://rayyans-showroom.vercel.app/ar/terms" },
};

export default function Page() {
  return <LegalPage kind="terms" ar />;
}
