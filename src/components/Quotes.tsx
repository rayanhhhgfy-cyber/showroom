"use client";

import { useEffect, useRef, useState } from "react";
import { QUOTES } from "@/data/site";
import { T } from "@/components/T";
import { buildScene, prepare } from "@/lib/build";
import { useBuildScene } from "@/components/SectionBuild";

/**
 * In his words: one big tile that changes colour with each line, and rebuilds itself — cursors, skeletons,
 * status pill — every time it changes. It moves on its own every few seconds, or with the arrows.
 */
export function Quotes() {
  const [i, setI] = useState(0);
  const [started, setStarted] = useState(false);
  const lastBuilt = useRef<number | null>(null);
  const ref = useBuildScene<HTMLDivElement>("In his words", {
    layers: 28,
    count: 6,
    onDone: () => {
      lastBuilt.current = i;
      setStarted(true);
    },
  });
  const q = QUOTES[i];

  // rebuild the tile (and change its colour) whenever the line changes, after the first build
  useEffect(() => {
    if (!started) return;
    if (lastBuilt.current === i) return;
    lastBuilt.current = i;
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    prepare(el);
    const st = document.querySelector<HTMLElement>(".sec-status");
    buildScene(el, { count: 6, status: st, label: "In his words", layers: 28 });
  }, [i, started, ref]);

  // it moves on its own; any tap restarts the wait
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 7000);
    return () => clearInterval(id);
  }, [i]);

  return (
    <section className="quotes" aria-label="In his words">
      <div className={`q-tile t${q.tone}`} data-scene ref={ref}>
        <p className="label" data-b="fade" data-label="Label">
          In his words
        </p>
        <p className="q-text" data-b="type" data-label="Quote">
          <T s={q.text} />
        </p>
        <div className="q-foot">
          <p className="q-who" data-b="fade" data-label="Person">
            <b>{q.who}</b>
            <span>{q.role}</span>
          </p>
          <div className="q-nav" data-b="fade" data-label="Buttons">
            <span className="q-count">
              {i + 1} of {QUOTES.length}
            </span>
            <button type="button" aria-label="Previous" onClick={() => setI((v) => (v - 1 + QUOTES.length) % QUOTES.length)}>
              ←
            </button>
            <button type="button" aria-label="Next" onClick={() => setI((v) => (v + 1) % QUOTES.length)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
