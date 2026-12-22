"use client";
import { useEffect, useState } from "react";
import { Brand, Menu } from "@/components/Menu";
import { LangToggle } from "@/components/LangToggle";
import { pick, useLang } from "@/i18n";
import { SITE } from "@/data/site";
/** Smooth scrolling (Lenis) kept in step with ScrollTrigger; off for reduced motion. */
export function Smooth() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup: (() => void) | undefined, cancelled = false;
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: Lenis }, { default: gsap }, { ScrollTrigger }]) => {
    if (cancelled) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09 });
    (window as unknown as { __lenis?: InstanceType<typeof Lenis> }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    // in-page links glide — the offset matches scroll-margin-top in globals.css, so the section
    // lands below the fixed pill nav instead of under it
    const go = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!a || !id || id === "#") return;
      const t = document.querySelector(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t as HTMLElement, { offset: -110, duration: 1.4 });
    };
    document.addEventListener("click", go);
    cleanup = () => { document.removeEventListener("click", go); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => { cancelled = true; cleanup?.(); };
  }, []);
  return null;
}
/** A slim pill nav that appears once the hero has scrolled away. */
export function FixedNav() {
  const { lang } = useLang();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(scrollY > innerHeight * 0.85);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <nav className={`pill-nav${on ? " on" : ""}`} aria-label="Sections" inert={!on}>
      <Brand tab={on ? 0 : -1} />
      <Menu tab={on ? 0 : -1} />
      <LangToggle tab={on ? 0 : -1} />
      <a className="pn-talk" href="#contact" tabIndex={on ? 0 : -1}>{pick(lang, SITE.talk, SITE.talkAr)} ↗</a>
    </nav>
  );
}
