"use client";

import { WORK } from "@/data/site";
import { LangToggle } from "@/components/LangToggle";
import { pick, useLang } from "@/i18n";

/**
 * One project, on its own page: the cover, the name, what it is, and the
 * way out to the live site. The card on the homepage links here; the live
 * site is one click further (the "View live site" button). There is no
 * per-project tech list in the site's data — the only tag shown is the
 * project's kind — and no source-code links, because none are recorded.
 */
export function ProjectDetail({ w }: { w: (typeof WORK)[number] }) {
  const { lang, t } = useLang();
  const kind = w.kind === "Web App" ? t.kindWebApp : w.kind === "Store" ? t.kindStore : t.kindAI;
  return (
    <main className="pd">
      <div className="pd-top">
        <a className="pd-back" href="/#work">
          {lang === "ar" ? "→" : "←"} {t.projectBack}
        </a>
        <div className="pd-end">
          <LangToggle />
          <a className="pd-name" href="/">
            Rayyan Aljamal
          </a>
        </div>
      </div>
      <div className="pd-hero">
        {w.img ? (
          // eslint-disable-next-line @next/next/no-img-element -- a project cover, shown as is
          <img src={w.img} alt="" />
        ) : (
          <div className="stand" style={{ background: `var(--c${w.tone})` }}>
            {w.name[0]}
          </div>
        )}
      </div>
      <h1 className="pd-title">{w.name}</h1>
      <div className="pd-kind">{kind}</div>
      <p className="pd-what">{pick(lang, w.what, w.whatAr)}</p>
      <div className="pd-actions">
        <a className="btn" href={w.url} target="_blank" rel="noreferrer">
          {t.projectLiveDemo}
        </a>
        <span className="pd-note">{t.projectSourceNote}</span>
      </div>
    </main>
  );
}
