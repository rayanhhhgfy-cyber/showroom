"use client";

import { ABOUT, SITE } from "@/data/site";
import { Words } from "@/components/Heading";
import { useBuildScene } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

/** About him: his photo on the left, the words on the right, facts and tools below. */
export function About() {
  const { lang, t, lbl } = useLang();
  const ref = useBuildScene<HTMLElement>(t.aboutLabel, { layers: 52, count: 8, lang });
  const name = pick(lang, SITE.name, SITE.nameAr);
  return (
    <section className="about" id="about" data-scene ref={ref} aria-label={t.aboutLabel}>
      <div className="ab-photo" data-b="scan" data-label={lbl("Photo")}>
        {/* eslint-disable-next-line @next/next/no-img-element -- his photo, shown as is */}
        <img src={ABOUT.photo} alt={name} />
        <span className="ab-note" data-b="pop" data-label={lbl("Comment")}>
          <b>{pick(lang, ABOUT.note.name, ABOUT.note.nameAr)}</b>
          {pick(lang, ABOUT.note.text, ABOUT.note.textAr)}
        </span>
      </div>
      <div className="ab-main">
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.aboutLabel}
        </p>
        <h2 className="sec-title">
          <Words lines={[t.aboutHeading]} />
        </h2>
        <p className="ab-lead" data-b="fade" data-label={lbl("Text")}>
          {pick(lang, ABOUT.lead, ABOUT.leadAr)}
        </p>
        <dl className="ab-facts" data-b="fade" data-label={lbl("Facts")}>
          {ABOUT.facts.map(([k, v, kAr, vAr]) => (
            <div key={k}>
              <dt>{pick(lang, k, kAr)}</dt>
              <dd>{pick(lang, v, vAr)}</dd>
            </div>
          ))}
        </dl>
        <ul className="ab-tools" data-b="fade" data-label={lbl("Tools")}>
          {ABOUT.tools.map((tool, i) => (
            <li key={tool} style={{ "--c": `var(--c${(i % 6) + 1})` } as React.CSSProperties}>
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
