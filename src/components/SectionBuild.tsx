"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildScene, prepare } from "@/lib/build";

/**
 * Run a scene's cursor build once, the first time it scrolls into view, reporting into the shared status
 * pill at the bottom of the page (the `.sec-status` in page.tsx). `layers` is the number the status counts
 * to — the demo's are tuned per section, so they are passed in rather than computed.
 */
export function useBuildScene<T extends HTMLElement = HTMLElement>(
  label: string,
  opts: { layers?: number; count?: number; every?: number; fillEvery?: number; start?: string; onDone?: () => void } = {},
) {
  const ref = useRef<T>(null);
  const onDoneRef = useRef(opts.onDone);
  onDoneRef.current = opts.onDone;
  const { layers, count, every, fillEvery, start } = opts;
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    prepare(el);
    const st = document.querySelector<HTMLElement>(".sec-status");
    let done = false;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: start ?? "top 78%",
      once: true,
      onEnter: () => {
        if (done) return;
        done = true;
        buildScene(el, {
          count: count ?? 8,
          status: st,
          label,
          layers,
          every: every ?? 0.05,
          fillEvery: fillEvery ?? 0.1,
          onDone: () => onDoneRef.current?.(),
        });
      },
    });
    return () => {
      trigger.kill();
    };
  }, [label, layers, count, every, fillEvery, start]);
  return ref;
}
