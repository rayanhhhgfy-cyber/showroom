"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildScene, prepare } from "@/lib/build";
import type { Lang } from "@/i18n";

/**
 * Run a scene's cursor build once, the first time it scrolls into view, reporting into the shared status
 * pill at the bottom of the page (the `.sec-status` in page.tsx). `layers` is the number the status counts
 * to — the demo's are tuned per section, so they are passed in rather than computed.
 * The effect runs exactly once per mount: the label and options live in a ref, so a language change (which
 * changes the label) never re-hides the section and rebuilds it — a built section stays built.
 */
export function useBuildScene<T extends HTMLElement = HTMLElement>(
  label: string,
  opts: { layers?: number; count?: number; every?: number; fillEvery?: number; start?: string; lang?: Lang; onDone?: () => void } = {},
) {
  const ref = useRef<T>(null);
  const onDoneRef = useRef(opts.onDone);
  onDoneRef.current = opts.onDone;
  const optsRef = useRef({ label, ...opts });
  optsRef.current = { label, ...opts };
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
      start: optsRef.current.start ?? "top 78%",
      once: true,
      onEnter: () => {
        if (done) return;
        done = true;
        const o = optsRef.current;
        buildScene(el, {
          count: o.count ?? 8,
          status: st,
          label: o.label,
          layers: o.layers,
          every: o.every ?? 0.05,
          fillEvery: o.fillEvery ?? 0.1,
          lang: o.lang,
          onDone: () => onDoneRef.current?.(),
        });
      },
    });
    return () => {
      trigger.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per mount, by design (see above)
  }, []);
  return ref;
}
