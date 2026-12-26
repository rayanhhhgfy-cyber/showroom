"use client";
import { CASES, PACKAGES, TESTIMONIALS, WORK } from "@/data/site";
import { Words } from "@/components/Heading";
import { useReveal } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

export function CaseStudies() {
  const { lang, lbl } = useLang();
  const ref = useReveal<HTMLElement>();
  return (
    <section className="cases" id="case-studies" data-scene ref={ref} aria-label={pick(lang,"Case studies","دراسات حالة")}>
      <div className="sec-head"><p className="label" data-b="fade" data-label={lbl("Label")}>{pick(lang,"Case studies","دراسات حالة")}</p>
      <h2 className="sec-title"><Words lines={[pick(lang,"Proof of [impact.]","دليل [الأثر.]")]} /></h2></div>
      <div className="case-grid">
        {CASES.map((c)=>{ const w=WORK.find((x)=>x.id===c.id)!; return (
          <article className="case-card" key={c.id} data-b="scan" data-label={lbl("Card")}>
            <span className="case-badge">{pick(lang,c.status,c.statusAr)}</span>
            <h3><a href={`/projects/${w.id}`}>{w.name}</a></h3>
            <p><b>{pick(lang,"Problem: ","المشكلة: ")}</b>{pick(lang,c.problem,c.problemAr)}</p>
            <p><b>{pick(lang,"Solution: ","الحل: ")}</b>{pick(lang,c.solution,c.solutionAr)}</p>
            <p><b>{pick(lang,"Impact: ","الأثر: ")}</b>{pick(lang,c.impact,c.impactAr)}</p>
            <ul className="case-stack">{c.stack.map((s)=><li key={s}>{s}</li>)}</ul>
          </article>);})}
      </div>
    </section>
  );
}

export function Packages() {
  const { lang, lbl } = useLang();
  const ref = useReveal<HTMLElement>();
  return (
    <section className="packages" id="packages" data-scene ref={ref} aria-label={pick(lang,"Services and timelines","الخدمات والمدد")}>
      <div className="sec-head"><p className="label" data-b="fade" data-label={lbl("Label")}>{pick(lang,"Services & timelines","الخدمات والمدد")}</p>
      <h2 className="sec-title"><Words lines={[pick(lang,"Clear packages, [clear timelines.]","باقات واضحة، [ومدد واضحة.]")]} /></h2></div>
      <div className="pkg-grid">
        {PACKAGES.map((p)=>(
          <article className={`sv-tile t${p.tone}`} key={p.title} data-b="scan" data-label={lbl("Tile")}>
            <div className="sv-bg" style={{background:`var(--c${p.tone})`}} aria-hidden="true" />
            <p className="pkg-time">{pick(lang,p.time,p.timeAr)}</p>
            <h3>{pick(lang,p.title,p.titleAr)}</h3><p>{pick(lang,p.best,p.bestAr)}</p>
            <ul>{pick(lang,p.items,p.itemsAr).map((i)=><li key={i}>{i}</li>)}</ul>
          </article>))}
      </div>
      <p className="pkg-cta"><a className="btn" href="https://wa.me/962788809843" target="_blank" rel="noreferrer">{pick(lang,"Request a Quote in 24 Hours","اطلب عرض سعر خلال 24 ساعة")}</a></p>
    </section>
  );
}

export function Testimonials() {
  const { lang, lbl } = useLang();
  const ref = useReveal<HTMLElement>();
  return (
    <section className="testimonials" id="testimonials" data-scene ref={ref} aria-label={pick(lang,"Client testimonials","آراء العملاء")}>
      <div className="sec-head"><p className="label" data-b="fade" data-label={lbl("Label")}>{pick(lang,"Client testimonials","آراء العملاء")}</p>
      <h2 className="sec-title"><Words lines={[pick(lang,"What clients [say.]","ماذا يقول [العملاء.]")]} /></h2></div>
      <div className="pkg-grid">
        {TESTIMONIALS.map((t,i)=>(
          <article className="case-card" key={i} data-b="scan" data-label={lbl("Card")}>
            <p>“{pick(lang,t.quote,t.quoteAr)}”</p>
            <p><b>{pick(lang,t.name,t.nameAr)}</b><br/><span>{pick(lang,t.role,t.roleAr)}</span></p>
          </article>))}
      </div>
    </section>
  );
}
