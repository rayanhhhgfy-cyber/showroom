"use client";

import { useEffect, useState } from "react";
import { CONTACT, SITE } from "@/data/site";
import { Words } from "@/components/Heading";
import { useReveal } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";
import { LegalFooter } from "@/components/LegalFooter";

/** Contact: the big line, his email with a copy button, his live time, and the footer. */
export function Contact() {
  const { lang, t, lbl } = useLang();
  const ref = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: CONTACT.zone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      /* clipboard unavailable — the address is right there to copy by hand */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="contact" id="contact" data-scene ref={ref} aria-label={t.contactLabel}>
      <div className="ct-tile">
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.contactLabel}
        </p>
        <h2 className="ct-big">
          <Words lines={pick(lang, CONTACT.big, CONTACT.bigAr)} />
        </h2>
        <p className="ct-line" data-b="fade" data-label={lbl("Text")}>
          {pick(lang, CONTACT.line, CONTACT.lineAr)}
        </p>
        <div className="ct-row" data-b="fade" data-label={lbl("Email")}>
          <a className="ct-mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <button type="button" className="btn" onClick={copy} style={copied ? { background: "var(--c2)" } : undefined}>
            {copied ? t.copied : t.copyEmail}
          </button>
          <p className="ct-time">
            <i />
            {pick(lang, CONTACT.city, CONTACT.cityAr)} · <span>{time}</span>
          </p>
        </div>
        <nav className="ct-socials" data-b="fade" data-label={lbl("Links")} aria-label="Verified profiles">
          {CONTACT.socials.slice(0,3).map(([label,href])=><a key={label} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
        </nav>
      </div>
      <div className="ct-foot">
        <span className="ct-name" data-b="fade" data-label={lbl("Name")}>
          {pick(lang, SITE.name, SITE.nameAr)}
        </span>
        <nav data-b="fade" data-label={lbl("Links")} aria-label="Social links">
          {[[pick(lang, "Projects", "المشاريع"), "/projects"], [pick(lang, "E-commerce", "متاجر إلكترونية"), "/services/ecommerce-websites"], [pick(lang, "Web apps", "تطبيقات ويب"), "/services/web-apps-dashboards"], [pick(lang, "Jordan & Gulf", "الأردن والخليج"), lang === "ar" ? "/ar/web-developer-jordan" : "/web-developer-jordan"]].map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          {CONTACT.socials.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              {label} ↗
            </a>
          ))}
        </nav>
        <span data-b="fade" data-label={lbl("Copyright")}>
          {pick(lang, SITE.version, SITE.versionAr)}
        </span>
      </div>
      <LegalFooter ar={lang === "ar"} />
    </section>
  );
}
