"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FILTERS, WORK } from "@/data/site";
import { Words } from "@/components/Heading";
import { T } from "@/components/T";
import { useBuildScene } from "@/components/SectionBuild";

/**
 * Selected work: a filter row and a grid of project cards. Each card is its own little scene — the cursors
 * build it one by one as it scrolls in, and the status pill counts its layers (35 each, like the demo).
 * A card is a link to the live site; hovering it shows a "View site" chip that follows the pointer.
 */
export function Work() {
  const [filter, setFilter] = useState("All");
  const headRef = useBuildScene<HTMLDivElement>("Selected work", { layers: 35, count: 8 });
  const shown = WORK.filter((w) => filter === "All" || w.kind === filter);
  const countFor = (f: string) => (f === "All" ? WORK.length : WORK.filter((w) => w.kind === f).length);

  // the grid re-forms when a filter changes: let ScrollTrigger re-measure it
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <section className="work" id="work" aria-label="Selected work">
      <div className="sec-head" data-scene ref={headRef}>
        <p className="label" data-b="fade" data-label="Label">
          Selected work
        </p>
        <h2 className="sec-title">
          <Words lines={["Work I'm [proud] of."]} />
        </h2>
        <div className="filters" role="tablist" aria-label="Filter the work" data-b="fade" data-label="Filters">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}>
              {f}
              <sup>{countFor(f)}</sup>
            </button>
          ))}
        </div>
      </div>
      <div className="wk-grid">
        {WORK.map((w, i) => (
          <WorkCard key={w.id} w={w} wide={i % 2 === 0} hidden={!shown.includes(w)} />
        ))}
      </div>
    </section>
  );
}

function WorkCard({ w, wide, hidden }: { w: (typeof WORK)[number]; wide: boolean; hidden: boolean }) {
  const ref = useBuildScene<HTMLAnchorElement>(w.name, { layers: 35, count: 6 });
  const chip = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    chip.current?.style.setProperty("transform", `translate(${e.clientX - r.left - 62}px, ${e.clientY - r.top - 20}px)`);
  };
  return (
    <a
      className={`wk-card${wide ? " wide" : ""}`}
      href={w.url}
      target="_blank"
      rel="noreferrer"
      data-scene
      ref={ref}
      style={hidden ? { display: "none" } : undefined}
      aria-label={`${w.name} — ${w.what}`}
    >
      <div className="wk-media" data-b="scan" data-label="Image" onPointerMove={onMove}>
        {w.img ? (
          // eslint-disable-next-line @next/next/no-img-element -- a project cover, shown as is
          <img src={w.img} alt="" />
        ) : (
          <div className="stand" style={{ background: `var(--c${w.tone})` }}>
            {w.name[0]}
          </div>
        )}
        <span className="wk-chip" ref={chip}>
          <b>View site ↗</b>
        </span>
      </div>
      <div className="wk-cap">
        <h3 data-b="type" data-label="Title">
          <T s={w.name} />
        </h3>
        <p data-b="fade" data-label="Text">
          {w.what}
        </p>
        <span className="wk-meta" data-b="fade" data-label="Meta">
          {w.kind} · {w.year}
        </span>
        <span className="go" data-b="fade" data-label="Button" aria-hidden="true">
          ↗
        </span>
      </div>
    </a>
  );
}
