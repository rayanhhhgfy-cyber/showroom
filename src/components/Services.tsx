"use client";

import { SERVICES } from "@/data/site";
import { Words } from "@/components/Heading";
import { useReveal } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

/** What he does: one colour tile each, revealed fast on scroll. */
export function Services() {
  const { lang, t, lbl } = useLang();
  const ref = useReveal<HTMLElement>();
  return (
    <section className="services" id="services" data-scene ref={ref} aria-label={t.servicesLabel}>
      <div className="sec-head">
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.servicesLabel}
        </p>
        <h2 className="sec-title">
          <Words lines={[t.servicesHeading]} />
        </h2>
      </div>
      <div className="sv-grid">
        {SERVICES.map((s, i) => (
          <article className={`sv-tile t${s.tone}`} key={s.title} data-b="scan" data-label={lbl("Tile")}>
            <div className="sv-bg" style={{ background: `var(--c${s.tone})` }} aria-hidden="true" />
            <div className="sv-top" aria-hidden="true">
              <span className="sv-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="sv-dot" />
            </div>
            <h3>{pick(lang, s.title, s.titleAr)}</h3>
            <p>{pick(lang, s.text, s.textAr)}</p>
            <ul>
              {pick(lang, s.items, s.itemsAr).map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
