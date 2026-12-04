"use client";

import { useState } from "react";
import { FAQ } from "@/data/site";
import { Words } from "@/components/Heading";
import { useBuildScene } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

/**
 * Frequently asked questions: a paper-card accordion in the site's own
 * language (light grey, white cards, display type). The first item starts
 * open; every question is a button with aria-expanded, and the answers are
 * plain facts already stated elsewhere on the site.
 */
export function FAQSection() {
  const { lang, t, lbl } = useLang();
  const headRef = useBuildScene<HTMLDivElement>(t.faqLabel, { layers: 24, count: 6, lang });
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq" aria-label={t.faqLabel}>
      <div className="sec-head" data-scene ref={headRef}>
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.faqLabel}
        </p>
        <h2 className="sec-title">
          <Words lines={[t.faqHeading]} />
        </h2>
      </div>
      <div className="faq-list">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <div className={`faq-item${isOpen ? " open" : ""}`} key={f.q}>
              <h3>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  id={`faq-q-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{pick(lang, f.q, f.qAr)}</span>
                  <span className="faq-plus" aria-hidden="true">
                    +
                  </span>
                </button>
              </h3>
              <div className="faq-a" role="region" id={`faq-a-${i}`} aria-labelledby={`faq-q-${i}`}>
                <div>
                  <p>{pick(lang, f.a, f.aAr)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
