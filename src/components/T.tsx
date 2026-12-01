"use client";
import { useLang } from "@/i18n";

/**
 * Text split so an agent can type it (data-b="type"). In English the letters are typed one by one; in
 * Arabic the words are typed one by one instead — splitting Arabic into single letters would break the
 * joining between letters, so each word stays whole. Spaces stay breakable.
 */
export function T({ s }: { s: string }) {
  const { lang } = useLang();
  if (lang === "ar") {
    return (
      <>
        {s.split(/(\s+)/).map((w, i) =>
          /\s+/.test(w) ? w : (
            <span className="ch" key={i}>
              {w}
            </span>
          ),
        )}
      </>
    );
  }
  return <>{[...s].map((ch, i) => (ch === " " ? " " : <span className="ch" key={i}>{ch}</span>))}</>;
}
