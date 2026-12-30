import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة خصوصية موقع معرض أعمال ريان الجمل: التحليلات والكوكيز وبيانات التواصل وحقوقك.",
  alternates: { canonical: "https://rayyans-showroom.vercel.app/ar/privacy" },
};

export default function Page() {
  return <LegalPage kind="privacy" ar />;
}
