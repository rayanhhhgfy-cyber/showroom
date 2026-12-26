"use client";

import { useRef, useState } from "react";
import { FILTERS, WORK } from "@/data/site";
import { Words } from "@/components/Heading";
import { T } from "@/components/T";
import { useReveal } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

/**
 * Selected work: a filter row and a grid of project cards. Each card is its own little scene — the cursors
 * build it one by one as it scrolls in, and the status pill counts its layers (35 each, like the demo).
 * A card is a link to the live site; hovering it shows a "View site" chip that follows the pointer.
 * The card shows the category only — no year.
 */
export function Work() {
  const { lang, t, lbl } = useLang();
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const headRef = useReveal<HTMLDivElement>();
  const shown = WORK.filter((w) => filter === "All" || w.kind === filter);
  /* Initially only the first 10 (the 3D/template sites) show; View More expands the rest.
     All cards stay in the DOM so crawlers and AI agents still see every project. */
  const visible = expanded || filter !== "All" ? shown : shown.slice(0, 10);
  const countFor = (f: string) => (f === "All" ? WORK.length : WORK.filter((w) => w.kind === f).length);
  const filterLabel = (f: string) =>
    f === "All" ? t.filterAll : f === "Web App" ? t.kindWebApp : f === "Store" ? t.kindStore : t.kindAI;

  return (
    <section className="work" id="work" aria-label={t.workLabel}>
      <div className="sec-head" data-scene ref={headRef}>
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.workLabel}
        </p>
        <h2 className="sec-title">
          <Words lines={[t.workHeading]} />
        </h2>
        <div className="filters" role="tablist" aria-label={t.workLabel} data-b="fade" data-label={lbl("Filters")}>
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => { setFilter(f); setExpanded(false); }}>
              {filterLabel(f)}
              <sup>{countFor(f)}</sup>
            </button>
          ))}
        </div>
      </div>
      <div className={`wk-grid${expanded ? " expanded" : ""}`}>
        {WORK.map((w, i) => (
          <WorkCard key={w.id} w={w} wide={i % 2 === 0} hidden={!visible.includes(w)} extra={i >= 10} />
        ))}
      </div>
      {filter === "All" && WORK.length > 10 && (
        <div className="wk-more-wrap">
          <button type="button" className="wk-more" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
            {expanded
              ? lang === "ar" ? "اعرض أقل" : "View Less"
              : lang === "ar" ? `View More — كل المشاريع (${WORK.length})` : `View More — all ${WORK.length} projects`}
            <span aria-hidden="true" className="wk-more-arrow">↓</span>
          </button>
        </div>
      )}
    </section>
  );
}

function WorkCard({ w, wide, hidden, extra }: { w: (typeof WORK)[number]; wide: boolean; hidden: boolean; extra?: boolean }) {
  const { lang, t, lbl } = useLang();
  const ref = useReveal<HTMLAnchorElement>();
  const chip = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    chip.current?.style.setProperty("transform", `translate(${e.clientX - r.left - 62}px, ${e.clientY - r.top - 20}px)`);
  };
  const what = pick(lang, w.what, w.whatAr);
  const kind = w.kind === "Web App" ? t.kindWebApp : w.kind === "Store" ? t.kindStore : t.kindAI;
  return (
    <a
      className={`wk-card${wide ? " wide" : ""}${extra ? " wk-extra" : ""}`}
      href={`/projects/${w.id}`}
      data-scene
      ref={ref}
      style={hidden ? { display: "none" } : undefined}
      aria-label={`${w.name} — ${what}`}
    >
      <div className="wk-media" data-b="scan" data-label={lbl("Image")} onPointerMove={onMove}>
        {w.img ? (
          /* Konoz Bag's cover is 16:9 and its card is narrow: object-fit: cover cropped the text off
             both edges, so this one shows the whole image instead. */
          // eslint-disable-next-line @next/next/no-img-element -- a project cover, shown as is
          <img src={w.img.endsWith(".svg") ? w.img : `/_next/image?url=${encodeURIComponent(w.img)}&w=828&q=75`} srcSet={w.img.endsWith(".svg") ? undefined : `/_next/image?url=${encodeURIComponent(w.img)}&w=640&q=75 640w, /_next/image?url=${encodeURIComponent(w.img)}&w=828&q=75 828w, /_next/image?url=${encodeURIComponent(w.img)}&w=1200&q=75 1200w`} sizes="(max-width: 700px) 100vw, 33vw" alt={`${w.name} — ${w.what}`} width={1200} height={675} loading="lazy" decoding="async" style={w.id === "konoz-bag" ? { objectFit: "contain", background: "var(--paper)" } : undefined} />
        ) : (
          <div className="stand" style={{ background: `var(--c${w.tone})` }}>
            {w.name[0]}
          </div>
        )}
        <span className="wk-chip" ref={chip}>
          <b>{t.viewProject}</b>
        </span>
      </div>
      <div className="wk-cap">
        <h3 data-b="type" data-label={lbl("Title")}>
          <T s={w.name} />
        </h3>
        <p data-b="fade" data-label={lbl("Text")}>
          {what}
        </p>
        <span className="wk-meta" data-b="fade" data-label={lbl("Meta")}>
          {kind}
        </span>
        <span className="go" data-b="fade" data-label={lbl("Button")} aria-hidden="true">
          ↗
        </span>
      </div>
    </a>
  );
}
