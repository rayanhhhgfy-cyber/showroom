"use client";

import { useEffect, useRef } from "react";
import { STEPS } from "@/data/site";
import { Words } from "@/components/Heading";
import { useReveal } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

/**
 * How a project with him goes: a pinned sideways track — vertical scrolling slides the four cards across,
 * and the rainbow bar at the top-right fills as you go through it.
 * The travel is the track's full width minus the viewport, plus the section's padding on both sides, so the
 * last card ends one padding inside the viewport instead of hanging off it. In Arabic the track slides the
 * other way. On phones the track is a plain column and there is no pin at all.
 */
export function Process() {
  const { lang, t, lbl } = useLang();
  const sectionRef = useReveal<HTMLElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined, cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
    if (cancelled) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!section || !track) return;
    const amount = () => {
      if (getComputedStyle(track).flexDirection === "column") return 0;
      const cs = getComputedStyle(section);
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      // scrollWidth is the whole track (cards + gaps + its leading padding) and ignores transforms,
      // so refreshes mid-scroll still measure the true width
      return Math.max(0, track.scrollWidth - window.innerWidth + padL + padR);
    };
    const tween = gsap.to(track, {
      x: () => (document.documentElement.dir === "rtl" ? amount() : -amount()),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${amount()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
        },
      },
    });
    cleanup = () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });
    return () => { cancelled = true; cleanup?.(); };
  }, [sectionRef, lang]);

  return (
    <section className="process" data-scene ref={sectionRef} aria-label={t.processAria}>
      <div className="sec-head">
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.processLabel}
        </p>
        <h2 className="sec-title">
          <Words lines={[t.processHeading]} />
        </h2>
        <div className="pr-bar" data-b="line" data-label={lbl("Progress")}>
          <b ref={barRef} />
        </div>
      </div>
      <div className="pr-track" ref={trackRef}>
        {STEPS.map((s, i) => (
          <article className="pr-card" key={s.title} data-b="fade" data-label={lbl("Card")}>
            <span
              className="pr-dot"
              style={{ background: `var(--c${s.tone})`, display: "grid", placeItems: "center", color: "#fff", font: "600 15px var(--mono)" }}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{pick(lang, s.title, s.titleAr)}</h3>
            <p>{pick(lang, s.text, s.textAr)}</p>
            <p className="pr-out">{pick(lang, s.out, s.outAr)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
