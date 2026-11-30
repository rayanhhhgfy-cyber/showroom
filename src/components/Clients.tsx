import { CLIENTS } from "@/data/site";

/** The moving strip of names under the hero — his projects and clients, looping. */
export function Clients() {
  return (
    <div className="clients">
      <p className="label">Projects I&apos;ve built and shipped</p>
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
