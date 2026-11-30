"use client";

import { ABOUT, SITE } from "@/data/site";
import { Words } from "@/components/Heading";
import { useBuildScene } from "@/components/SectionBuild";

/** About him: his photo on the left, the words on the right, facts and tools below. */
export function About() {
  const ref = useBuildScene<HTMLElement>("About", { layers: 52, count: 8 });
  return (
    <section className="about" id="about" data-scene ref={ref} aria-label="About me">
      <div className="ab-photo" data-b="scan" data-label="Photo">
        {/* eslint-disable-next-line @next/next/no-img-element -- his photo, shown as is */}
        <img src={ABOUT.photo} alt={`${SITE.name} at his desk`} />
        <span className="ab-note" data-b="pop" data-label="Comment">
          <b>Dana</b>love this one ♥
        </span>
      </div>
      <div className="ab-main">
        <p className="label" data-b="fade" data-label="Label">
          About me
        </p>
        <h2 className="sec-title">
          <Words lines={["Hello, I'm [Rayyan.]"]} />
        </h2>
        <p className="ab-lead" data-b="fade" data-label="Text">
          {ABOUT.lead}
        </p>
        <dl className="ab-facts" data-b="fade" data-label="Facts">
          {ABOUT.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="ab-tools" data-b="fade" data-label="Tools">
          {ABOUT.tools.map((t, i) => (
            <li key={t} style={{ "--c": `var(--c${(i % 6) + 1})` } as React.CSSProperties}>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
