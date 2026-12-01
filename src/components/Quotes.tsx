"use client";

import { useEffect, useRef, useState } from "react";
import { QUOTES } from "@/data/site";
import { T } from "@/components/T";
import { buildScene, prepare } from "@/lib/build";
import { useBuildScene } from "@/components/SectionBuild";
import { pick, useLang } from "@/i18n";

/**
 * In his words: one big tile that changes colour with each line, and rebuilds itself — cursors, skeletons,
 * status pill — every time it changes. It moves on its own every few seconds, or with the arrows.
 * The rebuild on change and the auto-advance are by design; the scroll-in build fires once (see SectionBuild).
 */
export function Quotes() {
  const { lang, t, lbl } = useLang();
  const [i, setI] = useState(0);
  const [started, setStarted] = useState(false);
  const lastBuilt = useRef<number | null>(null);
  const ref = useBuildScene<HTMLDivElement>(t.quotesLabel, {
    layers: 28,
    count: 6,
    lang,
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
    buildScene(el, { count: 6, status: st, label: t.quotesLabel, layers: 28, lang });
  }, [i, started, ref, t.quotesLabel, lang]);

  // it moves on its own; any tap restarts the wait
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 7000);
    return () => clearInterval(id);
  }, [i]);

  return (
    <section className="quotes" aria-label={t.quotesLabel}>
      <div className={`q-tile t${q.tone}`} data-scene ref={ref}>
        <p className="label" data-b="fade" data-label={lbl("Label")}>
          {t.quotesLabel}
        </p>
        <p className="q-text" data-b="type" data-label={lbl("Quote")}>
          <T s={pick(lang, q.text, q.textAr)} />
        </p>
        <div className="q-foot">
          <p className="q-who" data-b="fade" data-label={lbl("Person")}>
            <b>{pick(lang, q.who, q.whoAr)}</b>
            <span>{pick(lang, q.role, q.roleAr)}</span>
          </p>
          <div className="q-nav" data-b="fade" data-label={lbl("Buttons")}>
            <span className="q-count">
              {i + 1} {t.quotesOf} {QUOTES.length}
            </span>
            <button type="button" aria-label={t.prev} onClick={() => setI((v) => (v - 1 + QUOTES.length) % QUOTES.length)}>
              {lang === "ar" ? "→" : "←"}
            </button>
            <button type="button" aria-label={t.next} onClick={() => setI((v) => (v + 1) % QUOTES.length)}>
              {lang === "ar" ? "←" : "→"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
