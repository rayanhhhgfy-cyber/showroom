"use client";

import { useEffect, useState } from "react";
import { CONTACT, SITE } from "@/data/site";
import { Words } from "@/components/Heading";
import { useBuildScene } from "@/components/SectionBuild";

/** Contact: the big line, his email with a copy button, his live time, and the footer. */
export function Contact() {
  const ref = useBuildScene<HTMLElement>("Contact", { layers: 91, count: 10 });
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: CONTACT.zone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      /* clipboard unavailable — the address is right there to copy by hand */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="contact" id="contact" data-scene ref={ref} aria-label="Contact">
      <div className="ct-tile">
        <p className="label" data-b="fade" data-label="Label">
          Say hello
        </p>
        <h2 className="ct-big">
          <Words lines={CONTACT.big} />
        </h2>
        <p className="ct-line" data-b="fade" data-label="Text">
          {CONTACT.line}
        </p>
        <div className="ct-row" data-b="fade" data-label="Email">
          <a className="ct-mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <button type="button" className="btn" onClick={copy} style={copied ? { background: "var(--c2)" } : undefined}>
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          <p className="ct-time">
            <i />
            {CONTACT.city} · <span>{time}</span>
          </p>
        </div>
      </div>
      <div className="ct-foot">
        <span className="ct-name" data-b="fade" data-label="Name">
          {SITE.name}
        </span>
        <nav data-b="fade" data-label="Links" aria-label="Social links">
          {CONTACT.socials.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              {label} ↗
            </a>
          ))}
        </nav>
        <span data-b="fade" data-label="Copyright">
          {SITE.version}
        </span>
      </div>
    </section>
  );
}
