"use client";
import { CLIENTS } from "@/data/site";
import { useLang } from "@/i18n";

/** The moving strip of names under the hero — his projects and clients, looping. */
export function Clients() {
  const { t } = useLang();
  return (
    <div className="clients">
      <p className="label">{t.clientsLabel}</p>
      <p className="clients-count">{t.clientsCount}</p>
      <div className="marquee">
        <div className="mq-track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={i}>
              {c}
              <i style={{ background: `var(--c${(i % 6) + 1})` }} aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
