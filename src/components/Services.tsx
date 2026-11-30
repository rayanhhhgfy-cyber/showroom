"use client";

import { SERVICES } from "@/data/site";
import { Words } from "@/components/Heading";
import { useBuildScene } from "@/components/SectionBuild";

/** What he does: one colour tile each, scanned in by the cursors. */
export function Services() {
  const ref = useBuildScene<HTMLElement>("Services", { layers: 48, count: 8 });
  return (
    <section className="services" id="services" data-scene ref={ref} aria-label="What I do">
      <div className="sec-head">
        <p className="label" data-b="fade" data-label="Label">
          What I do
        </p>
        <h2 className="sec-title">
          <Words lines={["Four things I [love] building."]} />
        </h2>
      </div>
      <div className="sv-grid">
        {SERVICES.map((s) => (
          <article className={`sv-tile t${s.tone}`} key={s.title} data-b="scan" data-label="Tile">
            <div className="sv-bg" style={{ background: `var(--c${s.tone})` }} aria-hidden="true" />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
