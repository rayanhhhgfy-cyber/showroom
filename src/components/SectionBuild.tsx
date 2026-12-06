"use client";

import { useEffect, useRef } from "react";

/**
 * The fast scroll reveal for everything below the hero: the element fades and rises 14px in 200ms
 * (see `.reveal` in globals.css) as soon as 10% of it is in view, so fast scrollers never see a blank
 * section. The hero keeps its full cursor-build sequence (Hero.tsx + lib/build.ts); nothing down here
 * runs it any more, so no "Building … · X/35 layers" pill ever appears while scrolling or after a
 * language switch. `onDone` fires once, when the element first reveals (the Quotes tile uses it to
 * start its auto-advance). Reduced motion reveals instantly, with no transition.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(onDone?: () => void) {
  const ref = useRef<T>(null);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("reveal");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.classList.add("in");
      onDoneRef.current?.();
      return;
    }
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || done) continue;
          done = true;
          el.classList.add("in");
          onDoneRef.current?.();
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
