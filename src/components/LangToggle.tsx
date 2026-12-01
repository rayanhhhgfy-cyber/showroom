"use client";
import { useLang } from "@/i18n";

/** The language toggle: shows the language you'd switch TO (عربي in English, EN in Arabic). */
export function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      className="lang-toggle"
      aria-label={t.langLabel}
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
    >
      {t.langShort}
    </button>
  );
}
