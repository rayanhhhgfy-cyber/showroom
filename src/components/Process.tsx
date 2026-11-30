"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STEPS } from "@/data/site";
import { Words } from "@/components/Heading";
import { useBuildScene } from "@/components/SectionBuild";

/**
 * How a project with him goes: a pinned sideways track — vertical scrolling slides the four cards across,
 * and the rainbow bar at the top-right fills as you go through it.
 */
export function Process() {
  const sectionRef = useBuildScene<HTMLElement>("Process", { layers: 44, count: 8 });
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!section || !track) return;
    const amount = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -amount(),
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
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [sectionRef]);

  return (
    <section className="process" data-scene ref={sectionRef} aria-label="How we'll work together">
      <div className="sec-head">
        <p className="label" data-b="fade" data-label="Label">
          How we&apos;ll work
        </p>
        <h2 className="sec-title">
          <Words lines={["From hello to [launch.]"]} />
        </h2>
        <div className="pr-bar" data-b="line" data-label="Progress">
          <b ref={barRef} />
        </div>
      </div>
      <div className="pr-track" ref={trackRef}>
        {STEPS.map((s, i) => (
          <article className="pr-card" key={s.title} data-b="fade" data-label="Card">
            <span
              className="pr-dot"
              style={{ background: `var(--c${s.tone})`, display: "grid", placeItems: "center", color: "#fff", font: "600 15px var(--mono)" }}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <p className="pr-out">{s.out}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
