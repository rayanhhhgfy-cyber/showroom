"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * The language: English or Arabic, saved in localStorage, applied to <html> before first paint by the
 * script in layout.tsx (so Arabic visitors never see the page flash in English). Mirrors the pattern in
 * the Tall Order site (src/i18n.ts there).
 */
export type Lang = "en" | "ar";

export const LANG_KEY = "crew-colour-lang";

const EN_TITLE = "Rayyan Aljamal — full-stack developer building websites, apps and games";
const AR_TITLE = "ريان الجمل — مطوّر متكامل يبني المواقع والتطبيقات والألعاب";

/** Fixed UI strings that are not part of the content in src/data/site.ts. */
export const STRINGS = {
  en: {
    langShort: "AR",
    langLabel: "Switch to Arabic",
    clientsLabel: "Projects I've built and shipped",
    workLabel: "Selected work",
    workHeading: "Work I'm [proud] of.",
    filterAll: "All",
    kindWebApp: "Web App",
    kindStore: "Store",
    kindAI: "AI",
    viewProject: "View project ↗",
    faqLabel: "Frequently asked",
    faqHeading: "Questions, [answered.]",
    projectBack: "Back to projects",
    projectLiveDemo: "View live site ↗",
    projectSourceNote: "Source code available on request",
    aboutLabel: "About me",
    aboutHeading: "Hello, I'm [Rayyan.]",
    servicesLabel: "What I do",
    servicesHeading: "Four things I [love] building.",
    processLabel: "How we'll work",
    processHeading: "From hello to [launch.]",
    processAria: "How we'll work together",
    quotesLabel: "In his words",
    quotesOf: "of",
    prev: "Previous",
    next: "Next",
    contactLabel: "Say hello",
    copyEmail: "Copy email",
    copied: "Copied ✓",
    replay: "Replay the build",
    joining: "Everyone's joining…",
    heroRole: "designer",
  },
  ar: {
    langShort: "EN",
    langLabel: "التبديل إلى الإنجليزية",
    clientsLabel: "مشاريع بنيتها ونشرتها",
    workLabel: "أعمال مختارة",
    workHeading: "أعمال [أفتخر] بها.",
    filterAll: "الكل",
    kindWebApp: "تطبيق ويب",
    kindStore: "متجر",
    kindAI: "ذكاء اصطناعي",
    viewProject: "عرض المشروع ↗",
    faqLabel: "الأسئلة الشائعة",
    faqHeading: "الأسئلة [وأجوبتها.]",
    projectBack: "العودة إلى الأعمال",
    projectLiveDemo: "عرض الموقع المباشر ↗",
    projectSourceNote: "الكود المصدري متاح عند الطلب",
    aboutLabel: "عنّي",
    aboutHeading: "مرحباً، أنا [ريان.]",
    servicesLabel: "ماذا أفعل",
    servicesHeading: "أربعة أشياء [أحب] أن أبنيها.",
    processLabel: "كيف سنعمل",
    processHeading: "من التحية إلى [الإطلاق.]",
    processAria: "كيف سنعمل معاً",
    quotesLabel: "بكلماته",
    quotesOf: "من",
    prev: "السابق",
    next: "التالي",
    contactLabel: "قل مرحباً",
    copyEmail: "نسخ البريد",
    copied: "تم النسخ ✓",
    replay: "أعد البناء",
    joining: "الجميع ينضم…",
    heroRole: "مطوّر",
  },
} as const;

export type Strings = (typeof STRINGS)[Lang];

/** The build's own labels (skeletons, the "You" hover box): English → Arabic. */
export const LABELS: Record<string, string> = {
  "Display": "عرض",
  "Image · cut-out": "صورة · مقصوصة",
  "Comment": "تعليق",
  "Logo": "شعار",
  "Menu · 4 links": "قائمة · 4 روابط",
  "Button": "زر",
  "Text": "نص",
  "Heading": "عنوان",
  "Paragraph": "فقرة",
  "Buttons": "أزرار",
  "Status": "حالة",
  "Number": "رقم",
  "Emoji": "رمز تعبيري",
  "Label": "تسمية",
  "Filters": "فلاتر",
  "Title": "عنوان",
  "Meta": "بيانات",
  "Image": "صورة",
  "Photo": "صورة",
  "Facts": "حقائق",
  "Tools": "أدوات",
  "Tile": "بلاطة",
  "Progress": "تقدّم",
  "Card": "بطاقة",
  "Quote": "اقتباس",
  "Person": "شخص",
  "Email": "بريد",
  "Name": "اسم",
  "Links": "روابط",
  "Copyright": "حقوق",
};

/** Pick the side of a pair by language — the one-liner every component uses for site.ts fields. */
export const pick = <T,>(lang: Lang, en: T, ar: T): T => (lang === "ar" ? ar : en);

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

/** `title` overrides the document title (project detail pages pass their own); without it the site title is used.
 * `initial` pins the starting language (the /ar routes pass "ar"); without it the saved choice in
 * localStorage decides, as before. */
export function LangProvider({ children, title, initial }: { children: ReactNode; title?: { en: string; ar: string }; initial?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (initial) return initial;
    try {
      return typeof window !== "undefined" && window.localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* storage unavailable — the choice just doesn't persist */
    }
    document.title = title ? pick(lang, title.en, title.ar) : lang === "ar" ? AR_TITLE : EN_TITLE;
  }, [lang, title]);
  return <LangCtx.Provider value={{ lang, setLang: setLangState }}>{children}</LangCtx.Provider>;
}

/** The current language, its strings, its setter, and the data-label translator. */
export function useLang() {
  const { lang, setLang } = useContext(LangCtx);
  return {
    lang,
    setLang,
    t: STRINGS[lang],
    lbl: (en: string): string => (lang === "ar" ? (LABELS[en] ?? en) : en),
  };
}
